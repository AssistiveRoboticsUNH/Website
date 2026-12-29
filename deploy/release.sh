#!/usr/bin/env bash
# Release management on the web server. Installed root-owned as
# /usr/local/libexec/carl-website/release.sh and run as the deploy account
# `carl`, by deploy-agent.sh or by hand:
#
#   sudo -u carl /usr/local/libexec/carl-website/release.sh list
#   sudo -u carl /usr/local/libexec/carl-website/release.sh rollback [<commit>]
#
# Nothing here comes from GitHub except the build itself: the paths and the
# restart command are fixed below, and the few settings in
# /etc/carl-website/deploy.conf (root-owned) are read as plain values, never
# run.
#
# Layout under /srv/carl-website:
#   releases/<commit>/   one complete standalone server per deployed commit
#   current -> releases/<commit>   what the service runs
#   shared/cache/        Next.js image cache, kept across releases (owned by
#                        carl-web, the account the site runs as)
#   releases.log         "<UTC time> <commit>" for every activation
#
# Commands:
#   deploy <dir>          stage, activate and check the public site; roll
#                         back if any of it fails. <dir> is an unpacked build;
#                         its RELEASE file names the commit.
#   stage <dir> <commit>  copy an unpacked build into releases/<commit>; files
#                         unchanged since the live release become hard links
#   activate <commit>     switch current, restart, health-check on loopback;
#                         on failure switch back to the previous release
#
# After a release goes live (deploy, activate or rollback) the image cache is
# warmed: see warm_images.
#   rollback [<commit>]   activate a release already on the server; with no
#                         commit, the one live before the current one
#   list                  releases on the server, newest activation first
set -euo pipefail

readonly DEPLOY_PATH=/srv/carl-website
readonly CONF=/etc/carl-website/deploy.conf
readonly releases="$DEPLOY_PATH/releases"
readonly shared="$DEPLOY_PATH/shared"
readonly current="$DEPLOY_PATH/current"
readonly log="$DEPLOY_PATH/releases.log"

restart() {
  echo "Restarting carl-website"
  sudo -n /usr/bin/systemctl restart carl-website
}

# KEY=value lines; only known keys, each checked against a pattern.
conf_value() {
  local key="$1" pattern="$2" default="$3" value=""
  if [[ -r "$CONF" ]]; then
    value="$(sed -n "s/^${key}=//p" "$CONF" | tail -n 1)"
    value="${value%\"}"
    value="${value#\"}"
  fi
  [[ -n "$value" ]] || value="$default"
  [[ "$value" =~ $pattern ]] || {
    echo "$CONF: invalid $key '$value'" >&2
    exit 2
  }
  printf '%s' "$value"
}

port="$(conf_value APP_PORT '^[0-9]{2,5}$' 3002)"
site_url="$(conf_value SITE_URL '^https?://[A-Za-z0-9.-]+(:[0-9]+)?$' https://carl.cs.unh.edu)"
skip_public="$(conf_value SKIP_PUBLIC_CHECK '^(true|false)$' false)"
keep="$(conf_value KEEP_RELEASES '^[1-9][0-9]?$' 5)"

valid_id() {
  [[ "$1" =~ ^[0-9a-f]{40}([0-9a-f]{24})?$ ]] || {
    echo "Invalid release name: '$1' (expected a full commit SHA)" >&2
    exit 2
  }
}

live_id() {
  if [[ -L "$current" ]]; then basename "$(readlink "$current")"; fi
}

# Release names in activation order, newest first, each once.
history() {
  [[ -f "$log" ]] || return 0
  awk '{ print $2 }' "$log" | tac | awk '!seen[$0]++'
}

# Point current at a release in one rename, so the service never sees a
# missing or half-written link.
switch_to() {
  ln -sfn "releases/$1" "$current.next"
  mv -Tf "$current.next" "$current"
}

