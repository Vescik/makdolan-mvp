# RAL-4 Merge Gate

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral4-merge-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines required evidence before any future RAL-4 merge action. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Purpose

The RAL-4 merge gate determines whether merge eligibility can be proven. It does not perform a merge.

## Required Evidence

- Active RAL-4 profile explicitly allows the merge candidate.
- Matching PR exists.
- PR source branch matches the profile.
- PR target branch is `main`.
- PR is open and not draft.
- Local release evidence has no blockers.
- Branch protection is verified from GitHub.
- Required checks from branch protection are present and successful.
- Remote Codex gate passes when configured.
- Required review or approval policy is satisfied.
- Remote action log path is defined for any later execution phase.
- No stop condition is active.

## Branch Protection Rule

Unknown branch protection blocks merge eligibility. A dry-run checker may report branch protection as `not_assessed`, but it must not claim merge eligibility unless branch protection is verified and satisfied.

## Required Checks Rule

Required checks must be matched to the current PR check rollup or equivalent GitHub status evidence. Missing, pending, skipped, cancelled, failed, stale, or unknown required checks block eligibility.

## Review Rule

Required human review must be satisfied when branch protection or repository policy requires it. If review requirements cannot be verified, merge eligibility is not proven.

## Allows

- Dry-run merge eligibility assessment.
- Future merge planning when all required evidence is present.

## Does Not Allow

- Merge.
- Push.
- PR update.
- Workflow dispatch.
- Final certification.
- Final certificate storage.
- GitHub Release.
- Deployment.
- Secret access.
- Branch protection changes.

## Output States

- `eligible`: All required evidence is verified and no blocker remains.
- `not_eligible`: Evidence proves one or more blockers.
- `not_proven`: Evidence is missing, unavailable, or not assessed.

Only a future RAL-4 execution phase may use `eligible` as one input to a merge decision.
