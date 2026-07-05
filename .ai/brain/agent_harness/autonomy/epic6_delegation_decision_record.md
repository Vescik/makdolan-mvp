# Epic 6 Delegation Decision Record

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-delegation-decision-record` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the mandatory Delegation Decision Record for Plan-stage integration. This artifact does not activate runtime delegation or authorize invocation by itself. |
| domain | AI Brain autonomy and planning audit |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-DELEGATION-DECISION-RECORD-001` |
| build_loop_mode | `planning-contract-and-audit-model` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The Delegation Decision Record captures the required delegation decision after Discovery and before Plan finalization.

Every Plan must include a delegation decision section, even when the decision is `no subagents needed`. The decision must be explicit, justified, authority-aware, and auditable.

This record is a planning and audit contract only. It does not invoke subagents, activate uncontrolled runtime behavior, access secrets, access private/production data, deploy, release, publish, merge, create GitHub Releases, create automatic PR behavior, use MCP, call external APIs, use remote services, use embeddings, use vector DB, or use remote retrieval.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_to_plan_subagent_reasoning_policy.md` | inspected | Requires explicit subagent assessment before Plan finalization. |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_intake_classification_model.md` | inspected | Defines Discovery Classification inputs and decision context. |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_classification_output_contract.md` | inspected | Defines required classification fields. |
| `.ai/brain/agent_harness/autonomy/epic6_subagent_need_assessment_matrix.md` | inspected | Defines assessment statuses and status behavior. |
| `.ai/brain/agent_harness/autonomy/epic6_subagent_need_assessment_output_contract.md` | inspected | Defines assessment output fields consumed by this record. |
| `.ai/brain/agent_harness/autonomy/epic6_subagent_trigger_to_agent_map.md` | inspected | Defines trigger-to-agent mapping and future-gated agents. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | inspected | Defines `L0` through `L12`, deny rules, approvals, and audit requirements. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_audit_log_schema.md` | inspected | Defines audit log fields, event types, redaction, and review requirements. |
| `.ai/brain/agent_harness/subagents/epic6_agent_output_contracts.md` | inspected | Defines agent output, plan output, child request, and failure requirements. |

## Required Record Fields

| Field | Required | Description |
| --- | --- | --- |
| `task_id` | Yes | Stable local task, prompt, phase, or plan identifier. |
| `task_summary` | Yes | One-sentence summary of the work being planned. |
| `discovery_classification` | Yes | Classification ID or compact embedded classification summary. |
| `subagent_need_status` | Yes | One assessment status from the Subagent Need Assessment Matrix. |
| `candidate_subagents` | Yes | Candidate subagents considered, including registered, alias, future-gated, and task-specific candidates. |
| `selected_subagents` | Yes | Selected subagents, if any. Empty when no subagents are selected or invocation is blocked. |
| `rejected_subagents` | Yes | Rejected candidate subagents and reasons. |
| `reason_for_selection_rejection` | Yes | Concise explanation of why candidates were selected, rejected, or blocked. |
| `authority_level_required` | Yes | Authority needed for the selected or recommended invocation mode. |
| `current_authority_level` | Yes | Current authority level available to the main agent for this Plan. |
| `invocation_mode` | Yes | One invocation mode from this record. |
| `child_subagent_allowance` | Yes | Whether child subagents are disallowed, allowed for recommendation only, or blocked. |
| `delegation_depth_allowed` | Yes | Maximum depth allowed for the task under current authority, normally `0` unless recursive delegation is explicitly approved. |
| `expected_outputs` | Yes | Expected outputs from selected/recommended subagents or from direct main-agent handling. |
| `risk_notes` | Yes | Risk, uncertainty, security, release, authority, or governance notes. |
| `stop_conditions` | Yes | Stop conditions checked and any stop conditions triggered. |
| `audit_log_path` | Yes | Local audit path or planned audit path. Use `plan-local` when no durable audit file is written. |
| `decision_timestamp` | Conditional | Timestamp or date when available. Date is acceptable for plan-only records. |
| `reviewer_requirement` | Yes | Required reviewer path: none, main-agent, Checker, Maintainer/Governance, security, release, human, or blocked. |

## Invocation Modes

