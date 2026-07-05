# Epic 4 RAL-3 Approval Record

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-ral3-approval-record` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Records the bounded Epic 4 RAL-3 activation approval status for profile preparation only. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |
| source_prompt | `MIP-RO-RAL3-ACTIVATION-PHASE-01-IMPLEMENT` |

## Approval Summary

RAL-3 is approved only for Epic 4 Autonomous PR Lifecycle preparation.

This approval record allows the local release goal, autonomy profile, stop conditions, validation report, and related readiness evidence to exist. It does not authorize remote execution.

## Approved Preparation Scope

Approved now:

- Create the Epic 4 RAL-3 release goal.
- Create the Epic 4 RAL-3 autonomy profile.
- Create the Epic 4 RAL-3 stop conditions.
- Create this approval record.
- Run local release preflight, candidate packet, RAL-3 dry-run plan, AI Brain health/index, and diff hygiene checks.
- Prepare for a later explicit RAL-3 execution prompt.

## Unattended RAL-3 Intent

Maintainer intent for future RAL-3 execution is profile-level approval, not per-command approval.

After this profile is activated by an explicit RAL-3 execution prompt and all required gates pass, RAL-3 may run in an `AskApproval=Never` environment for the approved PR lifecycle actions only:

- Push the certified source branch.
- Open or update the Epic 4 PR to `main`.
- Update PR body/evidence.
- Monitor PR checks.
- Repair scoped CI failures after local validation.
- Push scoped repair commits after local validation and publication gates pass.

This unattended intent does not authorize merge, final certification workflow dispatch, final certificate storage, certificate storage PR merge, GitHub Release, tag creation, deployment, production/native release, secret access, `.env.local` access, branch protection changes, repository settings changes, scheduled/background release automation, or RAL-4/RAL-5/RAL-6 behavior.

The execution environment must permit the approved remote write commands. If the environment blocks a pre-authorized RAL-3 remote write, stop and report `environment_policy_blocker` with the blocked command and no remote-action bypass.

## Not Approved By This Record

This record does not approve:

- Push.
- PR creation.
- PR update.
- CI monitoring.
- CI repair commits.
- Merge.
- Final certification workflow dispatch.
- Final certificate storage.
- Certificate storage PR merge.
- GitHub Release creation.
- Tag creation.
- Deployment.
- Production release.
- Native iOS or Android release.
- Secret access.
- Branch protection changes.
- Scheduled/background automation.
- MCP.
- Embeddings.
- Vector DB.
- Worktree orchestration.
- RAL-4, RAL-5, RAL-6, or RAL-7 behavior.

## Requirements Before Future RAL-3 Remote Execution

Future RAL-3 remote execution still requires:

- This activation profile.
- Final local preflight.
- Checker `PASS`.
- Explicit RAL-3 execution prompt.
- Clean worktree.
- Current phase certificate evidence.
- Current release candidate packet with no blockers.
- Current RAL-3 PR lifecycle gate pass.
- Remote action logging.
- No active stop condition.

## Future Autonomy Levels

Future RAL-4, RAL-5, RAL-6, and RAL-7 require separate approval.

No approval for merge, final certification, final certificate storage, GitHub Release, deployment, native release, production release, branch protection changes, or secret access is implied by this RAL-3 preparation record.

## Approval Basis

This bounded preparation record is based on:

- Epic 4 local certification.
- Release Orchestrator final acceptance with warnings.
- Release Orchestrator warning hardening.
- Epic 4 release-prep report.
- Release prep checker acceptance for RAL-3 activation-profile drafting.

Each source is local evidence only. Remote PR checks, branch protection, remote Codex review, required human review, merge, final certification, final certificate storage, GitHub Release, deployment, native release, and production release remain separate gates.
