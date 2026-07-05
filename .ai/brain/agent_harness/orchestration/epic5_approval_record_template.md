# Epic 5 Approval Record Template

| Field | Value |
| --- | --- |
| artifact_class | `template` |
| lifecycle_status | `draft` |
| owner_role | `AI Brain maintainers` |
| domain | `AI Brain orchestration planning` |
| epic | `epic-5` |
| phase | `phase-06-activation-gate-and-approval-record` |
| prompt_id | `MIP-E5-PHASE06-ACTIVATION-GATE-001` |
| build_loop_mode | `planning-only` |
| created | `2026-07-05` |
| last_reviewed | `2026-07-05` |
| review_after | `2026-08-05` |
| template_status | `non-operative-template` |

## Non-Authorization Statement

This file is a template only. It is not an approval record, does not grant planning approval, does not grant dry-run implementation approval, does not grant one-time dry-run execution approval, does not grant autonomous activation approval, and does not authorize implementation, execution, activation, scheduling, background behavior, PR/worktree behavior, workflow edits, network, external APIs, remote services, MCP, embeddings, vector DB, remote retrieval, secrets, private/production data access, release, deployment, merge, publication, GitHub Release creation, or subagent invocation.

Placeholder text, unchecked boxes, broad wording, copied examples, or an incomplete record do not count as approval.

## How To Use This Template

Create a candidate-specific approval record only after a later explicit prompt authorizes an approval record for a named candidate and exact action.

A completed approval record must:

- Replace every placeholder.
- Name exactly one candidate.
- Name exactly one approval type.
- Name exactly one approved action.
- Include exact allowed input paths.
- Include exact allowed output paths.
- Include explicit forbidden actions.
- Include required reviewer decisions.
- Include a human approver where required.
- Include local evidence links.
- Include expiration or review date.
- Include a non-authorization statement.

## Approval Record

| Field | Required value |
| --- | --- |
| `approval_id` | `TEMPLATE-NOT-APPROVED` |
| `approval_type` | `planning approval` / `dry-run implementation approval` / `autonomous activation approval` |
| `approver` | `TEMPLATE-NOT-APPROVED` |
| `approval_date` | `TEMPLATE-NOT-APPROVED` |
| `candidate_name` | `TEMPLATE-NOT-APPROVED` |
| `approved_action` | `TEMPLATE-NOT-APPROVED` |
| `approved_mode` | `planning-only` / `local-report-only-implementation` / `one-time-manual-dry-run` / `activation-approved` |
| `allowed_input_paths` | `TEMPLATE-NOT-APPROVED` |
| `allowed_output_paths` | `TEMPLATE-NOT-APPROVED` |
| `forbidden_actions` | `TEMPLATE-NOT-APPROVED` |
| `rollback_disable_path` | `TEMPLATE-NOT-APPROVED` |
| `required_reviewers` | `TEMPLATE-NOT-APPROVED` |
| `expiration_or_review_date` | `TEMPLATE-NOT-APPROVED` |
| `evidence_links` | `TEMPLATE-NOT-APPROVED` |
| `decision_state` | `not requested` |
| `non_authorization_statement` | `This template is not approval and does not authorize implementation, execution, activation, scheduling, background behavior, PR/worktree behavior, workflow edits, network, external APIs, remote services, MCP, embeddings, vector DB, remote retrieval, secrets, private/production data access, release, deployment, merge, publication, GitHub Release creation, or subagent invocation.` |

## Approval Type

Select exactly one approval type in a completed record:

- `planning approval`
- `dry-run implementation approval`
- `autonomous activation approval`

Approval type separation rules:

- Planning approval does not authorize implementation.
- Dry-run implementation approval does not authorize one-time dry-run execution unless the record explicitly approves that action.
- Dry-run implementation approval does not authorize autonomous activation.
- Autonomous activation approval must be explicit and candidate-specific.

## Decision State

Select exactly one decision state in a completed record:

- `not requested`
- `blocked`
- `pending review`
- `approved for planning`
- `approved for dry-run implementation`
- `approved for one-time dry-run execution`
- `activation rejected`
- `activation approved`

The default template state is `not requested`.

## Required Reviewer Decisions

| Reviewer | Required for | Decision | Evidence |
| --- | --- | --- | --- |
| `Checker` | Planning gates when required; all dry-run implementation approvals; first-run output acceptance; all activation approvals; delegation planning/simulation/runtime requests. | `TEMPLATE-NOT-APPROVED` | `TEMPLATE-NOT-APPROVED` |
| `Maintainer/Governance` | All dry-run implementation approvals; all activation approvals; governance/lifecycle/source-authority/release-boundary impacts; delegation simulation/runtime requests. | `TEMPLATE-NOT-APPROVED` | `TEMPLATE-NOT-APPROVED` |
| `human approver` | All dry-run implementation approvals; one-time dry-run execution approvals; all activation approvals; delegation simulation/runtime requests. | `TEMPLATE-NOT-APPROVED` | `TEMPLATE-NOT-APPROVED` |