| Mode | Meaning | Minimum posture |
| --- | --- | --- |
| `none` | No delegation is needed. | Must include explicit no-subagents rationale. |
| `recommendation-only` | Delegation is recommended, but no subagent will be invoked. | `L1` plan/recommend; no runtime authority implied. |
| `plan-only` | Delegation steps are described as a plan or proposal. | `L1` or approved `L2` if written as an artifact. |
| `dry-run-routing` | Routing is simulated without invoking subagents or using remote tools. | Explicit dry-run design/approval when required. |
| `manual-invocation` | A human or authorized main agent may invoke selected subagents under explicit approval. | Named approval and matching authority required before invocation. |
| `automatic-invocation-under-authority` | Automatic invocation is allowed only under an approved authority model, budget, audit, and stop conditions. | Future/high-authority mode; never inferred from this record. |
| `blocked` | Delegation cannot proceed because authority, approval, registry/capability, risk, budget, or review gate is missing. | Must identify blocker and required authority/review. |

## Status To Plan Behavior

| Assessment status | Required Plan behavior |
| --- | --- |
| `not-needed` | Plan may proceed as a simple direct plan, but the delegation section must state `no subagents needed` and justify it. |
| `optional` | Plan may proceed directly and include an optional delegation note explaining why direct handling is still acceptable. |
| `recommended` | Plan must include a delegation plan or recommendation, selected/rejected candidates, authority needed, and whether invocation is allowed or blocked. |
| `required` | Plan must not proceed as a simple implementation plan unless the required subagent/review path exists or the plan is only for obtaining that review. |
| `blocked-by-authority` | Plan must explain the missing authority/approval and may only proceed with safe planning, remediation, or approval-request steps. |
| `blocked-by-missing-registry-capability` | Plan must explain the missing registry/capability and may propose an inactive task-specific profile; no invocation is allowed. |
| `blocked-by-risk` | Plan must stop or narrow to risk review, governance review, security review, release review, or human approval steps. |

## Audit Requirements

Every Delegation Decision Record must:

- Reference the Discovery Classification output.
- Reference the Subagent Need Assessment output.
- Record selected, rejected, and blocked subagents.
- Record authority required and current authority.
- Record invocation mode and whether it is non-authorizing.
- Record child subagent allowance and depth.
- Record stop conditions checked.
- Record audit path or `plan-local`.
- Record reviewer requirement.
- Exclude secret values, `.env.local` contents, credentials, tokens, private user data, production data, raw private transcripts, remote payloads, and unnecessary full source dumps.
- Mention environment variable names only when needed and without values.

## Example Records

### Example: No Subagents Needed

```text
task_id: task-local-001
task_summary: Answer a low-risk source-backed question.
discovery_classification: classification_id=task-local-d2p-001; complexity=trivial; risk=low
subagent_need_status: not-needed
candidate_subagents: []
selected_subagents: []
rejected_subagents: []
reason_for_selection_rejection: No implementation, validation, policy, security, release, or cross-domain impact.
authority_level_required: L1-plan-recommend
current_authority_level: L1-plan-recommend
invocation_mode: none
child_subagent_allowance: disallowed
delegation_depth_allowed: 0
expected_outputs: Direct answer with source-backed rationale.
risk_notes: Low risk; no sensitive data or authority escalation.
stop_conditions: [authority, secrets, private-data, network, PR, release]
audit_log_path: plan-local
decision_timestamp: 2026-07-06
reviewer_requirement: none
```

### Example: Recommended But Blocked By Authority

```text
task_id: task-local-002
task_summary: Plan a release-sensitive multi-repo workflow.
discovery_classification: classification_id=task-local-d2p-002; complexity=high-risk-complex; risk=critical
subagent_need_status: blocked-by-authority
candidate_subagents: [release-readiness-agent, risk-governance-agent, enterprise-workflow-agent]
selected_subagents: []
rejected_subagents:
  - enterprise-workflow-agent: future-gated and missing current registry authority.
reason_for_selection_rejection: Release and multi-repo planning need specialist review, but current authority does not include L9-L12 approval.
authority_level_required: L9-multi-repo-write-coordination; L11-L12 release authority if execution is later requested
current_authority_level: L2-local-artifact-write
invocation_mode: blocked
child_subagent_allowance: blocked
delegation_depth_allowed: 0
expected_outputs: Authority blocker summary and approval requirements only.
risk_notes: Multi-repo and release-sensitive work must not proceed as implementation or execution.
stop_conditions: [authority, approval, registry, multi-repo, release, PR, workflow, secrets]
audit_log_path: plan-local
decision_timestamp: 2026-07-06
reviewer_requirement: Maintainer/Governance plus human approval
```

## Non-Authorization

This record captures the delegation decision for planning. It does not authorize subagent invocation, child subagent creation, local writes, validation execution, network, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets access, private/production data access, multi-repo writes, PR behavior, workflow modification, deployment, release, merge, publication, or GitHub Release creation.
