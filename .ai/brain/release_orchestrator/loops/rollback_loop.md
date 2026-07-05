# Rollback Loop

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-rollback-loop` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines future rollback and stop-loop behavior. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Loop

1. Detect failed gate, emergency stop, or owner revocation.
2. Stop new actions.
3. Read rollback policy and action log.
4. Identify the safest non-destructive recovery path.
5. Request explicit approval for destructive or remote rollback.
6. Execute only approved rollback steps.
7. Verify recovery.
8. Record audit evidence and follow-up.

## Boundary

Rollback planning is allowed. Destructive rollback execution requires explicit approval.
