#!/usr/bin/env bash
# Pull-based deploy agent. Installed root-owned as
# /usr/local/libexec/carl-website/deploy-agent.sh and run every 2 minutes as
# the deploy account `carl` by carl-deploy.timer. GitHub never reaches the
# server and no workflow code runs here: this script asks GitHub's API what
# to deploy, downloads the build, checks where it came from, and hands it to
# release.sh.
#
# It acts on the newest successful run of .github/workflows/deploy.yml
# (push or workflow_dispatch) on main and deploys that run's `site-build`
# artifact, but only if the run is newer than the last one it handled
# (higher run id, or the same run re-run with a higher attempt). It never
# goes back by itself: rolling back is a deliberate command on the server,
#   sudo -u carl /usr/local/libexec/carl-website/release.sh rollback [<commit>]
#
# Checks before a build is used: the run's workflow path, event and branch;
# the run's commit and the build's own commit (its RELEASE file) both on
# main (compare API); the artifact's SHA-256 digest as reported by GitHub;
# and that the tarball holds only regular files, folders and links inside
# the release.
#
# Reads a fine-grained token (this repository only; Actions: read, Contents:
# read, Metadata: read) from /etc/carl-website/github-token.
set -euo pipefail

readonly REPO="AssistiveRoboticsUNH/Website"
readonly API="https://api.github.com/repos/$REPO"
readonly TOKEN_FILE=/etc/carl-website/github-token
readonly RELEASE_SH=/usr/local/libexec/carl-website/release.sh
readonly STATE=/srv/carl-website/agent.state
readonly SHA_RE='^[0-9a-f]{40}([0-9a-f]{24})?$'

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
umask 077

[[ -r "$TOKEN_FILE" ]] || { echo "Cannot read $TOKEN_FILE" >&2; exit 1; }
# The token goes to curl in a header file, never on a command line.
{
  printf 'Authorization: Bearer %s\n' "$(tr -d '[:space:]' < "$TOKEN_FILE")"
  printf 'Accept: application/vnd.github+json\n'
  printf 'X-GitHub-Api-Version: 2022-11-28\n'
} > "$work/headers"

api() {
  curl -fsS --max-time 30 -H @"$work/headers" "$API/$1"
}

on_main() {
  local status
  status="$(api "compare/$1...main" | jq -r '.status')"
  [[ "$status" == "identical" || "$status" == "ahead" ]]
}

# Newest successful Deploy run on main, as one JSON object.
latest_run() {
  api "actions/workflows/deploy.yml/runs?branch=main&status=success&per_page=20" \
    | jq -c '
        [.workflow_runs[]
          | select(.path == ".github/workflows/deploy.yml"
                   and .head_branch == "main"
                   and (.event == "push" or .event == "workflow_dispatch"))]
        | sort_by(.id) | last // empty'
}

run="$(latest_run)"
[[ -n "$run" ]] || { echo "No successful Deploy run on main yet."; exit 0; }

run_id="$(jq -r '.id' <<< "$run")"
attempt="$(jq -r '.run_attempt' <<< "$run")"
[[ "$run_id" =~ ^[0-9]{1,20}$ && "$attempt" =~ ^[0-9]{1,5}$ ]] || {
  echo "Unexpected run id or attempt" >&2
  exit 1
}

# State: "<run id> <attempt>" of the last run handled. Only a newer run is
# deployed, so the live release never moves back on its own.
last_id=0 last_attempt=0
if [[ -f "$STATE" ]]; then
  read -r last_id last_attempt < "$STATE" || true
  [[ "$last_id" =~ ^[0-9]{1,20}$ && "$last_attempt" =~ ^[0-9]{1,5}$ ]] || {
    echo "$STATE is corrupt; fix or delete it (it holds '<run id> <attempt>')." >&2
    exit 1
  }
fi
if (( run_id < last_id )) || { (( run_id == last_id )) && (( attempt <= last_attempt )); }; then
  exit 0
fi

head_sha="$(jq -r '.head_sha' <<< "$run")"
echo "Run $run_id attempt $attempt at $head_sha ($(jq -r '.display_title' <<< "$run"))"

# This run is handled once, whatever happens next; a failure is retried by
# a new Deploy run (or a re-run) on GitHub.
echo "$run_id $attempt" > "$STATE.next"
mv -f "$STATE.next" "$STATE"

[[ "$head_sha" =~ $SHA_RE ]] || { echo "Unexpected commit '$head_sha'" >&2; exit 1; }
on_main "$head_sha" || { echo "Run commit $head_sha is not on main; ignored." >&2; exit 1; }

artifact="$(api "actions/runs/$run_id/artifacts?name=site-build" \
  | jq -c '[.artifacts[] | select(.name == "site-build" and .expired == false)] | first // empty')"
[[ -n "$artifact" ]] || { echo "Run $run_id has no site-build artifact (expired?)." >&2; exit 1; }
artifact_id="$(jq -r '.id' <<< "$artifact")"
digest="$(jq -r '.digest // empty' <<< "$artifact")"
[[ "$artifact_id" =~ ^[0-9]{1,20}$ ]] || { echo "Unexpected artifact id" >&2; exit 1; }
[[ "$digest" =~ ^sha256:[0-9a-f]{64}$ ]] || { echo "Artifact has no SHA-256 digest" >&2; exit 1; }

# GitHub answers with a redirect to signed storage; curl does not send the
# token to the other host.
curl -fsSL --max-time 300 -H @"$work/headers" -o "$work/artifact.zip" \
  "$API/actions/artifacts/$artifact_id/zip"
actual="sha256:$(sha256sum "$work/artifact.zip" | cut -d' ' -f1)"
[[ "$actual" == "$digest" ]] || {
  echo "Artifact digest mismatch: GitHub says $digest, download is $actual" >&2
  exit 1
}

unzip -q "$work/artifact.zip" site-build.tar.gz -d "$work"
tgz="$work/site-build.tar.gz"

# Inspect the listing before extracting anything. Listings go to files
# first, so a tar failure stops the script (set -e) instead of hiding in a
# pipe.
tar -tzf "$tgz" > "$work/names"
tar -tvzf "$tgz" > "$work/types"
[[ -s "$work/names" ]] || { echo "The build is empty; refused." >&2; exit 1; }
if grep -qvE '^[-dl]' "$work/types"; then
  echo "The build contains entries other than files, folders and links; refused." >&2
  exit 1
fi
if grep -qE '(^|/)\.\.(/|$)|^/' "$work/names"; then
  echo "The build contains paths outside the release; refused." >&2
  exit 1
fi

mkdir -m 755 "$work/release"
(umask 022 && tar -xzf "$tgz" -C "$work/release" --no-same-owner --no-same-permissions)

# Links: relative, and resolving inside the release.
root="$(realpath "$work/release")"
while IFS= read -r -d '' link; do
  target="$(readlink "$link")"
  resolved="$(realpath -m "$link")"
  if [[ "$target" == /* || "$resolved" != "$root"/* ]]; then
    echo "Link ${link#"$work/release/"} -> $target leaves the release; refused." >&2
    exit 1
  fi
done < <(find "$work/release" -type l -print0)

release="$(tr -d '[:space:]' < "$work/release/RELEASE")"
[[ "$release" =~ $SHA_RE ]] || { echo "Build has no valid RELEASE file." >&2; exit 1; }
on_main "$release" || { echo "Build commit $release is not on main; refused." >&2; exit 1; }

"$RELEASE_SH" deploy "$work/release"
