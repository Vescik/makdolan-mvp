# Rollback Plan

## Rollback Strategy

Rollback is source-only. Revert the UI foundation commits or restore the prior screen-local styling from `main`; no data, dependency, environment, or release setting rollback is required.

| Scenario | Rollback action | Owner | Expected time |
| --- | --- | --- | --- |
| `UI regression or accessibility blocker` | Revert the phase work commit and keep the initial epic workspace commit for traceability. | `Codex / maintainer` | `Under 30 minutes` |
| `Design direction rejected` | Revert `src/ui/` and `src/screens/` changes, then supersede `docs/design/MVP_UI_FOUNDATION.md` with the accepted direction. | `Design system owner` | `Under 1 hour` |

## Database Rollback Notes

| Item | Applies? | Notes |
| --- | --- | --- |
| Database migration rollback | no | `No database or persistence changes.` |
| Data repair or backfill reversal | no | `No data shape or seed data changes.` |
| Data backup needed | no | `No production data touched.` |

## Feature Flag Rollback Notes

| Flag | Applies? | Rollback value | Notes |
| --- | --- | --- | --- |
| `None` | no | `None` | `No feature flags added.` |

## Deployment Rollback Notes

| Platform | Rollback action | Notes |
| --- | --- | --- |
| Web | `Revert phase work commit and redeploy prior build through normal release process.` | `No deployment action performed in this local phase.` |
| iOS | `Revert phase work commit before next native build.` | `No native project files changed.` |
| Android | `Revert phase work commit before next native build.` | `No native project files changed.` |

## Manual Recovery Notes

| Recovery step | Owner | Evidence |
| --- | --- | --- |
| `Confirm canonical MVP scope remains unchanged after rollback.` | `Maintainer` | `docs/product/PRODUCT_DECISIONS.md` |
| `Run UI validation after revert.` | `Codex / maintainer` | `npm run typecheck`, `npm run lint`, `npm test`, `npm run build:web` |

## Rollback Validation

| Check | Required? | Evidence |
| --- | --- | --- |
| Rollback path reviewed | yes | `This rollback plan.` |
| Data safety reviewed | yes | `No data, migration, or persistence changes in phase scope.` |
| Release notes align with rollback notes | yes | `Release notes list UI/docs-only product behavior changes.` |
