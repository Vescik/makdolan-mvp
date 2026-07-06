# Epic 6 RAL-4 Merge Autonomy Profile

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic6-ral4-merge-autonomy-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-dry-run-only` |
| authority | Defines the bounded Epic 6 RAL-4 merge eligibility assessment envelope. |
| domain | AI Brain release orchestration |
| epic | `epic-6` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Profile Identity

| Field | Value |
| --- | --- |
| profile_id | `epic6-ral4-merge-eligibility-profile` |
| epic_id | `epic-6` |
| autonomy_level | `RAL-4` |
| source_branch | `epic/epic-6-autonomous-ai-brain` |
| target_branch | `main` |
| repository | `Vescik/makdolan-mvp` |
| target_version | `v0.6.0` |
| current_state | `dry-run-eligibility-only` |
| expiration | `At accepted merge eligibility report, blocker, user revocation, branch mismatch, PR closure, or 2026-08-06 review date, whichever occurs first.` |

## Purpose

This profile aligns Epic 6 merge eligibility checks with the Epic 6 branch and workspace. It removes Epic 4 identity drift from dry-run blocker reporting while preserving the repository rule that this profile does not merge, deploy, tag, dispatch workflows, store certificates, or create a GitHub Release.

## Allowed In This Profile

- Read local Epic 6 release evidence.
- Read local RAL-4 policy, gate, and schema artifacts.
- Inspect PR #23 or any unambiguous Epic 6 PR from `epic/epic-6-autonomous-ai-brain` to `main`.
- Inspect branch protection and PR check rollup through read-only GitHub CLI commands.
- Produce dry-run merge eligibility reports.

## Required Merge Eligibility Evidence

- PR exists, is open, is not draft, and targets `main`.
- PR source branch is `epic/epic-6-autonomous-ai-brain`.
- Local Epic 6 release preflight has no blockers.
- All thirteen Epic 6 phase certificates are present and `PASS`.
- Branch protection is verified.
- Required checks from branch protection are successful.
- `epic_pr_codex_gate` is successful when configured. This check is now deterministic and no longer runs paid OpenAI Codex PR review.
- Required human review is satisfied when branch protection or repository policy requires it.
- No active blocker remains in PR, CI, security, migration, release notes, rollback notes, risk register, certificates, or release orchestration evidence.

## Forbidden Actions

- Merge.
- Force merge or branch protection bypass.
- Push.
- PR update.
- Workflow dispatch.
- Final certification.
- Final certificate storage.
- Certificate storage PR merge.
- GitHub Release.
- Tag creation.
- Deployment.
- Production or native release.
- Secret access.
- `.env.local` access.
- Branch protection changes.
- Repository settings changes.
- RAL-5, RAL-6, or RAL-7 behavior.

## Stop Conditions

Stop or report `merge_eligibility_not_proven` when:

- PR is missing, closed, draft, ambiguous, or targets the wrong branch.
- Branch protection cannot be fetched or is ambiguous.
- Required checks cannot be mapped to successful PR checks.
- Required checks are missing, pending, skipped, cancelled, failed, or stale.
- `epic_pr_codex_gate` is missing or not successful when required.
- Required review evidence is missing when reviews are required.
- Local evidence has blockers.
- Secret, deployment, release, branch-protection, or production authority is required.
- Merge would require any action outside this RAL-4 profile.

## Boundary

This profile supports dry-run merge eligibility assessment only. It does not authorize merge, release, deploy, final certification, certificate storage, GitHub Release, branch protection changes, or secret access.
