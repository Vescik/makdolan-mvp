# Epic 2 Rollback Plan

## Rollback Strategy

Rollback actions will be finalized as phase scope is approved. Until implementation begins, rollback is limited to reverting local documentation commits.

| Scenario | Rollback action | Owner | Expected time |
| --- | --- | --- | --- |
| Startup workspace is incorrect | Revert the local startup commit before publication. | `Makdolan maintainers` | `Minutes` |
| A future phase introduces a blocking app regression | Revert the phase work commit or follow phase-specific rollback notes before push/merge. | `Makdolan maintainers` | `Phase-specific` |

## Database Rollback Notes

| Item | Applies? | Notes |
| --- | --- | --- |
| Database migration rollback | no | No database migration is part of startup. |
| Data repair or backfill reversal | no | No data repair or backfill is part of startup. |
| Data backup needed | no | No persistent data is changed by startup. |

## Feature Flag Rollback Notes

| Flag | Applies? | Rollback value | Notes |
| --- | --- | --- | --- |
| `None` | no | `None` | No feature flags are part of startup. |

## Deployment Rollback Notes

| Platform | Rollback action | Notes |
| --- | --- | --- |
| Web | `Not applicable during startup` | No deployment is performed. |
| iOS | `Not applicable during startup` | No native release is performed. |
| Android | `Not applicable during startup` | No native release is performed. |

## Manual Recovery Notes

| Recovery step | Owner | Evidence |
| --- | --- | --- |
| Verify local branch and workspace before phase planning. | `Makdolan maintainers` | `git branch --show-current`; `test -d docs/epics/epic-2` |

## Rollback Validation

| Check | Required? | Evidence |
| --- | --- | --- |
| Rollback path reviewed | yes | `pending phase certification` |
| Data safety reviewed | when applicable | `not applicable during startup` |
| Release notes align with rollback notes | yes | `pending final certification` |
