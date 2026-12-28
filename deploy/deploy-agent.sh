#!/usr/bin/env bash
# Pull-based deploy agent. Installed root-owned as
# /usr/local/libexec/carl-website/deploy-agent.sh and run every 2 minutes as
# the deploy account `carl` by carl-deploy.timer. GitHub never reaches the
# server and no workflow code runs here: this script asks GitHub's API what
# to deploy, downloads the build, checks where it came from, and hands it to
# release.sh.
#
# What it acts on, newest first, once per workflow run:
#   - a successful run of .github/workflows/deploy.yml (push or
#     workflow_dispatch) whose commit is on main: deploys the `site-build`
#     artifact of that run;
#   - a successful run of .github/workflows/rollback.yml (workflow_dispatch)
#     whose commit is on main: rolls back to the release named in the run's
#     title ("Roll back to <commit>" or "Roll back to previous").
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

# Newest successful run of a workflow file from main, as one JSON object.
latest_run() {
  local file="$1" events="$2"
  api "actions/workflows/$file/runs?branch=main&status=success&per_page=20" \
    | jq -c --arg path ".github/workflows/$file" --arg events "$events" '
        [.workflow_runs[]
          | select(.path == $path and .head_branch == "main"
                   and (.event as $e | $events | split(",") | index($e)))]
        | sort_by(.created_at) | last // empty'
}

deploy_run="$(latest_run deploy.yml push,workflow_dispatch)"
rollback_run="$(latest_run rollback.yml workflow_dispatch)"

run="$(jq -sc 'map(select(. != null)) | sort_by(.created_at) | last // empty' \
  <<< "${deploy_run}${rollback_run}")"
[[ -n "$run" ]] || { echo "No deploy or rollback run on main yet."; exit 0; }

run_id="$(jq -r '.id' <<< "$run")"
[[ "$run_id" =~ ^[0-9]+$ ]] || { echo "Unexpected run id" >&2; exit 1; }
if [[ -f "$STATE" && "$(cat "$STATE")" == "$run_id" ]]; then
  exit 0
fi

path="$(jq -r '.path' <<< "$run")"
head_sha="$(jq -r '.head_sha' <<< "$run")"
title="$(jq -r '.display_title' <<< "$run")"
echo "Run $run_id: $path at $head_sha ($title)"

# Whatever happens next, this run is handled once; a failure is retried by
# starting a new run (Deploy or Roll back) on GitHub.
echo "$run_id" > "$STATE.next"
mv -f "$STATE.next" "$STATE"

[[ "$head_sha" =~ $SHA_RE ]] || { echo "Unexpected commit '$head_sha'" >&2; exit 1; }
on_main "$head_sha" || { echo "Run commit $head_sha is not on main; ignored." >&2; exit 1; }

case "$path" in
  .github/workflows/rollback.yml)
    if [[ "$title" =~ ^Roll\ back\ to\ previous$ ]]; then
      "$RELEASE_SH" rollback
    elif [[ "$title" =~ ^Roll\ back\ to\ ([0-9a-f]{40}([0-9a-f]{24})?)$ ]]; then
      "$RELEASE_SH" rollback "${BASH_REMATCH[1]}"
    else
      echo "Rollback run title '$title' names no release; ignored." >&2
      exit 1
    fi
    ;;

  .github/workflows/deploy.yml)
    artifact="$(api "actions/runs/$run_id/artifacts?name=site-build" \
      | jq -c '[.artifacts[] | select(.name == "site-build" and .expired == false)] | first // empty')"
    [[ -n "$artifact" ]] || { echo "Run $run_id has no site-build artifact (expired?)." >&2; exit 1; }
    artifact_id="$(jq -r '.id' <<< "$artifact")"
    digest="$(jq -r '.digest // empty' <<< "$artifact")"
    [[ "$artifact_id" =~ ^[0-9]+$ ]] || { echo "Unexpected artifact id" >&2; exit 1; }
    [[ "$digest" =~ ^sha256:[0-9a-f]{64}$ ]] || { echo "Artifact has no SHA-256 digest" >&2; exit 1; }

    # GitHub answers with a redirect to signed storage; curl does not send
    # the token to the other host.
    curl -fsSL --max-time 300 -H @"$work/headers" -o "$work/artifact.zip" \
      "$API/actions/artifacts/$artifact_id/zip"
    actual="sha256:$(sha256sum "$work/artifact.zip" | cut -d' ' -f1)"
    [[ "$actual" == "$digest" ]] || {
      echo "Artifact digest mismatch: GitHub says $digest, download is $actual" >&2
      exit 1
    }

    unzip -q "$work/artifact.zip" site-build.tar.gz -d "$work"
    # Only regular files, folders and symbolic links, all inside the release.
    if tar -tvzf "$work/site-build.tar.gz" | grep -vE '^[-dl]' | grep -q .; then
      echo "The build contains special files; refused." >&2
      exit 1
    fi
    if tar -tzf "$work/site-build.tar.gz" | grep -qE '(^|/)\.\.(/|$)|^/'; then
      echo "The build contains paths outside the release; refused." >&2
      exit 1
    fi
    umask 022
    mkdir "$work/release"
    tar -xzf "$work/site-build.tar.gz" -C "$work/release" --no-same-owner
    # Links must stay inside the release too.
    while IFS= read -r -d '' link; do
      resolved="$(realpath -m "$link")"
      [[ "$resolved" == "$work/release"/* ]] || {
        echo "Link $link points outside the release; refused." >&2
        exit 1
      }
    done < <(find "$work/release" -type l -print0)

    release="$(tr -d '[:space:]' < "$work/release/RELEASE")"
    [[ "$release" =~ $SHA_RE ]] || { echo "Build has no valid RELEASE file." >&2; exit 1; }
    on_main "$release" || { echo "Build commit $release is not on main; refused." >&2; exit 1; }

    "$RELEASE_SH" deploy "$work/release"
    ;;

  *)
    echo "Unexpected workflow $path" >&2
    exit 1
    ;;
esac
