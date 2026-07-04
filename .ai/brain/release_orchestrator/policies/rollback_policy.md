# Rollback Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-rollback-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines rollback, disable, and recovery requirements for future release orchestration. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Policy

Every allowed remote action must have a rollback or stop path before it runs.

## Rollback Requirements By Action

| Action | Required rollback or stop path |
| --- | --- |
| Push branch | Stop further updates; identify revert or follow-up commit path. |
| Open/update PR | Close, convert to draft, or update PR with blocker status when approved. |
| CI repair commit | Revert or supersede scoped repair commit after review. |
| Merge | Revert merge or apply hotfix path under repository policy. |
| Final certification | Rerun certification if target changes; do not store stale certificate. |
| Final certificate storage | Close certificate PR or submit certificate-only correction. |
| GitHub Release | Follow GitHub release rollback policy; do not delete tags without explicit owner approval. |
| Deployment | Use deployment-specific rollback plan from deployment contract. |

## Disable Path

Future automation must include a profile disable path. Disabling a profile must block new actions and preserve audit logs.

## Boundary

Rollback planning does not authorize destructive actions. Destructive commands require explicit approval and a recovery plan.
