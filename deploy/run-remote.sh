#!/usr/bin/env bash
# Runs deploy/remote.sh on the web server over SSH, from a workflow runner.
#
#   deploy/run-remote.sh <command> [<release>]
#
# Expects an SSH host alias "deploy-target" (the workflow writes it to
# ~/.ssh/config) and DEPLOY_PATH, APP_PORT, RESTART_CMD in the environment.
# The settings travel as the first lines of the script on stdin rather than
# on the ssh command line, so the server's login shell (bash, tcsh, ...)
# never has to parse them.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
command="${1:?usage: run-remote.sh <command> [<release>]}"
release="${2:-}"

if [[ -n "$release" && ! "$release" =~ ^[A-Za-z0-9._-]+$ ]]; then
  echo "Invalid release name: '$release'" >&2
  exit 2
fi

{
  printf 'DEPLOY_PATH=%q\n' "${DEPLOY_PATH:?DEPLOY_PATH is not set}"
  printf 'APP_PORT=%q\n' "${APP_PORT:-3002}"
  printf 'RESTART_CMD=%q\n' "${RESTART_CMD:-sudo systemctl restart carl-website}"
  printf 'KEEP_RELEASES=%q\n' "${KEEP_RELEASES:-5}"
  cat "$here/remote.sh"
} | ssh deploy-target bash -s -- "$command" ${release:+"$release"}
