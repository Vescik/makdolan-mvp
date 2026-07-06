# Epic 6 PR Preparation Packet

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-pr-preparation-packet` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines PR preparation evidence. It does not authorize PR creation or update. |
| domain | AI Brain autonomous SDLC |
| epic | `epic-6` |
| phase | `phase-10-autonomous-sdlc-loop-v1` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Packet Fields

- Packet ID.
- Epic ID and phase.
- Branch.
- Current HEAD SHA.
- Base branch and base SHA if available.
- Commit summary.
- Changed files.
- Validation commands and results.
- Phase certificate status.
- Publication blockers.
- PR title draft.
- PR body draft.
- Required reviewers.
- Rollback plan.
- Non-authorization statement.

## Required Blocker Checks

The packet must list blockers for missing phase certificates, failed validation, stale or absent publication preflight, dirty unrelated worktrees, missing `L10` approval, missing owner review, missing Checker review, and any attempt to treat PR preparation as PR creation.

## Non-Authorization

This packet can prepare the evidence needed for PR work. It does not push a branch, open a PR, update a PR, comment on a PR, merge, publish, deploy, release, or create a GitHub Release.
