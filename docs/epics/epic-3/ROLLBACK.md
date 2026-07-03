# Rollback Plan

## Rollback Strategy

| Scenario | Rollback action | Owner | Expected time |
| --- | --- | --- | --- |
| Phase 01 contract docs cause validation or review failure | Revert the Phase 01 commit and regenerate `.ai/brain/index/` from the previous source state. | AI Brain maintainers | One local revert plus validation rerun. |
| Intelligence Layer source metadata is incomplete | Fix the contract files and rerun schema parse, AI Brain health, index, diff hygiene, and full local gate. | AI Brain maintainers | Same phase cycle. |
| Phase 02 JSON search output fails validation | Revert or fix the Phase 02 search/validator/docs commit, then rerun search smoke checks, `brain:search:validate`, AI Brain health, index, diff hygiene, and full local gate. | AI Brain maintainers | Same phase cycle. |
| Phase 03 ranking output fails validation | Revert or fix the Phase 03 ranking/validator/docs commit, then rerun ranked JSON smoke checks, `brain:search:validate`, AI Brain health, index, diff hygiene, and full local gate. | AI Brain maintainers | Same phase cycle. |
| Phase 04 context packet output fails validation | Revert or fix the Phase 04 context/validator/docs commit, then rerun context packet smoke checks, `brain:context:validate`, AI Brain health, index, diff hygiene, and full local gate. | AI Brain maintainers | Same phase cycle. |
| Phase 05 impact report output fails validation | Revert or fix the Phase 05 impact/validator/docs commit, then rerun impact smoke checks, `brain:impact:validate`, earlier-phase regression validators, AI Brain health, index, diff hygiene, and full local gate. | AI Brain maintainers | Same phase cycle. |
| Phase 06 search-evolution/final-validation artifacts fail validation | Revert or fix the Phase 06 docs/search-evolution/smoke-helper commit, then rerun `brain:smoke`, search/context/impact validators, JSONL parse checks, AI Brain health, index, diff hygiene, and full local gate. | AI Brain maintainers | Same phase cycle. |

## Database Rollback Notes

| Item | Applies? | Notes |
| --- | --- | --- |
| Database migration rollback | no | Phase 01 through Phase 06 do not change database or persistence behavior. |
| Data repair or backfill reversal | no | Phase 03 has no runtime data migration. |
| Data backup needed | no | Phase 06 changes local AI Brain governance/validation artifacts only and does not mutate source-of-truth domain artifacts. |

## Feature Flag Rollback Notes

| Flag | Applies? | Rollback value | Notes |
| --- | --- | --- | --- |
| None | no | None | No feature flags are introduced in Phase 01 through Phase 06. |

## Deployment Rollback Notes

| Platform | Rollback action | Notes |
| --- | --- | --- |
| Web | Revert docs/schema/search-tool/ranking/context/impact/search-evolution/index/memory commits if needed. | No web runtime behavior changes in Phase 01 through Phase 06. |
| iOS | Not applicable. | No native runtime behavior changes in Phase 01 through Phase 06. |
| Android | Not applicable. | No native runtime behavior changes in Phase 01 through Phase 06. |

## Manual Recovery Notes

| Recovery step | Owner | Evidence |
| --- | --- | --- |
| Regenerate AI Brain index after rollback or fix. | AI Brain maintainers | `npm run brain:index` |
| Re-run search validator after Phase 02 rollback or fix. | AI Brain maintainers | `npm run brain:search:validate` |
| Re-run ranked JSON validator after Phase 03 rollback or fix. | AI Brain maintainers | `npm run brain:search:validate` |
| Re-run context packet validator after Phase 04 rollback or fix. | AI Brain maintainers | `npm run brain:context:validate` |
| Re-run impact analysis validator after Phase 05 rollback or fix. | AI Brain maintainers | `npm run brain:impact:validate` |
| Re-run smoke and search-evolution JSONL parse checks after Phase 06 rollback or fix. | AI Brain maintainers | `npm run brain:smoke`, JSONL parse command |
| Re-run AI Brain health and full local gate. | AI Brain maintainers | `npm run brain:health`, `bash scripts/diff-gate.sh` |

## Rollback Validation

| Check | Required? | Evidence |
| --- | --- | --- |
| Rollback path reviewed | yes | This file records contract, source-aware retrieval, ranking, context-packet, impact/dependency, and Phase 06 search-evolution/final-validation rollback. |
| Data safety reviewed | yes | No runtime data or persistence changes in Phase 01 through Phase 06. |
| Release notes align with rollback notes | yes | `RELEASE_NOTES.md` marks no user-facing/runtime changes. |
