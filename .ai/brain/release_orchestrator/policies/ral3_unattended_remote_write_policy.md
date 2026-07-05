# RAL-3 Unattended Remote Write Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral3-unattended-remote-write-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines how AskApproval=Never may be used for pre-authorized RAL-3 PR lifecycle remote writes. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Purpose

This policy allows a future Release Orchestrator run to operate with `AskApproval=Never` only when remote PR lifecycle actions have already been approved by a bounded RAL-3 autonomy profile.

`AskApproval=Never` is not permission by itself. It is a runtime mode that may execute only the actions already authorized by the active profile, release goal, gates, and stop-condition review.

## When AskApproval=Never Is Allowed

`AskApproval=Never` is allowed for RAL-3 unattended remote write mode only when all of these are true:

1. A release goal exists and names the epic, source branch, target branch, and allowed RAL.
2. A human-approved autonomy profile exists and explicitly allows unattended RAL-3 PR lifecycle actions.
3. The approval record states that profile-level approval replaces command-level approval for the listed RAL-3 actions.
4. The environment is configured so the approved commands can execute without interactive approval prompts.
5. The PR gate and required local gates pass immediately before remote execution.
6. The remote action log exists before the first remote write.
7. No hard stop condition is active.

If any condition is missing, `AskApproval=Never` must behave as default deny.

## Required Pre-Authorized Autonomy Profile

The active profile must name:

- `autonomy_level`: exactly `RAL-3` for unattended PR lifecycle execution.
- Source branch.
- Target branch.
- Approved remote surface.
- Allowed commands or mechanisms.
- Forbidden commands or mechanisms.
- Local validation gates.
- Remote action log path.
- Expiration or revocation event.
- Emergency stop owner or role.

Broad statements such as "release prep approved", "ready to release", or "approval enabled" are not enough.

## Required Release Goal

The release goal must define:

- Epic ID.
- Target version.
- Source branch.
- Target branch.
- RAL boundary.
- Allowed remote action categories.
- Forbidden release, deploy, merge, secret, and branch-protection actions.
- Success statuses and blocked statuses.

## Allowed RAL-3 Unattended Actions

When all gates pass and the active profile explicitly allows them, unattended RAL-3 may perform only:

- Push the current certified epic branch to the approved remote.
- Open a PR from the current epic branch to `main`.
- Update the matching PR body.
- Monitor PR checks.
- Classify PR check failures.
- Repair CI failures within approved RAL-3 scope.
- Push scoped repair commits after local validation passes.
- Update PR evidence after local validation passes.

## Forbidden Actions

Unattended RAL-3 must not perform:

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
- `.env.local` inspection, printing, summarizing, copying, or persistence.
- Credential creation, rotation, storage, or exfiltration.
- Branch protection changes.
- Repository settings changes.
- Scheduled or background release automation.
- RAL-4, RAL-5, RAL-6, or RAL-7 behavior.

## Required Local Gates

Before any unattended remote write, all required gates must pass:

- Current branch matches the profile.
- Target branch matches the profile.
- Worktree is clean except for explicitly allowed and committed certificate-only state.
- Phase certificate checks pass for all expected phases.
- Release candidate preflight has no blockers.
- Release candidate packet has no blockers.
- RAL-3 PR lifecycle plan or gate has no blockers.
- Required local validation passes.
- Final release certificate is not invented.
- Remote branch and PR state are not ambiguous.

## Required Remote Action Log

The remote action log must exist before the first remote write.

Each remote action requires:

- A pre-action log entry or prepared log record that captures planned action, approval basis, gates, preconditions, stop review, and rollback or stop path.
- A post-action log entry that records the command or mechanism, result, remote object affected, verification result, blockers, warnings, and next step.

If the process cannot persist a post-action log entry, the agent must stop after the current action and report the logging failure as a blocker before any next remote write.

## Required Post-Action Verification

After every unattended remote write, the agent must verify:

- The remote branch or PR state changed exactly as intended.
- The remote action stayed inside RAL-3.
- No merge, release, deploy, final certification, final certificate storage, branch protection change, or secret access occurred.
- Required PR metadata, branch names, and target branch remain correct.
- The next action is still allowed by the active profile.

## Emergency Stop Conditions

Stop immediately when:

- The command runner blocks a pre-authorized remote write.
- A requested action exceeds RAL-3.
- A gate fails, is missing, stale, or contradictory.
- Remote branch or PR state is ambiguous.
- A PR check failure is outside approved repair scope.
- A repair would weaken tests, lint, typecheck, workflows, release gates, branch protection, or review gates.
- Secret exposure is suspected.
- `.env.local` or credentials would need to be read.
- Branch protection or repository settings would need alteration.
- Merge, final certification, GitHub Release, deployment, native release, production release, or RAL-4+ behavior is requested.
- Approval expires or is revoked.

## Rollback And Disable Path

To disable unattended RAL-3:

1. Mark the active profile as revoked, expired, or blocked.
2. Record the stop in the remote action log or validation report.
3. Stop all remote actions.
4. Leave any existing PR open for human review unless a maintainer explicitly instructs otherwise.
5. Do not force-push, close PRs, delete branches, revert commits, or alter branch protection automatically.

Rollback for a bad PR update is a future scoped CI/PR repair action only when the profile allows it and local validation passes.

## Environment Requirements

The execution environment must:

- Permit the approved Git and GitHub CLI/API commands without interactive command approval prompts.
- Use repository-authenticated GitHub access scoped to PR lifecycle actions.
- Keep secrets hidden and unavailable to the agent.
- Preserve local working-tree and certificate checks before writes.
- Allow logs and reports to be written locally.

If the environment uses `AskApproval=Never` but still blocks remote writes, classify the result as `environment_policy_blocker`, stop, and report the exact command that was blocked. Do not bypass the blocker with lower-level protocols or alternate remote-write mechanisms unless a separate approved profile explicitly names that mechanism.

## Boundary

This policy does not activate RAL-3. It defines the conditions under which a later approved RAL-3 execution prompt may run unattended PR lifecycle actions.

This policy does not authorize merge, final certification, final certificate storage, GitHub Release, deployment, native release, production release, secret access, branch protection changes, or RAL-4+ behavior.
