# Autonomous Release Loop

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-autonomous-release-loop` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the future policy-bounded autonomous release loop. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Loop States

1. Intake release goal contract.
2. Confirm approval profile and autonomy level.
3. Inspect source-of-truth files.
4. Build release candidate packet.
5. Run local gates.
6. Execute only allowed action for the current level.
7. Log action and audit evidence.
8. Run post-action verification.
9. Stop, rollback, or continue according to gate result.
10. Handoff with precise readiness boundaries.

## Level 3 Loop Boundary

At Level 3 the loop may stop after PR is green. It must not merge, dispatch final certification, create final certificates, create GitHub Releases, or deploy.

## Phase 01 Boundary

This file defines a future loop only. It does not implement an automation runner.
