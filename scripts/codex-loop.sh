#!/usr/bin/env bash
set -euo pipefail

exec "$(dirname "$0")/codex-autonomy-loop.sh" "$@"