# Healthy means the server answers 200 on / with the page of *this*
# release: the HTML carries the build ID, so an old process still holding
# the port (a restart that did nothing) does not count as success.
healthy() {
  local url="http://127.0.0.1:$port/" build_id body
  build_id="$(cat "$releases/$1/.next/BUILD_ID")"
  for _ in $(seq 1 30); do
    body="$(curl -fs --max-time 5 "$url" || true)"
    if [[ -n "$body" && "$body" == *"$build_id"* ]]; then return 0; fi
    sleep 2
  done
  return 1
}

public_ok() {
  local status=0 path url code
  if [[ "$skip_public" == "true" ]]; then
    echo "Public check skipped (SKIP_PUBLIC_CHECK=true in $CONF)."
    return 0
  fi
  for path in / /research /sitemap.xml; do
    url="${site_url}${path}"
    code=000
    for _ in 1 2 3 4 5 6; do
      code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$url" || true)"
      [[ "$code" == "200" ]] && break
      sleep 5
    done
    echo "${code} ${url}"
    [[ "$code" == "200" ]] || status=1
  done
  return "$status"
}

# Copies the build in. Unchanged files become hard links to the live
# release, so a deploy writes only what changed and the live site is never
# touched. rsync replaces a changed file (new inode, then rename), so a
# shared file is never edited in place.
stage() {
  local src="${1%/}" target="$2" live
  valid_id "$target"
  [[ -f "$src/server.js" && -f "$src/.next/BUILD_ID" ]] || {
    echo "$src is not an assembled standalone build (no server.js or .next/BUILD_ID)." >&2
    exit 1
  }
  mkdir -p "$releases"
  live="$(live_id)"
  local link_dest=()
  if [[ -n "$live" && "$live" != "$target" && -d "$releases/$live" ]]; then
    link_dest=(--link-dest="$releases/$live/")
  fi
  # Compare by checksum, and do not copy modification times: every build
  # writes fresh times (even for public/ files that did not change), and a
  # file whose time differs would never be linked.
  rsync -rlpc --delete --stats "${link_dest[@]}" "$src/" "$releases/$target/"
  # Readable by the site account, writable only by this one.
  chmod -R go-w "$releases/$target"
}

# The image cache lives outside the release, so it survives deploys.
ready_release() {
  local dir="$releases/$1"
  [[ -f "$dir/server.js" ]] || {
    echo "No server.js in $dir; was it staged?" >&2
    exit 1
  }
  [[ -d "$shared/cache" ]] || {
    echo "$shared/cache is missing (see docs/DEPLOY.md, server setup)." >&2
    exit 1
  }
  mkdir -p "$dir/.next"
  rm -rf "$dir/.next/cache"
  ln -s "$shared/cache" "$dir/.next/cache"
}

# Requests, on loopback, every resized image that the pages in the sitemap
# link to (all srcset candidates, as AVIF), so visitors get them from
# shared/cache instead of waiting while the server makes them: a large AVIF
# takes a few seconds to encode, a cached one a few milliseconds. Images
# already in the cache answer at once, so after the first deploy only new or
# changed sizes cost time. Pages are warmed in sitemap order (home first),
# images in page order. Best effort: two requests at a time, stopped after
# WARM_SECONDS, and nothing here can fail the deploy.
readonly WARM_SECONDS=600
warm_images() {
  local base="http://127.0.0.1:$port" list path
  list="$(mktemp)"
  curl -fs --max-time 15 "$base/sitemap.xml" \
    | grep -oE '<loc>[^<]+</loc>' \
    | sed -E 's#</?loc>##g; s#^https?://[^/]+##; s#^$#/#' \
    | grep -E '^/[A-Za-z0-9/_-]*$' \
    | awk '!seen[$0]++' \
    | while read -r path; do
        curl -fs --max-time 30 "$base$path" | grep -oE '/_next/image\?url=[^" ,]+' || true
      done \
    | sed 's/&amp;/\&/g' \
    | grep -E '^/_next/image\?url=%2F[A-Za-z0-9._%-]+&w=[0-9]+&q=[0-9]+$' \
    | awk '!seen[$0]++' > "$list" || true
  echo "Warming the image cache: $(wc -l < "$list" | tr -d ' ') resized images (at most ${WARM_SECONDS}s)"
  local start=$SECONDS
  timeout "$WARM_SECONDS" xargs -P 2 -I{} \
    curl -s -o /dev/null --max-time 60 -H 'Accept: image/avif,image/webp,*/*' \
      -w '%{http_code} %header{x-nextjs-cache}\n' "$base{}" < "$list" \
    | sort | uniq -c | sed 's/^/  /' || true
  echo "Image cache warmed in $((SECONDS - start))s (counts by status and cache result above)."
  rm -f "$list"
}

