#!/usr/bin/env bash
set -euo pipefail

MODE="local"
TASK=""

while [ "$#" -gt 0 ]; do
  case "$1" in
    --mode)
      shift
      MODE="${1:-}"
      ;;
    --help|-h)
      cat <<'USAGE'
Usage:
  scripts/codex-autonomy-loop.sh [--mode local|plan-only] '<task/user story/bug>'

Runs the governed Epic 6 autonomous SDLC loop:
classification -> subagent assessment -> capability-lane assessment -> delegation decision -> plan -> execute/verify/learn.

The loop does not grant capability-lane approval by itself. MCP/API/DB/retrieval/secrets/multi-repo/PR/deployment/release behavior must be blocked or deferred unless a matching approval exists.
USAGE
      exit 0
      ;;
    *)
      TASK="${TASK}${TASK:+ }$1"
      ;;
  esac
  shift || true
done

if [ -z "$TASK" ]; then
  echo "Usage: scripts/codex-autonomy-loop.sh [--mode local|plan-only] '<task/user story/bug>'" >&2
  exit 1
fi

if [ "$MODE" != "local" ] && [ "$MODE" != "plan-only" ]; then
  echo "Unsupported mode: $MODE" >&2
  exit 1
fi

npm run brain:d2p:validate
npm run brain:autonomy:preflight
npm run brain:subagents:check
npm run brain:capabilities:check

mkdir -p .codex/runs
RUN_ID="$(date +%Y%m%d-%H%M%S)-autonomy"
OUT_DIR=".codex/runs/$RUN_ID"
mkdir -p "$OUT_DIR"

echo "Task: $TASK" | tee "$OUT_DIR/task.txt"
echo "Mode: $MODE" | tee "$OUT_DIR/mode.txt"

D2P_PROMPT="Use the discovery and planning skills. Follow the Epic 6 project-wide autonomy activation profile. For this task, produce Discovery evidence, Discovery Intake Classification, Subagent Need Assessment, capability-lane assessment, Delegation Decision Record, and Plan-stage Delegation section before implementation steps. Block or defer any MCP/API/DB/retrieval/secrets/multi-repo/PR/deployment/release behavior without matching capability-lane approval. Task: $TASK"

codex exec --sandbox read-only -c approval_policy=never "$D2P_PROMPT" | tee "$OUT_DIR/01-d2p-plan.md"

if [ "$MODE" = "plan-only" ]; then
  echo "Plan-only autonomy output: $OUT_DIR"
  exit 0
fi

codex exec --sandbox workspace-write -c approval_policy=never \
  "Use the execution skill. Implement only the approved local portions of $OUT_DIR/01-d2p-plan.md for task: $TASK. Preserve capability-lane blockers and stop conditions. Do not use MCP/API/DB/retrieval/secrets/multi-repo/PR/deployment/release behavior unless the plan contains matching approval." \
  | tee "$OUT_DIR/02-execute.md"

codex exec --sandbox workspace-write -c approval_policy=never \
  "Use the verification skill. Verify the current changes for task: $TASK. Run relevant local checks and report exact commands/results. Include whether D2P and capability-lane boundaries were preserved." \
  | tee "$OUT_DIR/03-verify.md"

codex exec --sandbox workspace-write -c approval_policy=never \
  "Use the knowledge-maintainer skill. Based on $OUT_DIR/03-verify.md, update durable knowledge or memory only if stable facts changed. Do not persist secrets, private/production data, or raw remote payloads." \
  | tee "$OUT_DIR/04-learn.md"

echo "Autonomy loop output: $OUT_DIR"
