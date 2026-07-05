# RAL-3 Unattended Remote Write Policy Report

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral3-unattended-remote-write-policy-report` |
| class | `generated` |
| status | `draft` |
| date | 2026-07-05 |
| generated_by | Codex |
| source_prompt | `MIP-RO-RAL3-UNATTENDED-MODE-POLICY-001` |
| authority | Validates policy-only support for AskApproval=Never RAL-3 PR lifecycle mode; does not activate or execute remote actions. |

## Files Inspected

- `.ai/brain/release_orchestrator/`
- `.ai/brain/release_orchestrator/policies/release_autonomy_levels.md`
- `.ai/brain/release_orchestrator/policies/remote_action_policy.md`
- `.ai/brain/release_orchestrator/policies/approval_profile_policy.md`
- `.ai/brain/release_orchestrator/policies/emergency_stop_policy.md`
- `.ai/brain/release_orchestrator/gates/release_gate_matrix.md`
- `.ai/brain/release_orchestrator/gates/pr_gate.md`
- `.ai/brain/release_orchestrator/loops/ral3_autonomous_pr_lifecycle_loop.md`
- `.ai/brain/release_orchestrator/activation/epic4_ral3_autonomy_profile.md`
- `.ai/brain/release_orchestrator/activation/epic4_ral3_approval_record.md`
- `.ai/brain/release_orchestrator/activation/epic4_ral3_stop_conditions.md`
- `.ai/brain/release_orchestrator/activation/epic4_ral3_pr_recovery_report.md`

## Files Changed

- `.ai/brain/release_orchestrator/policies/approval_profile_policy.md`
- `.ai/brain/release_orchestrator/policies/remote_action_policy.md`
- `.ai/brain/release_orchestrator/activation/epic4_ral3_autonomy_profile.md`
- `.ai/brain/release_orchestrator/activation/epic4_ral3_approval_record.md`

## Files Created

- `.ai/brain/release_orchestrator/policies/ral3_unattended_remote_write_policy.md`
- `.ai/brain/release_orchestrator/validation/ral3_unattended_remote_write_policy_report.md`

## AskApproval=Never Model

`AskApproval=Never` is supported only as a runtime mode paired with a pre-authorized RAL-3 autonomy profile. It is not standalone permission and does not widen RAL-3.

The policy requires profile-level approval, passing gates, a clean publication state, remote action logging, and post-action verification before unattended RAL-3 remote writes.

## Allowed Unattended Actions

- Push the current certified epic branch.
- Open PR from the epic branch to `main`.
- Update the matching PR body.
- Monitor PR checks.
- Classify PR failures.
- Repair CI failures within approved scope.
- Push scoped repair commits after local validation passes.

## Forbidden Actions

- Merge.
- Final certification workflow dispatch.
- Final certificate storage.
- Certificate storage PR merge.
- GitHub Release.
- Tag creation.
- Deploy.
- Production/native release.
- Secret access.
- `.env.local` access.
- Branch protection changes.
- Repository settings changes.
- Scheduled/background release automation.
- RAL-4/RAL-5/RAL-6 behavior.

## Safety Gates

Required gates remain:

- Release goal in scope.
- Active RAL-3 profile explicitly allows the action.
- PR gate passes.
- Phase certificates pass.
- Release candidate preflight has no blockers.
- Release candidate packet has no blockers.
- RAL-3 PR lifecycle plan or gate has no blockers.
- Worktree is clean.
- Remote branch/PR state is unambiguous.
- Remote action log exists before first remote write.

## Stop Conditions

Stop on stale evidence, failed gates, ambiguous remote state, command-runner block, out-of-scope CI failure, secret exposure, branch protection/repository-settings need, merge/release/deploy request, or RAL-4+ behavior.

If the environment blocks a pre-authorized remote write, classify it as `environment_policy_blocker`.

## Remaining Environment Limitations

The current local session has previously blocked `git push` with `approval required by policy, but AskForApproval is set to Never`. This policy defines how future environments should support unattended RAL-3, but it does not change this session's command-runner policy.

## Remote Action Confirmation

No push, PR creation/update, merge, workflow dispatch, GitHub Release, deploy, secret access, branch protection change, or RAL-3 execution activation occurred during this policy update.

## Validation

| Command | Result |
| --- | --- |
| `npm run brain:health` | PASS; 0 errors, 0 warnings. |
| `npm run brain:index` | PASS; indexed 662 files across 117 directories and updated generated AI Brain index files. |
| `git diff --check` | PASS. |
| `node scripts/plan-ral3-pr-lifecycle.mjs --epic epic-4 --json` | PASS with warnings; dry-run pass, 0 blockers, no remote actions executed, no secrets accessed. |

The RAL-3 dry-run plan reported the working tree as dirty. That warning is expected for this policy-edit task and remains a hard stop for any future RAL-3 publication or PR lifecycle execution until the policy changes are committed or otherwise resolved.