# Keeps the KEEP_RELEASES most recently activated releases and the live
# one. Everything else goes, including a staged release that never went live.
prune() {
  local live keepers name dir
  live="$(live_id)"
  keepers="$(history | awk -v n="$keep" 'NR <= n')"
  for dir in "$releases"/*/; do
    [[ -d "$dir" ]] || continue
    name="$(basename "$dir")"
    [[ "$name" == "$live" ]] && continue
    grep -qxF "$name" <<< "$keepers" && continue
    echo "Removing old release $name"
    rm -rf "$dir"
  done
}

# Switches back to $1 (if any) after a failed check.
revert_to() {
  local previous="$1"
  [[ -n "$previous" ]] || return 0
  echo "Switching back to $previous." >&2
  switch_to "$previous"
  restart
  if healthy "$previous"; then
    echo "Release $previous is live again." >&2
  else
    echo "Release $previous does not answer either; check the service." >&2
  fi
}

# go_live <commit> <check public site: yes|no>
go_live() {
  local target="$1" check_public="$2" previous
  valid_id "$target"
  previous="$(live_id)"
  [[ "$previous" == "$target" ]] && previous=""
  ready_release "$target"
  echo "Activating $target (previous: ${previous:-none})"
  switch_to "$target"
  restart
  if ! healthy "$target"; then
    echo "Release $target failed its health check on port $port (no 200 with its build ID within 60s)." >&2
    revert_to "$previous"
    exit 1
  fi
  echo "Release $target answers on port $port."
  if [[ "$check_public" == "yes" ]] && ! public_ok; then
    echo "The public site failed its check after $target went live." >&2
    revert_to "$previous"
    exit 1
  fi
  echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $target" >> "$log"
  echo "Release $target is live."
  prune
  warm_images || echo "Warming the image cache failed; images are made on first request instead." >&2
}

case "${1:-}" in
  deploy)
    src="${2:?deploy needs a build folder}"
    target="$(tr -d '[:space:]' < "$src/RELEASE")"
    valid_id "$target"
    stage "$src" "$target"
    go_live "$target" yes
    ;;
  stage)
    stage "${2:?stage needs a build folder}" "${3:?stage needs a release name}"
    ;;
  activate)
    go_live "${2:?activate needs a release name}" no
    ;;
  rollback)
    target="${2:-}"
    if [[ -z "$target" ]]; then
      target="$(history | grep -vxF "$(live_id)" | head -n 1 || true)"
      [[ -n "$target" ]] || { echo "No earlier release to roll back to." >&2; exit 1; }
    fi
    valid_id "$target"
    [[ -d "$releases/$target" ]] || {
      echo "Release $target is not on the server. Available:" >&2
      ls -1 "$releases" >&2
      exit 1
    }
    go_live "$target" yes
    ;;
  list)
    live="$(live_id)"
    echo "Live: ${live:-none}"
    history | while read -r name; do
      [[ -d "$releases/$name" ]] || continue
      when="$(grep " $name\$" "$log" | tail -n 1 | cut -d' ' -f1)"
      echo "  $name  last activated $when$([[ "$name" == "$live" ]] && echo '  (live)')"
    done
    ;;
  *)
    echo "Usage: release.sh deploy <dir> | stage <dir> <commit> | activate <commit> | rollback [<commit>] | list" >&2
    exit 2
    ;;
esac
