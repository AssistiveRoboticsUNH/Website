# Release management on the web server. It is not run by hand: the Deploy
# and Roll back workflows stream it over SSH through deploy/run-remote.sh,
# which puts DEPLOY_PATH, APP_PORT, RESTART_CMD and KEEP_RELEASES in front of it.
#
# Layout under DEPLOY_PATH:
#   releases/<commit>/   one complete standalone server per deployed commit
#   current -> releases/<commit>   what the service runs
#   shared/.env          optional; copied into each release before it starts
#   shared/cache/        Next.js image cache, kept across releases
#   releases.log         "<UTC time> <commit>" for every activation
#
# Commands:
#   prepare             create the layout; print "live=<commit>"
#   activate <commit>   switch current to that release, restart, health-check;
#                       on failure switch back and restart the previous one
#   rollback [<commit>] same as activate, for a release already on the server;
#                       with no commit, the one live before the current one
#   list                releases on the server, newest activation first
#
# The whole script is one function called on the last line, so bash has read
# all of it before anything runs; a command that reads stdin cannot swallow
# the rest of the script.

main() {
  set -euo pipefail

  : "${DEPLOY_PATH:?DEPLOY_PATH is not set}"
  local port="${APP_PORT:-3002}"
  local restart_cmd="${RESTART_CMD:-sudo systemctl restart carl-website}"
  local keep="${KEEP_RELEASES:-5}"
  local releases="$DEPLOY_PATH/releases"
  local shared="$DEPLOY_PATH/shared"
  local current="$DEPLOY_PATH/current"
  local log="$DEPLOY_PATH/releases.log"

  valid_id() {
    [[ "$1" =~ ^[A-Za-z0-9._-]+$ && "$1" != "." && "$1" != ".." ]] || {
      echo "Invalid release name: '$1'" >&2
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

  restart() {
    echo "Restarting: $restart_cmd"
    bash -c "$restart_cmd"
  }

  # Healthy means the server answers 200 on / with the page of *this*
  # release: the HTML carries the build ID, so an old process still holding
  # the port (a restart that did nothing) does not count as success.
  healthy() {
    local url="http://127.0.0.1:$port/" build_id body
    build_id="$(cat "$releases/$1/.next/BUILD_ID")"
    for _ in $(seq 1 30); do
      if command -v curl > /dev/null; then
        body="$(curl -fs --max-time 5 "$url" || true)"
      else
        body="$(wget -q -O - --timeout=5 "$url" || true)"
      fi
      if [[ -n "$body" && "$body" == *"$build_id"* ]]; then return 0; fi
      sleep 2
    done
    return 1
  }

  # Per-release setup that cannot travel in the build: secrets and the cache.
  # Releases share unchanged files as hard links (rsync --link-dest), so a
  # file is always replaced (rm, then write), never edited in place.
  ready_release() {
    local dir="$releases/$1"
    [[ -f "$dir/server.js" ]] || {
      echo "No server.js in $dir; was the upload complete?" >&2
      exit 1
    }
    rm -f "$dir/.env"
    if [[ -f "$shared/.env" ]]; then cp "$shared/.env" "$dir/.env"; fi
    mkdir -p "$shared/cache" "$dir/.next"
    rm -rf "$dir/.next/cache"
    ln -s "$shared/cache" "$dir/.next/cache"
  }

  # Keeps the KEEP_RELEASES most recently activated releases and the live
  # one. Everything else goes, including an upload that never went live.
  prune() {
    local live keepers name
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

  go_live() {
    local target="$1" previous
    valid_id "$target"
    previous="$(live_id)"
    ready_release "$target"
    echo "previous=${previous}"
    switch_to "$target"
    restart
    if healthy "$target"; then
      echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $target" >> "$log"
      echo "Release $target is live on port $port."
      prune
      return 0
    fi
    echo "Release $target failed its health check on port $port (no 200 with its build ID within 60s)." >&2
    if [[ -n "$previous" && "$previous" != "$target" ]]; then
      echo "Switching back to $previous." >&2
      switch_to "$previous"
      restart
      healthy "$previous" && echo "Release $previous is live again." >&2 \
        || echo "Release $previous does not answer either; check the service." >&2
    fi
    exit 1
  }

  case "${1:-}" in
    prepare)
      mkdir -p "$releases" "$shared/cache"
      echo "live=$(live_id)"
      ;;
    activate)
      go_live "${2:?activate needs a release name}"
      ;;
    rollback)
      local target="${2:-}"
      if [[ -z "$target" ]]; then
        target="$(history | grep -vxF "$(live_id)" | head -n 1 || true)"
        [[ -n "$target" ]] || { echo "No earlier release to roll back to." >&2; exit 1; }
      fi
      [[ -d "$releases/$target" ]] || {
        echo "Release $target is not on the server. Available:" >&2
        ls -1 "$releases" >&2
        exit 1
      }
      go_live "$target"
      ;;
    list)
      local live
      live="$(live_id)"
      echo "Live: ${live:-none}"
      history | while read -r name; do
        [[ -d "$releases/$name" ]] || continue
        when="$(grep " $name\$" "$log" | tail -n 1 | cut -d' ' -f1)"
        echo "  $name  last activated $when$([[ "$name" == "$live" ]] && echo '  (live)')"
      done
      ;;
    *)
      echo "Usage: remote.sh prepare | activate <release> | rollback [<release>] | list" >&2
      exit 2
      ;;
  esac
}

main "$@" < /dev/null
