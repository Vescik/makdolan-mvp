# Epic 6 Subagent Need Assessment Output Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-subagent-need-assessment-output-contract` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines required output fields for the Discover to Plan Subagent Need Assessment. |
| domain | AI Brain autonomy and subagent routing |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-SUBAGENT-NEED-ASSESSMENT-001` |
| build_loop_mode | `delegation-heuristics-and-assessment-model` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This contract defines the auditable output shape for the Subagent Need Assessment that must run before every Plan is finalized.

The contract structures assessment output only. It does not authorize runtime invocation, local writes, validation execution, child agent creation, network, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets, private/production data, PR behavior, workflow modification, deployment, release, merge, publication, or GitHub Release creation.

## Required Fields

| Field | Required | Meaning |
| --- | --- | --- |
| `assessment_id` | Yes | Stable local ID or task-local identifier. |
| `classification_id` | Yes | Upstream Discovery Classification ID. |
| `task_summary` | Yes | One-sentence task summary. |
| `assessment_timing` | Yes | `discover`, `pre-plan`, `pre-implementation`, or `pre-loop`. |
| `status` | Yes | One status from the assessment matrix. |
| `status_reason` | Yes | Short rationale for the selected status. |
| `recommendation_triggers` | Yes | Recommendation triggers found, or empty list. |
| `required_triggers` | Yes | Required-subagent triggers found, or empty list. |
| `no_subagent_conditions` | Yes | No-subagent conditions that apply, or empty list. |
| `candidate_subagents` | Yes | Candidate registered or task-specific subagent types considered. |
| `required_subagents` | Yes | Required subagent types or equivalent independent reviews. |
| `rejected_subagents` | Yes | Rejected candidates with reasons. |
| `blocked_subagents` | Yes | Subagents blocked by authority, registry, risk, budget, review, or stop condition. |
| `trigger_to_agent_mapping` | Yes | Trigger-to-agent mapping entries used for the assessment. |
| `child_subagent_consideration` | Yes | Child consideration decision, reason, allowed status, and blockers. |
| `confidence_score` | Yes | Score from `0.00` to `1.00`. |
| `confidence_band` | Yes | `low`, `medium`, or `high`. |
| `max_recommended_subagents` | Yes | Complexity-based maximum recommendation count. |
| `recommended_autonomy_level` | Yes | Highest recommended authority level for the plan path. |
| `authority_required` | Yes | Authority levels required if recommendation were pursued. |
| `authority_blockers` | Yes | Missing, fake, broad, ambiguous, expired, or conflicting authority blockers. |
| `registry_capability_gaps` | Yes | Missing registry/capability-map support, if any. |
| `risk_blockers` | Yes | Risk blockers, if any. |
| `stop_conditions_checked` | Yes | Stop conditions checked. |
| `final_decision` | Yes | One of `proceed-directly`, `recommend-delegation`, `require-delegation-or-review`, `propose-task-specific-profile`, `block-delegation`, or `block-task-progression`. |
| `audit_reference` | Yes | Plan, audit packet, memory entry, or task-local reference. |

## Allowed Values

Assessment statuses:

- `not-needed`
- `optional`
- `recommended`
- `required`
- `blocked-by-authority`
- `blocked-by-missing-registry-capability`
- `blocked-by-risk`

Assessment timing:

- `discover`
- `pre-plan`
- `pre-implementation`
- `pre-loop`

Confidence bands:

- `low`
- `medium`
- `high`

Final decisions:

- `proceed-directly`
- `recommend-delegation`
- `require-delegation-or-review`
- `propose-task-specific-profile`
- `block-delegation`
- `block-task-progression`

## Candidate Subagent Entry

Each `candidate_subagents` entry must include:

- `agent_type`
- `registry_status`: `registered`, `task-specific-proposed`, `missing`, or `future-gated`
- `reason`
- `authority_needed`
- `approval_needed`
- `selected`: boolean
- `blocked`: boolean
- `blockers`

## Child Subagent Consideration Entry

`child_subagent_consideration` must include:

- `considered`: boolean
- `allowed_by_assessment`: boolean
- `reason`
- `max_depth_available`
- `max_child_count_available`
- `authority_inheritance_clear`
- `blocked_by`
- `required_review`

## Minimal Output Example

```text
assessment_id: task-local-sna-001
classification_id: task-local-d2p-001
task_summary: Add AI Brain governance policy artifact.
assessment_timing: pre-plan
status: recommended
status_reason: Governance-sensitive AI Brain update benefits from independent risk and knowledge review.
recommendation_triggers: [AI brain/governance update, validation required, need for independent review]
required_triggers: []
no_subagent_conditions: []
candidate_subagents:
  - agent_type: risk-governance-agent
    registry_status: registered
    reason: Review authority, stop conditions, and warning treatment.
    authority_needed: L1
    approval_needed: false
    selected: true
    blocked: false
    blockers: []
  - agent_type: knowledge-update-agent
    registry_status: registered
    reason: Review durable memory impact.
    authority_needed: L1
    approval_needed: false
    selected: true
    blocked: false
    blockers: []
required_subagents: []
rejected_subagents: []
blocked_subagents: []
trigger_to_agent_mapping: [AI brain/governance update -> risk-governance-agent, knowledge update -> knowledge-update-agent]
child_subagent_consideration:
  considered: false
  allowed_by_assessment: false
  reason: Task does not require separable child work.
  max_depth_available: 2
  max_child_count_available: 4
  authority_inheritance_clear: true
  blocked_by: []
  required_review: main-agent
confidence_score: 0.88
confidence_band: high
max_recommended_subagents: 1-2
recommended_autonomy_level: L2-local-artifact-write
authority_required: [L1, L2]
authority_blockers: []
registry_capability_gaps: []
risk_blockers: []
stop_conditions_checked: [authority, registry, recursive-policy, secrets, private-data, network, PR, release]
final_decision: recommend-delegation
audit_reference: plan-local
```

## Failure Cases

The assessment fails when:

- `status` is missing.
- `not-needed` lacks rationale.
- Recommendation or required triggers are omitted despite classification evidence.
- High or critical risk omits Governance review or an equivalent blocker.
- Candidate agents are listed without authority, registry, and stop-condition checks.
- Child subagents are allowed without recursive policy checks.
- Missing registry/capability support is hidden.
- Required authority escalation is hidden.
- Invocation is implied without approval.
- Secrets, private/production data, release, deployment, PR, workflow, remote, MCP, API, embeddings, vector DB, or remote retrieval risk is omitted.

## Non-Authorization

This output contract makes the assessment auditable. It does not authorize invoking subagents, creating child subagents, writing local source or artifacts, running validation, using remote tools, using secrets, creating PRs, deploying, releasing, merging, publishing, or creating GitHub Releases.
