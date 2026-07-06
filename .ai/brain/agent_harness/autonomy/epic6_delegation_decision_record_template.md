# Epic 6 Delegation Decision Record Template

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-delegation-decision-record-template` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Template for Plan-stage delegation decision records. The template alone is not an approval and does not authorize invocation. |
| domain | AI Brain autonomy and planning audit |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-DELEGATION-DECISION-RECORD-001` |
| build_loop_mode | `planning-contract-and-audit-model` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Template

```text
Delegation Decision Record

task_id:
task_summary:
decision_timestamp:

discovery_classification:
  classification_id:
  task_types:
  complexity:
  risk_level:
  uncertainty_level:
  validation_needs:
  security_sensitivity:
  release_deployment_relevance:
  independent_review_need:

subagent_need:
  assessment_id:
  subagent_need_status:
  status_reason:
  confidence_score:
  confidence_band:

candidate_subagents:
  - agent_type:
    registry_status:
    reason:
    authority_needed:
    approval_needed:
    selected:
    blocked:
    blockers:

selected_subagents:
  - agent_type:
    invocation_mode:
    expected_output:
    authority_level_required:
    reviewer_requirement:

rejected_subagents:
  - agent_type:
    reason:

reason_for_selection_rejection:

authority:
  authority_level_required:
  current_authority_level:
  authority_blockers:
  approval_state:

invocation:
  invocation_mode:
  invocation_authorized: false
  non_authorization_statement:

child_subagents:
  child_subagent_allowance:
  delegation_depth_allowed:
  max_child_count_allowed:
  child_reason:
  child_blockers:

expected_outputs:
  - output:
    owner:
    output_contract:

risk_notes:
  - note:

capability_lanes:
  - lane:
    need_status:
    approval_status:
    authority_level_required:
    read_write_scope:
    data_classification:
    approval_record_path:
    audit_packet_path:
    stop_conditions:

stop_conditions:
  checked:
  triggered:

audit:
  audit_log_path:
  audit_events:
  redaction_notes:

review:
  reviewer_requirement:
  required_before_plan_completion:
  required_before_implementation:

final_plan_effect:
```

## Completion Rules

- Use `[]` for empty lists.
- Use `none` only when the field has no applicable value.
- Use `plan-local` for `audit_log_path` only when no durable audit file is written.
- Set `invocation_authorized` to `false` unless a separate valid approval record authorizes the exact invocation mode.
- Do not copy raw transcripts, secret values, private data, production data, credentials, auth headers, or remote payloads into this template.
- If `subagent_need_status` is `not-needed`, `reason_for_selection_rejection` must justify why no subagents are needed.
- If a task may need MCP, external APIs, databases, retrieval, embeddings, vector DB, secrets, multi-repo work, PR behavior, deployment, or release behavior, `capability_lanes` must include the matching lane and approval status.
- If no high-risk capability is needed, use one `capability_lanes` entry with `lane: none`, `need_status: not-needed`, and `approval_status: not-required`.
- If `subagent_need_status` is `required`, `blocked-by-authority`, `blocked-by-missing-registry-capability`, or `blocked-by-risk`, `final_plan_effect` must state what is blocked and the safe next step.

## Non-Authorization

This template creates a decision record. It is not an approval record, does not activate agents, and does not authorize local writes, validation execution, network, MCP, external APIs, remote services, databases, embeddings, vector DB, remote retrieval, secrets, private/production data, PR behavior, workflow changes, deployment, release, merge, publication, or GitHub Release creation.
