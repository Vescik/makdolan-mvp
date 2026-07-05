# Epic 6 PR Automation Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-pr-automation-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines PR automation as gated. This policy allows PR preparation packets by default, not automatic PR creation or update. |
| domain | AI Brain autonomous SDLC |
| epic | `epic-6` |
| phase | `phase-10-autonomous-sdlc-loop-v1` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Autonomous SDLC Loop v1 may prepare PR evidence, title/body drafts, review checklists, and publication readiness packets. It must not create, update, comment on, merge, or publish PRs unless `L10` authority and exact approval exist.

## Default PR Posture

| Behavior | Default |
| --- | --- |
| PR preparation packet | Allowed at `L2`. |
| Branch push | Not allowed by this policy alone. |
| PR creation/update/comment | `L10`, explicit approval required. |
| Automatic PR loop | Forbidden by default. |
| Merge | Not authorized. |
| Release or GitHub Release | Not authorized. |

## PR Preparation Requirements

PR preparation packet must include:

- Branch name.
- Commit SHA.
- Phase/epic summary.
- Files changed.
- Validation evidence.
- Local certificate status.
- Known warnings/blockers.
- Required reviewers.
- Rollback notes.
- PR title/body draft.
- Explicit non-authorization for publication unless `L10` approval exists.

## Publication Stop Conditions

Stop before PR behavior when:

- Phase certificate is missing or stale.
- `scripts/check-phase-certificate.sh` fails.
- Branch is not approved for push.
- Validation failed.
- Git working tree has unrelated uncommitted changes.
- Approval is broad, missing, fake, expired, or ambiguous.
- PR action would bypass branch protection or required review.