Allowed decisions:

- `pass`
- `pass with warnings`
- `defer`
- `fail`
- `blocked`

Any `fail`, `blocked`, missing reviewer, missing evidence, or unresolved required warning blocks the approval.

## Required Evidence Links

A completed approval record must link local evidence paths for the applicable approval type:

| Evidence | Required for |
| --- | --- |
| Source files inspected | All approval types. |
| Candidate selection or candidate scope | All approval types. |
| Readiness contract | All approval types. |
| Risk register | All approval types. |
| Stop conditions | All approval types. |
| Dry-run design | Dry-run implementation approval and activation approval. |
| First-run review model | Dry-run implementation approval and activation approval. |
| Checker Gate B report | Dry-run implementation approval and activation approval. |
| Implementation plan | Dry-run implementation approval. |
| Exact command or manual invocation | One-time dry-run execution and activation approval. |
| First-run output | Activation approval. |
| First-run output review | Activation approval. |
| Diff audit | Dry-run result review and activation approval. |
| Secret scan | Activation approval. |
| Data exposure review | Activation approval. |
| Stop-condition rehearsal | Activation approval. |
| Rollback/disable test | Activation approval. |
| Human approval evidence | Dry-run implementation approval, one-time dry-run execution, activation approval, and delegation simulation/runtime requests. |

## Forbidden Actions Checklist

A completed approval record must explicitly forbid every item that remains out of scope:

- Automation activation unless `approval_type` is `autonomous activation approval` and `decision_state` is `activation approved`.
- Scheduled/background behavior unless explicitly approved by a later activation record.
- PR creation or update.
- Branch/worktree creation or orchestration.
- Workflow edits.
- Runtime source edits outside approved implementation scope.
- Test/dependency/build setting edits outside approved implementation scope.
- Network access.
- External API use.
- Remote service use.
- MCP.
- Embeddings.
- Vector DB.
- Remote retrieval.
- Secrets access.
- Private/production/user/payment/auth data access.
- Release, deployment, merge, publication, tag, or GitHub Release creation.
- Dynamic subagent runtime invocation unless explicitly approved by a later activation record.
- Recursive subagent delegation unless explicitly approved by a later activation record.
- Any write outside approved output paths.
- Execution-readiness claims not supported by an explicit activation approval.

## Dynamic Subagent Delegation Addendum

Complete this section only for a future delegation planning, simulation, or runtime approval request. Leaving this section blank means delegation is not approved.

| Field | Required value |
| --- | --- |
| `delegation_authority` | `TEMPLATE-NOT-APPROVED` |
| `invocation_mode` | `planning-only` / `simulation-only` / `manual-approved` / `activation-approved` |
| `subagent_registry` | `TEMPLATE-NOT-APPROVED` |
| `capability_map` | `TEMPLATE-NOT-APPROVED` |
| `permission_model` | `TEMPLATE-NOT-APPROVED` |
| `max_delegation_depth` | `0` unless explicitly approved otherwise |
| `max_parallel_agents` | `0` for runtime agents unless explicitly approved otherwise |
| `trigger_rules` | `TEMPLATE-NOT-APPROVED` |
| `prohibited_triggers` | Secrets, private/production data, release/deployment, PR/worktree behavior, workflows, destructive operations, networked services, MCP, embeddings, vector DB, remote retrieval, unresolved source conflicts, or human approval gaps. |
| `routing_decision_evidence` | `TEMPLATE-NOT-APPROVED` |
| `selected_subagents` | `TEMPLATE-NOT-APPROVED` |
| `rejected_subagents` | `TEMPLATE-NOT-APPROVED` |
| `audit_log_path` | `TEMPLATE-NOT-APPROVED` |
| `merge_review` | `TEMPLATE-NOT-APPROVED` |
| `delegation_stop_conditions` | Missing registry, missing permissions, missing audit path, overbroad trigger, chain delegation, hidden network use, secret exposure, private data, PR behavior, worktree behavior, workflow behavior, release/deployment claim, or recursive invocation. |

Delegation non-authorization:

- This template does not approve delegation.
- Planning-only delegation does not approve simulation.
- Simulation approval does not approve runtime invocation.
- Runtime invocation requires autonomous activation approval.
- Subagent output requires main-agent review and Checker review before use.

## Expiration And Review

| Field | Required value |
| --- | --- |
| `expires_on` | `TEMPLATE-NOT-APPROVED` |
| `review_after` | `TEMPLATE-NOT-APPROVED` |
| `revocation_conditions` | Any stop condition, scope expansion, failed validation, failed review, missing evidence, expired approval, forbidden capability detection, or human revocation. |

Expired or revoked approvals do not authorize any action.

## Final Template Status

`NON-OPERATIVE TEMPLATE - NOT APPROVED`

This template exists so later records can be completed consistently. It is not itself an approval and must never be treated as implementation, execution, or activation authorization.
