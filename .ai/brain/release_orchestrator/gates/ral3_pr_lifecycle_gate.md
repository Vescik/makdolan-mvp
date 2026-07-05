# RAL-3 PR Lifecycle Gate

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral3-pr-lifecycle-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the gate before future RAL-3 branch publication and PR lifecycle actions. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-04-IMPLEMENT` |

## Purpose

This gate decides whether a future approved RAL-3 run may execute PR lifecycle actions. Phase 04 uses this gate for dry-run planning only.

## Required Inputs

- Approved release goal contract.
- Approved RAL-3 approval profile.
- Current release candidate packet.
- Current local release candidate preflight report.
- Current expected phase and certificate evidence.
- Current branch and target branch metadata.
- Local validation evidence.
- PR body draft or packet-derived PR summary.
- Remote action log plan.

## Pass Criteria

The gate may pass only when:

- The approval profile explicitly grants RAL-3 and the specific action.
- The source branch is `epic/*`.
- The target branch is `main` unless policy changes.
- The release candidate packet has no blockers.
- The packet preserves readiness boundaries.
- `remote_actions_allowed` in the packet is empty because the packet itself is local evidence.
- All expected phases have PASS certificate evidence or a blocker stops the run.
- Required local validation passed.
- The worktree is clean before remote execution.
- The planned PR body includes release notes, rollback, risk, validation, certificate, and readiness-boundary evidence.
- Merge, final certification, final certificate storage, GitHub Release, deployment, native release, production actions, secret access, and branch protection changes remain forbidden.

## Fail Criteria

The gate fails when any pass criterion is not met or when:

- Evidence is stale, missing, contradictory, or generated from the wrong branch.
- The approval profile is absent, expired, or ambiguous.
- A requested action exceeds RAL-3.
- The plan would execute `git push`, `gh pr`, workflow dispatch, merge, release, deploy, or secret access during dry-run mode.
- Local validation or certificate evidence has blockers.
- The plan hides warnings or overclaims readiness.

## Dry-Run Classification

During Phase 04, missing future execution prerequisites such as the real approval profile are recorded as `required_before_execution`, not as dry-run blockers, as long as the plan clearly marks all remote actions as `planned` and `executed: false`.

## Release Artifact Lifecycle Classification

Use `.ai/brain/release_orchestrator/policies/release_artifact_lifecycle_policy.md` for future release artifact status.

During `ral3_pr_lifecycle`, the absence of final certification artifacts, `certification_run_id`, `final-release-certificate.json`, `codex/<epic>-final-certificate` branches, certificate-only PRs, and epic-on-`origin/main` evidence is not a RAL-3 blocker by itself. These are expected future or post-merge artifacts and must remain visible as warnings/classifications for later gates.

## Gate Output

Gate output must include:

- Verdict: `dry_run_pass`, `dry_run_blocked`, `future_gate_required`, or `not_assessed`.
- Preconditions with status.
- Planned remote actions with `executed: false`.
- Forbidden actions.
- Approval requirements.
- Stop conditions.
- Warnings.
- Blockers.
