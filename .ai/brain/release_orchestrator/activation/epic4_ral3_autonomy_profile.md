# Epic 4 RAL-3 Autonomy Profile

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-ral3-autonomy-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the bounded Epic 4 RAL-3 autonomy envelope for future autonomous PR lifecycle execution. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |
| source_prompt | `MIP-RO-RAL3-ACTIVATION-PHASE-01-IMPLEMENT` |

## Profile Identity

| Field | Value |
| --- | --- |
| profile_id | `epic4-ral3-autonomous-pr-lifecycle-profile` |
| release_goal_id | `epic4-ral3-autonomous-pr-lifecycle` |
| epic_id | `epic-4` |
| autonomy_level | `RAL-3` |
| source_branch | `epic/epic-4-agent-harness` |
| target_branch | `main` |
| target_version | `v0.1.0` |
| current_state | `profile-draft-only` |
| expiration | `At the first Epic 4 PR lifecycle completion, blocker, user revocation, branch mismatch, or 2026-08-05 review date, whichever occurs first.` |

## Authorization Boundary

This profile prepares a future RAL-3 Autonomous PR Lifecycle for Epic 4.

It does not activate remote execution by itself. Future remote execution requires:

- Final local preflight.
- Checker `PASS`.
- Explicit RAL-3 execution prompt.
- Clean worktree.
- Current certificate evidence.
- Remote action logging.
- No active stop condition.

Default deny applies. Any action not listed as allowed is forbidden.

## Explicitly Allowed Actions

Allowed in this setup phase:

- Local release preflight.
- Release candidate packet generation.
- PR lifecycle dry-run plan generation.
- Local validation and readiness evidence review.
- Local updates to this activation profile and related activation reports.

Allowed later only after final local preflight checker passes and an explicit RAL-3 execution prompt authorizes the action:

- Push source branch `epic/epic-4-agent-harness` to the approved GitHub remote.
- Open the Epic 4 PR from `epic/epic-4-agent-harness` to `main`.
- Update the Epic 4 PR body with current release candidate packet, validation, certificate, risk, rollback, and readiness-boundary evidence.
- Monitor PR checks after the PR exists.
- Classify PR check failures.
- Repair CI blockers within approved scope.
- Push repair commits to the same Epic 4 branch only after local checks pass.
- Update the PR after local checks pass.
- Record remote action log entries for each future remote action.

## Unattended Mode

`unattended_mode`: allowed only for RAL-3 PR lifecycle execution after all required gates pass and a prompt explicitly activates this profile.

`ask_approval`: `never-compatible` only when the execution environment permits the pre-authorized RAL-3 remote writes listed in this profile. `AskApproval=Never` is not additional authority; it only removes per-command prompts for actions already approved by this profile.

Allowed unattended commands or mechanisms:

- `git push` for `epic/epic-4-agent-harness` to the approved GitHub remote.
- GitHub CLI or approved GitHub API mechanism to open a PR from `epic/epic-4-agent-harness` to `main`.
- GitHub CLI or approved GitHub API mechanism to update the matching PR body.
- GitHub CLI or approved GitHub API mechanism to inspect PR checks.
- `git push` for scoped CI repair commits after local validation and certificate/publication gates pass.

Forbidden unattended commands or mechanisms:

- `gh pr merge`, merge API calls, or any merge mechanism.
- Workflow dispatch for final certification, certificate storage, GitHub Release, deploy, native release, or production release.
- Tag creation or GitHub Release creation.
- Secret, `.env.local`, credential, branch protection, or repository settings commands.
- Scheduled/background release automation.
- RAL-4, RAL-5, RAL-6, or RAL-7 actions.

Required unattended logs:

- `.ai/brain/release_orchestrator/activation/epic4_ral3_remote_action_log.jsonl`

Each remote action must have pre-action approval/gate evidence and post-action result/verification evidence.

If the command runner blocks a pre-authorized remote write anyway, stop and report `environment_policy_blocker`. Do not bypass the block with lower-level Git protocols, alternate GitHub APIs, or connector writes unless this profile is amended to explicitly name that mechanism and a checker accepts the amendment.

## Approved CI Repair Scope

Future RAL-3 CI repair is allowed only for failures caused by this Epic 4 branch and only when the repair:

- Stays within Epic 4 release-prep, certificate, documentation, workflow evidence, or local validation evidence scope.
- Does not change MVP product behavior.
- Does not introduce dependencies.
- Does not weaken tests, lint, typecheck, workflows, branch protection, release gates, or review gates.
- Does not access secrets or `.env.local`.
- Can be covered by local validation before pushing the repair.

## Explicitly Forbidden Actions

This profile forbids:

- Merge.
- Final certification workflow dispatch.
- Certificate storage PR merge.
- GitHub Release creation.
- Tag creation.
- Deployment.
- Production release.
- Native iOS release.
- Native Android release.
- Secret access.
- `.env.local` inspection, printing, summarizing, or copying.
- Credential creation, rotation, storage, or exfiltration.
- Branch protection changes.
- Repository settings changes.
- Scheduled/background automation.
- Worktree orchestration.
- MCP.
- Embeddings.
- Vector DB.
- External release services.
- Remote services beyond GitHub PR lifecycle actions required by a later approved RAL-3 execution prompt.
- RAL-4, RAL-5, RAL-6, or RAL-7 behavior.

## Required Remote Action Logging

Before any later remote action, the execution prompt must confirm the remote action log path.

Reserved path:

```text
.ai/brain/release_orchestrator/activation/epic4_ral3_remote_action_log.jsonl
```

Every future remote action log entry must include:

- Action ID.
- Timestamp.
- Actor.
- Release goal ID.
- Autonomy profile ID.
- Epic ID.
- Source branch.
- Target branch.
- Planned action category.
- Gate evidence.
- Preconditions checked.
- Result.
- Post-action verification.
- Rollback or stop path.

## Preconditions Before Future Remote Execution

All preconditions must pass:

- Current branch is `epic/epic-4-agent-harness`.
- Target branch is `main`.
- Worktree is clean.
- Every expected Epic 4 phase certificate passes local certificate checking.
- Local release preflight has no blockers.
- Release candidate packet has no blockers.
- RAL-3 PR lifecycle gate returns a current dry-run pass or future gate pass.
- Approval record remains current and unrevoked.
- Remote action log path is confirmed.
- No stop condition is active.

## Readiness Boundaries

This profile supports only future PR lifecycle readiness. It is not:

- Merge approval.
- Final certification approval.
- Final certificate storage approval.
- GitHub Release approval.
- Deployment approval.
- Native release approval.
- Production release approval.
- Public release readiness.

## Data And Secrets Posture

Secrets posture: `none`.

No `.env.local`, credentials, tokens, authorization headers, payment data, private user data, production data, signing data, or store credentials may be read, printed, summarized, copied, or persisted.

The only future external data surface allowed by RAL-3 is GitHub PR lifecycle metadata needed to push the branch, open/update the PR, monitor checks, and inspect PR CI failure summaries under a later approved execution prompt.
