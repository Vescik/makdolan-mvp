# CI Repair Loop

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ci-repair-loop` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines future scoped CI repair behavior for PR lifecycle autonomy. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Loop

1. Read failing check summary.
2. Confirm failure is inside approved release goal scope.
3. Inspect source files directly.
4. Plan smallest repair.
5. Apply repair only to allowed files.
6. Run relevant local validation.
7. Update action/audit logs.
8. Update PR only if Level 3 profile allows it.
9. Stop when failure is outside scope, repeats, requires secrets, requires branch protection changes, or requires deployment/release authority.

## Forbidden Repairs

Do not disable checks, weaken gates, alter branch protection, hide failures, skip required validation, or expand scope to unrelated product/runtime behavior.
