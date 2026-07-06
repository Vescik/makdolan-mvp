# Epic 6 Agent Output Contracts

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-agent-output-contracts` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines output contracts for Developer, Creator, and developer/creator-capable agents in Epic 6. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Developer and Creator agent outputs must be structured enough for the main agent to validate, merge, reject, or escalate them. These contracts extend `subagent_output_contract.md` and `epic6_subagent_output_merge_model.md`.

Every output must include:

- Agent ID and type.
- Delegation/request ID.
- Authority level used.
- Approval ID or explicit `approval_not_required_for_this_output`.
- Sources inspected.
- Allowed and forbidden scope.
- Output status.
- Warnings and blockers.
- Stop conditions checked.
- Validation performed or requested.
- Audit packet reference.
- Main-agent merge recommendation.

## Plan Output

Required sections:

- Objective.
- Source files inspected.
- Assumptions and unknowns.
- Affected files or artifact paths.
- Proposed steps.
- Authority level required by each step.
- Required approvals.
- Required validation.
- Risks and stop conditions.
- Rollback or supersession path.
- Child agent requests, if any.
- Final recommendation.

Plan output must not imply implementation approval.

## Patch Proposal Output

Required sections:

- Target files and exact paths.
- Current behavior or artifact state.
- Proposed change summary.
- Patch rationale.
- Expected diff or patch snippet.
- Tests to add or update.
- Validation commands.
- Rollback path.
- Risk review.
- Approval required before applying.

Patch proposal output must not apply changes by itself.

## Test Proposal Output

Required sections:

- Behavior or contract under test.
- Existing coverage reviewed.
- Proposed tests or fixtures.
- Test file paths.
- Assertions to add.
- Regression risk covered.
- Commands to run.
- No-test-weakening statement.
- Approval required before writing tests, if applicable.

Test proposal output must not delete, skip, weaken, or mask failing tests.

## Docs Update Output

Required sections:

- Source evidence.
- Target docs or AI Brain artifact paths.
- Artifact class.
- Proposed wording or patch summary.
- Freshness metadata when needed.
- Source-of-truth impact.
- Validation or review method.
- Supersession path.
- Approval or review required.

Docs update output must not promote generated/advisory output into canonical status without governance acceptance.

## Risk Review Output

Required sections:

- Risk scope.
- Findings ordered by severity.
- Evidence for each finding.
- Impact.
- Mitigation.
- Owner or reviewer.
- Stop condition if applicable.
- Required correction.
- Residual warnings.
- Recommendation: pass, pass with warnings, defer, fail, or block.

## Child Agent Request Output

Required sections:

- Request ID.
- Parent agent ID.
- Requested child agent type.
- Reason and capability gap.
- Allowed scope.
- Forbidden scope.
- Requested authority level.
- Requested budget.
- Input contract.
- Output contract.
- Audit log path.
- Expiry.
- Stop conditions.
- Review requirement.

Child request output is advisory. The child is not created or invoked until the main agent approves it under recursive policy and budget controls.

## Final Agent Summary Output

Required sections:

- Agent ID and role.
- Objective.
- Work performed.
- Files inspected.
- Files proposed for change.
- Files changed, if exact authority allowed changes.
- Outputs produced.
- Validation run or requested.
- Child requests made.
- Warnings.
- Blockers.
- Stop conditions encountered.
- Audit packet path.
- Merge recommendation.
- Follow-up.

## Output Status Values

| Status | Meaning |
| --- | --- |
| `proposal-only` | Advisory output; no write or runtime authority. |
| `artifact-written` | Approved local artifact was written. |
| `patch-proposed` | Patch was proposed, not applied. |
| `validation-requested` | Agent requested validation through main agent. |
| `child-requested` | Agent requested child through bounded policy. |
| `blocked` | Output cannot be used until blocker is resolved. |
| `failed` | Output contract, validation, or authority check failed. |
| `cancelled` | Work stopped before completion. |

## Contract Failure

Output fails contract when:

- Required sections are missing.
- Sources are absent or unsupported.
- Authority level is missing or overstated.
- Approval is claimed without evidence.
- Validation is missing for implemented changes.
- Output hides warnings or blockers.
- Stop conditions are omitted.
- Secret/private/production data is present.
- The output claims release, deployment, PR, merge, GitHub Release, or activation authority without required gates.
