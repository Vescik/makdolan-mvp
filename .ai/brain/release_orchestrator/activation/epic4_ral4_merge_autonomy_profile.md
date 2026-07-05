# Epic 4 RAL-4 Merge Autonomy Profile

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-ral4-merge-autonomy-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the bounded Epic 4 RAL-4 merge gate profile for future merge eligibility assessment. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |
| source_prompt | `MIP-RO-RAL4-MERGE-GATE-PHASE-01-IMPLEMENT` |

## Profile Identity

| Field | Value |
| --- | --- |
| profile_id | `epic4-ral4-autonomous-merge-gate-profile` |
| epic_id | `epic-4` |
| autonomy_level | `RAL-4` |
| source_branch | `epic/epic-4-agent-harness` |
| target_branch | `main` |
| target_version | `v0.1.0` |
| current_state | `dry-run-eligibility-only` |
| expiration | `At first accepted RAL-4 checker result, blocker, user revocation, branch mismatch, PR closure, or 2026-08-05 review date, whichever occurs first.` |

## Purpose

This profile defines the future RAL-4 merge gate boundary for Epic 4. Phase 01 is dry-run only and does not authorize a merge.

RAL-4 does not mean "CI green equals merge." RAL-4 merge eligibility can be proven only when repository branch protection, required checks, remote Codex review, required review/approval policy, PR identity, local evidence, and stop-condition review are all satisfied for the current PR.

## Allowed In Phase 01

- Read local release evidence.
- Read local RAL-4 policy, gate, and schema artifacts.
- Inspect PR status when a PR is supplied or discoverable.
- Inspect branch protection when GitHub CLI/auth allows read-only access.
- Inspect PR check rollup and review decision when available.
- Produce dry-run merge eligibility reports.

## Future RAL-4 Candidate Action

A future RAL-4 execution phase may merge only if a separate explicit execution prompt, active profile, current checker PASS, remote action log, and all branch-protection/review gates allow it.

This Phase 01 profile does not activate that execution path.

## Required Merge Preconditions

- RAL-4 profile is active and unexpired.
- PR exists and is unambiguous.
- PR source branch is `epic/epic-4-agent-harness`.
- PR target branch is `main`.
- PR is open and not draft.
- Local Epic 4 release evidence has no blockers.
- Required status checks from branch protection pass for the current PR.
- `epic_pr_codex_gate` passes when configured.
- Remote Codex review returns merge allowance through the configured gate.
- Branch protection is fetched and satisfied.
- Required human review is satisfied when branch protection or repository policy requires it.
- No blockers remain in PR, CI, security, migration, release notes, rollback notes, risk register, certificates, or release orchestration evidence.

## Forbidden Actions

- Merge in Phase 01.
- Force merge or branch-protection bypass.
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
- RAL-5/RAL-6/RAL-7 behavior.

## Stop Conditions

Stop or report `merge_eligibility_not_proven` when:

- PR is missing, closed, draft, ambiguous, or targets the wrong branch.
- Branch protection cannot be fetched or is ambiguous.
- Required checks cannot be mapped to successful PR checks.
- Required checks are missing, pending, skipped, cancelled, failed, or stale.
- `epic_pr_codex_gate` is missing or not successful when required.
- Required review evidence is missing or not approved.
- Local evidence has blockers.
- Secret, deployment, release, branch-protection, or production authority is required.
- Merge would require any action outside the active RAL-4 profile.

## Boundary

This profile supports dry-run merge eligibility assessment only. It does not authorize merge, release, deploy, final certification, certificate storage, GitHub Release, branch protection changes, or secret access.
