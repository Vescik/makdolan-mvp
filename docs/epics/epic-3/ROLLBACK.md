# Rollback Plan

## Rollback Strategy

| Scenario | Rollback action | Owner | Expected time |
| --- | --- | --- | --- |
| Phase 01 contract docs cause validation or review failure | Revert the Phase 01 commit and regenerate `.ai/brain/index/` from the previous source state. | AI Brain maintainers | One local revert plus validation rerun. |
| Intelligence Layer source metadata is incomplete | Fix the contract files and rerun schema parse, AI Brain health, index, diff hygiene, and full local gate. | AI Brain maintainers | Same phase cycle. |

## Database Rollback Notes

| Item | Applies? | Notes |
| --- | --- | --- |
| Database migration rollback | no | Phase 01 does not change database or persistence behavior. |
| Data repair or backfill reversal | no | Phase 01 has no runtime data migration. |
| Data backup needed | no | Phase 01 is repository docs/schema work only. |

## Feature Flag Rollback Notes

| Flag | Applies? | Rollback value | Notes |
| --- | --- | --- | --- |
| None | no | None | No feature flags are introduced in Phase 01. |

## Deployment Rollback Notes

| Platform | Rollback action | Notes |
| --- | --- | --- |
| Web | Revert docs/schema/index/memory commits if needed. | No web runtime behavior changes in Phase 01. |
| iOS | Not applicable. | No native runtime behavior changes in Phase 01. |
| Android | Not applicable. | No native runtime behavior changes in Phase 01. |

## Manual Recovery Notes

| Recovery step | Owner | Evidence |
| --- | --- | --- |
| Regenerate AI Brain index after rollback or fix. | AI Brain maintainers | `npm run brain:index` |
| Re-run AI Brain health and full local gate. | AI Brain maintainers | `npm run brain:health`, `bash scripts/diff-gate.sh` |

## Rollback Validation

| Check | Required? | Evidence |
| --- | --- | --- |
| Rollback path reviewed | yes | This file records contract-only rollback. |
| Data safety reviewed | yes | No runtime data or persistence changes in Phase 01. |
| Release notes align with rollback notes | yes | `RELEASE_NOTES.md` marks no user-facing/runtime changes. |
