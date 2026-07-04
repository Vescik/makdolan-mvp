# RAL-3 Autonomous PR Lifecycle Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral3-autonomous-pr-lifecycle-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the future Release Autonomy Level 3 PR lifecycle boundary. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-04-IMPLEMENT` |

## Purpose

RAL-3 is the future autonomous PR lifecycle level for a certified epic branch. It may publish an already certified branch, open or update the epic PR, monitor PR CI, and repair scoped CI failures only after a human-approved release goal contract and RAL-3 approval profile explicitly allow those actions.

This Phase 04 policy is dry-run only. It defines the future boundary but does not activate remote actions.

## Allowed Actions

When a later approval profile explicitly grants RAL-3 and the RAL-3 PR lifecycle gate passes, the future agent may:

- Push the certified epic branch to the approved remote.
- Open the epic PR against the approved target branch.
- Update an existing epic PR body with current local evidence.
- Attach or refresh release candidate packet evidence in the PR body.
- Monitor required PR checks.
- Inspect CI failure summaries and logs that are already available to the approved PR lifecycle.
- Apply scoped CI repair commits when the failure is inside the approved release goal and file scope.
- Push repair commits to the same certified epic branch after local validation and updated evidence.
- Record planned and executed remote action log entries.

## Forbidden Actions

RAL-3 must not:

- Merge a PR.
- Dispatch final certification.
- Store or merge a final release certificate.
- Create a tag.
- Create a GitHub Release.
- Deploy web.
- Perform native iOS or Android release.
- Perform production actions.
- Read or use secrets.
- Change branch protection.
- Change repository settings.
- Bypass required checks, remote Codex review, or human review.
- Force-push unless an approved emergency recovery profile explicitly supersedes this policy.
- Disable tests, weaken gates, hide failures, or remove required evidence.

## Required Preconditions

All preconditions must be satisfied before future execution:

| Preconditions | Requirement |
| --- | --- |
| Release goal | Approved release goal contract exists and names the epic, branch, target branch, and target version. |
| Approval profile | Human-approved RAL-3 profile exists, is unexpired, and explicitly allows the requested action. |
| Release candidate packet | Current packet exists and has no blockers. |
| Local validation | Required local validation for the change and release candidate packet passed. |
| Phase certificates | Every expected phase maps to a PASS certificate or an explicit blocker; blockers stop execution. |
| Branch | Source branch is `epic/*` and matches the active epic workspace. |
| Target | Target branch is `main` unless repository policy changes. |
| Worktree | Worktree is clean before publication actions. |
| PR gate | RAL-3 PR lifecycle gate passes. |
| Stop state | No emergency stop, stale evidence, secret exposure, or contradiction is active. |

## Required Approval Profile

The approval profile must include:

- Profile ID.
- Human owner.
- Required reviewer or checker.
- Release goal ID.
- Autonomy level `RAL-3`.
- Exact allowed remote actions.
- Exact forbidden actions.
- Branch and target branch scope.
- File/write scope for CI repair commits.
- Remote surfaces allowed.
- Secrets posture, preferably `none`.
- Expiration.
- Emergency stop owner and stop path.
- Rollback or disable path.
- Remote action logging location.

Default deny applies. Any action not explicitly allowed is forbidden.

## Required Release Candidate Packet

RAL-3 requires a current packet from:

```bash
npm run release:candidate -- --epic <epic-id> --json
```

The packet must include:

- `ral` set to `RAL-1`, because the packet is local evidence only.
- `remote_actions_allowed` as an empty array.
- `blockers` as an empty array.
- Phase certificate matrix for all expected phases.
- Readiness boundaries that do not claim merge, final certification, GitHub Release, deployment, native, production, or public readiness.
- Approval requirements.
- Workflow authority notes.

The packet supports RAL-3 planning but does not authorize RAL-3 execution by itself.

## Required Local Validation

Before future RAL-3 execution, run the applicable local checks:

- `npm run release:preflight -- --epic <epic-id> --json`
- `npm run release:candidate -- --epic <epic-id> --json`
- `npm run epic:preflight -- --epic-id <epic-id> --phase <phase>`, with remote/env flags only when appropriate to the action.
- `npm run brain:health`
- Any validation profile required by `.ai/brain/governance/validation-profiles.md` for modified files.

Validation failures are stop conditions.

## PR Branch Rules

- Source branch must be `epic/<epic-id>-<short-slug>` unless policy changes.
- Target branch must be `main`.
- The branch must not be detached.
- The branch must not contain unrelated changes.
- Local phase certificate evidence must match the branch and certified SHA policy.
- Repair commits must remain on the same epic branch and inside the approved scope.

## PR Body Requirements

The future PR body must include:

- Epic ID.
- Source branch and target branch.
- Target version.
- Release candidate packet summary.
- Expected phase list and certificate status.
- Local validation summary.
- Release notes summary.
- Rollback summary.
- Risk summary.
- Readiness boundary statement.
- Explicit statement that merge, final certification, GitHub Release, deployment, native release, and production release remain gated.
- Links or paths to local evidence that will be committed or otherwise included under approved policy.

## CI Monitoring Rules

RAL-3 may monitor:

- `Verify mobile and web / verify`.
- `epic_pr_ci`.
- `epic_pr_codex_review`.
- `epic_pr_codex_gate`.
- Other required PR checks listed in repository policy.

Monitoring must not approve merge. Monitoring may only classify failures, identify whether they are in scope, and prepare a repair plan or stop report.

## CI Repair Boundaries

CI repair is allowed only when all are true:

- The failure is caused by the current epic branch.
- The affected files are inside the approved release goal and approval profile write scope.
- The repair does not change product scope beyond the approved epic.
- The repair does not weaken validation or release gates.
- Local validation can reproduce or reasonably cover the repair.
- The repair can be reviewed through normal PR gates.

CI repair must stop when a failure requires secrets, branch protection, repository settings, deployment, native release, final certification, GitHub Release, production access, or out-of-scope product/runtime changes.

## Stop Conditions

Stop before any future remote action when:

- Release candidate packet has blockers.
- Approval profile is missing, expired, ambiguous, or does not explicitly allow the action.
- Worktree is dirty before publication.
- Branch or target branch does not match the approval profile.
- Required local validation failed or was skipped without approval.
- Phase certificate evidence is missing, stale, invalid, or contradictory.
- Required PR check fails outside approved repair scope.
- The same CI failure repeats after two scoped repair attempts.
- Secret exposure is suspected.
- A remote action would exceed RAL-3.
- A maintainer, reviewer, or emergency stop policy blocks the action.

## Remote Action Logging Requirements

Every future RAL-3 remote action must prepare and then record:

- Action ID.
- Timestamp.
- Actor.
- Release goal ID.
- Approval profile ID.
- Epic ID.
- Source branch.
- Target branch.
- Planned command category.
- Gate evidence.
- Preconditions checked.
- Result.
- Post-action verification.
- Rollback or stop path.

Phase 04 only plans these log entries. It does not execute or persist remote action logs for completed remote work.
