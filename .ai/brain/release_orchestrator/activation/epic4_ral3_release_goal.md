# Epic 4 RAL-3 Release Goal

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-ral3-release-goal` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the Epic 4 RAL-3 release goal for autonomous PR lifecycle preparation only. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |
| source_prompt | `MIP-RO-RAL3-ACTIVATION-PHASE-01-IMPLEMENT` |

## Goal Identity

| Field | Value |
| --- | --- |
| release_goal_id | `epic4-ral3-autonomous-pr-lifecycle` |
| epic_id | `epic-4` |
| source_branch | `epic/epic-4-agent-harness` |
| target_branch | `main` |
| target_version | `v0.1.0` |
| ral | `RAL-3` |
| purpose | Autonomous PR lifecycle preparation for Epic 4. |
| autonomy_profile | `.ai/brain/release_orchestrator/activation/epic4_ral3_autonomy_profile.md` |
| stop_conditions | `.ai/brain/release_orchestrator/activation/epic4_ral3_stop_conditions.md` |
| approval_record | `.ai/brain/release_orchestrator/activation/epic4_ral3_approval_record.md` |
| planned_remote_action_log_path | `.ai/brain/release_orchestrator/activation/epic4_ral3_remote_action_log.jsonl` |

## Current Authorization Status

This goal authorizes only RAL-3 activation setup and readiness planning.

It does not authorize push, PR creation or update, CI monitoring, CI repair commits, merge, final certification workflow dispatch, final certificate storage, GitHub Release creation, deployment, production release, native release, branch protection changes, secret access, scheduled/background automation, MCP, embeddings, vector DB, or remote services beyond a later explicitly approved GitHub PR lifecycle execution.

Remote PR lifecycle execution remains blocked until all of the following exist and pass:

- This release goal.
- The Epic 4 RAL-3 autonomy profile.
- Final local preflight with no blockers.
- Checker `PASS` for the activation setup.
- Explicit later RAL-3 execution prompt.
- Remote action logging path and write rules.
- Clean worktree and branch/target verification.

## Allowed Actions

Allowed now:

- Read local Release Orchestrator, Epic 4, certificate, workflow, and governance evidence.
- Run local release preflight.
- Generate or inspect local release candidate packet evidence.
- Generate or inspect local RAL-3 PR lifecycle dry-run plans.
- Record this release goal, autonomy profile, stop conditions, approval record, validation report, and memory evidence.

Allowed later under RAL-3 only after final local preflight checker passes and a later execution prompt explicitly authorizes the action:

- Push the certified source branch.
- Open or update the Epic 4 PR.
- Monitor PR checks after the PR exists.
- Repair CI blockers within approved scope.
- Update the PR after local checks pass.
- Record remote action log entries for each planned and executed PR lifecycle action.

## Forbidden Actions

This goal does not allow:

- Merge.
- Final certification workflow dispatch.
- Final certificate storage PR merge.
- GitHub Release creation.
- Tag creation.
- Deployment.
- Production release.
- Native iOS or Android release.
- Secret access, `.env.local` inspection, credential creation, or credential rotation.
- Branch protection changes.
- Repository settings changes.
- Scheduled/background release automation.
- Worktree orchestration.
- MCP, embeddings, vector DB, external release services, or remote services outside the later approved GitHub PR lifecycle.
- RAL-4, RAL-5, RAL-6, or RAL-7 behavior.

## Stop Conditions

Stop immediately when any condition in `.ai/brain/release_orchestrator/activation/epic4_ral3_stop_conditions.md` is active.

The most important hard stops are:

- Missing, stale, invalid, or contradictory phase certificate evidence.
- Failed local validation, release preflight, candidate packet generation, or RAL-3 dry-run plan.
- Dirty worktree with unexplained unrelated changes.
- Branch mismatch or target branch mismatch.
- Secret exposure risk.
- Ambiguous GitHub authentication or remote state.
- Any request to merge, run final certification, store a final certificate, create a GitHub Release, deploy, or perform production/native release work.
- Missing remote action log path before any future remote action.

## Required Evidence

Before later RAL-3 execution, the agent must inspect or regenerate:

- `docs/epics/epic-4/EPIC.md`
- `docs/epics/epic-4/PHASES.md`
- `docs/epics/epic-4/ACCEPTANCE.md`
- `docs/epics/epic-4/RELEASE_NOTES.md`
- `docs/epics/epic-4/ROLLBACK.md`
- `docs/epics/epic-4/RISK_REGISTER.md`
- `docs/epics/epic-4/certificates/`
- `.ai/brain/agent_harness/validation/epic4_certification_report.md`
- `.ai/brain/release_orchestrator/validation/release_orchestrator_final_acceptance_report.md`
- `.ai/brain/release_orchestrator/activation/epic4_release_prep_report.md`
- Current local release preflight output.
- Current local release candidate packet output.
- Current local RAL-3 PR lifecycle dry-run output.
- Current git branch, latest commit, and worktree state.

## Required Local Checks

Required before later execution:

- `node scripts/check-release-candidate-preflight.mjs --epic epic-4 --json`
- `node scripts/build-release-candidate-packet.mjs --epic epic-4 --json`
- `node scripts/plan-ral3-pr-lifecycle.mjs --epic epic-4 --json`
- `npm run brain:health`
- `git diff --check`
- `./scripts/check-phase-certificate.sh epic-4 <phase>` for every expected Epic 4 phase.
- `npm run epic:preflight -- --epic-id epic-4 --phase phase-06` with remote/env flags only when the later action requires them and they are safe.

## Required PR Checks

After a future PR exists, remote PR lifecycle work must respect:

- `Verify mobile and web / verify`
- `epic_pr_ci`
- `epic_pr_codex_review`
- `epic_pr_codex_gate`
- Required branch protection checks on `main`
- Required human review

These checks are authoritative merge gates. RAL-3 monitoring may observe and classify them, but it may not bypass them or approve merge.

## Rollback Or Disable Path

Disable the RAL-3 lifecycle by stopping before any next remote action and recording the reason in the remote action log path.

If a future RAL-3 action already pushed or updated a PR under a later approved execution prompt:

- Stop further remote actions.
- Leave branch protection and required checks intact.
- Do not force-push unless a separate emergency recovery approval explicitly authorizes it.
- Revert or repair only within approved PR lifecycle scope after local validation.
- Escalate to a maintainer for merge, final certification, GitHub Release, deployment, production, native, credential, or repository-setting issues.

## Approval Basis

This goal is based on:

- Epic 4 local certification.
- Release Orchestrator final acceptance with warnings.
- Epic 4 release-prep evidence.
- Release prep checker acceptance for RAL-3 activation profile drafting.

The approval basis is not release execution approval. It supports profile creation and future-gate planning only.

## Metadata Missing

- PR URL: missing until a later approved execution prompt opens or locates the PR.
- Remote branch existence: must be checked before a later push/update action.
- GitHub authentication state: intentionally unchecked in this setup phase.
- Remote action log file: path is reserved above; first write is deferred until a later execution prompt.
- Final release certificate: absent as expected before post-merge final certification and storage.
