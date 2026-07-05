# Automation Boundary

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-IMPLEMENT |

## Purpose

This boundary prevents Epic 4 readiness documentation from being mistaken for active automation authority.

## Ownership Boundary

| Area | Owner | Epic 4 status |
| --- | --- | --- |
| Agent Harness readiness contracts | Epic 4 | May define local non-executing contracts. |
| Autonomous SDLC automation | Epic 5 | Deferred; not implemented or activated in Epic 4. |
| Scheduled agents | Epic 5 | Deferred; not implemented or activated in Epic 4. |
| Background scans | Epic 5 | Deferred; not implemented or activated in Epic 4. |
| Worktree orchestration | Epic 5 | Deferred; not implemented or activated in Epic 4. |
| Automatic PR creation | Epic 5 | Deferred; not implemented or activated in Epic 4. |
| Automation gates | Epic 5 | Deferred; not implemented or activated in Epic 4. |
| MCP | Epic 7 | Deferred; not implemented or activated in Epic 4. |
| Embeddings | Epic 7 | Deferred; not implemented or activated in Epic 4. |
| Vector DB | Epic 7 | Deferred; not implemented or activated in Epic 4. |
| Remote services/external APIs | Epic 7 or later explicit approval | Deferred; not implemented or activated in Epic 4. |
| Release/deployment automation | Release governance, not Epic 4 Phase 05 | Not implemented or activated in Epic 4. |

## What Epic 4 May Define

Epic 4 may define:

- Local source-boundary contracts.
- Goal and context intake contracts.
- Role contracts and local tool-use permissions.
- Maker/Checker loops, handoff contracts, validation loops, and acceptance gates.
- Stop conditions and escalation matrix.
- Non-executing orchestration readiness prerequisites.
- Epic 5 handoff requirements for Phase 06 to package later.
- Risk registers and local documentation updates.

## What Epic 4 Must Not Execute

Epic 4 must not execute:

- Scheduled agents.
- Background scans.
- Autonomous SDLC loops.
- Worktree orchestration.
- Automatic PR creation or automatic PR updates.
- Automation activation records that trigger behavior.
- Remote services or external APIs.
- MCP usage.
- Embedding generation.
- Vector database setup or queries.
- Release automation.
- Deployment automation.
- Secret access flows beyond local redaction/avoidance rules.
- Production/private data processing.
- Destructive operations without explicit approval.

## Prohibited Automation In Epic 4

| Prohibited behavior | Required action |
| --- | --- |
| Creating active schedules, timers, daemons, background jobs, or recurring scans. | Stop and defer to Epic 5. |
| Creating scripts or workflows that autonomously modify source, branches, worktrees, PRs, or releases. | Stop and defer to Epic 5 or release governance. |
| Creating activation records, config, or examples that could be interpreted as enabled automation. | Stop; if an example is ever approved, it must be clearly inactive/report-only and pass automation activation validation. |
| Calling remote services, external APIs, MCP servers, embedding services, or vector databases. | Stop and defer to Epic 7 or later approved scope. |
| Claiming local readiness as production, public, native, PR, merge, final release, or GitHub Release readiness. | Stop and correct language. |

## Escalation Before Future Activation

Before any future automation activation, a future epic must provide:

- Approved goal contract.
- Named owner and reviewer.
- Data exposure statement.
- Network posture.
- Secrets posture.
- Sandbox and write scope.
- Validation and dry-run evidence.
- Stop-condition and escalation plan.
- Rollback/disable path.
- First-run human and Checker review.
- Approval record.

Without those items, the automation request is a hard stop.

## Boundary Statement

Phase 05 completes readiness documentation only. It does not activate Epic 5 automation, implement Epic 7 infrastructure, create release/deployment automation, or change product runtime behavior.
