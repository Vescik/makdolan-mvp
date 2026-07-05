# Merge Gate

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-merge-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the gate before future autonomous merge actions. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Required Evidence

- Approved Level 4 or higher autonomy profile explicitly allowing merge.
- PR gate passed.
- Required GitHub checks passed.
- Remote Codex review passed when configured.
- Branch protection satisfied.
- Required human review completed when applicable.
- No blockers in PR, CI, security, migration, release notes, rollback notes, or certificate evidence.

## Boundary

Merge remains disabled unless the autonomy profile explicitly allows it. A local certificate or local validation pass is not merge authority.
