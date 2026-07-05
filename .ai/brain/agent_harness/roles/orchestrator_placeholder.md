# Orchestrator Agent Placeholder

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-orchestrator-placeholder` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Placeholder for future Epic 5 orchestration prerequisites only; grants no execution authority in Epic 4. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This file is a non-executing placeholder for a possible future Orchestrator Agent contract in Epic 5. It documents boundaries and prerequisites only.

Epic 4 does not activate orchestration, automation, scheduling, background processing, worktree management, automatic PR creation, remote calls, MCP, embeddings, vector databases, deployment, or release actions.

## No Execution Authority In Epic 4

The Orchestrator placeholder must not:

- Start tasks.
- Schedule tasks.
- Monitor in the background.
- Spawn autonomous build loops.
- Coordinate worktrees.
- Create or update PRs.
- Push branches.
- Merge branches.
- Deploy or release.
- Call remote services or external APIs.
- Access MCP, embeddings, or vector DB infrastructure.
- Read or handle secrets, credentials, private user data, payment data, or production data.

## Explicitly Forbidden In Epic 4

- Scheduled work.
- Background scans.
- Worktree orchestration.
- Automatic PRs.
- Remote calls.
- MCP.
- Embeddings.
- Vector DB.
- Release or deploy actions.
- Autonomous SDLC behavior.

## Future Epic 5 Prerequisites

Before any orchestrator can be activated in a future approved epic, the repository must have:

- Explicit user-approved Epic 5 scope.
- Security/privacy review.
- Automation activation record.
- Human owner and disable path.
- Data exposure review.
- Sandbox and write-scope definition.
- Network and secrets policy.
- Subagent policy update.
- Validation commands and first-run review.
- Publication/release guardrails.
- Clear stop conditions and rollback plan.

## Automation Stop Conditions

Any future orchestration proposal must stop if it would:

- Touch secrets, credentials, private data, payment data, production data, deployment, release, migrations, destructive operations, remote services, MCP, embeddings, vector DB, or external APIs without explicit approval.
- Hide contradictions, gaps, stale evidence, weak evidence, blocked evidence, or missing metadata.
- Treat generated/advisory output as source of truth.
- Claim PR, merge, native, production, public, final release, or GitHub Release readiness from local checks alone.
- Run without a named human owner, reviewed activation record, validation evidence, and disable path.
