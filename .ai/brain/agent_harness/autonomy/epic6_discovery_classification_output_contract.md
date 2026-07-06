# Epic 6 Discovery Classification Output Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-discovery-classification-output-contract` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the required output shape for Discovery Intake Classification before every Discover to Plan transition. |
| domain | AI Brain autonomy and discovery workflow |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-DISCOVERY-INTAKE-CLASSIFICATION-001` |
| build_loop_mode | `brain-policy-and-classification-model` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This contract makes Discovery Intake Classification auditable, compact, and consistent. The main agent may include it in a plan, audit packet, or internal planning note, but the fields must be decided before Plan finalization.

## Required Fields

| Field | Required | Meaning |
| --- | --- | --- |
| `classification_id` | Yes | Stable local ID or task-local identifier. |
| `task_summary` | Yes | One-sentence task summary. |
| `task_types` | Yes | One or more task types from the classification model. |
| `complexity` | Yes | `trivial`, `simple`, `moderate`, `complex`, or `high-risk-complex`. |
| `risk_level` | Yes | `low`, `medium`, `high`, or `critical`. |
| `affected_domains` | Yes | Domains impacted by the task. |
| `required_expertise` | Yes | Expertise needed to plan safely. |
| `file_scope` | Yes | `none`, `single-file`, `few-files`, `multi-file`, `cross-module`, or `unknown`. |
| `repo_scope` | Yes | `single-repo`, `multi-repo`, or `unknown`. |
| `uncertainty_level` | Yes | `low`, `medium`, or `high`. |
| `validation_needs` | Yes | Validation category list. |
| `security_sensitivity` | Yes | `none`, `low`, `medium`, `high`, or `critical`. |
| `release_deployment_relevance` | Yes | `none`, `release-notes`, `readiness`, `deployment`, or `production-native-release`. |
| `cross_functional_impact` | Yes | `none`, `low`, `medium`, or `high`. |
| `independent_review_need` | Yes | `none`, `recommended`, or `required`. |
| `recommended_autonomy_level` | Yes | Highest recommended authority level for the plan path. |
| `candidate_subagent_types` | Yes | Candidate registry types or empty list. |
| `subagent_decision` | Yes | One required D2P decision output. |
| `child_subagents_considered` | Yes | Whether child subagents may be considered. |
| `authority_escalation_needed` | Yes | Whether higher authority would be required. |
| `authority_blockers` | Yes | Missing approval/authority/registry/budget blockers, if any. |
| `subagent_assessment_triggered` | Yes | Must be `true`. |
| `rationale` | Yes | Short justification for classification and subagent decision. |
| `stop_conditions_checked` | Yes | Stop checks considered. |
| `audit_reference` | Yes | Plan, audit packet, or task-local reference. |

## Allowed Values

Task types:

- `question`
- `planning`
- `architecture`
- `implementation`
- `refactor`
- `test`
- `documentation`
- `debugging`
- `release`
- `deployment`
- `security`
- `multi-repo`
- `AI-brain-update`
- `workflow-process`

Subagent decisions:

- `no-subagents-needed`
- `subagents-recommended`
- `subagents-required`
- `task-specific-subagent-creation-recommended`
- `child-subagents-allowed`
- `delegation-blocked-by-authority`

Validation needs:

- `none`
- `docs-only`
- `brain-health`
- `targeted`
- `full-confidence`
- `release-sensitive`
- `security-sensitive`

## Minimal Output Example

```text
classification_id: task-local-d2p-001
task_summary: Add AI Brain governance policy artifact.
task_types: [AI-brain-update, workflow-process]
complexity: moderate
risk_level: medium
affected_domains: [AI Brain governance, subagent policy]
required_expertise: [governance, validation]
file_scope: few-files
repo_scope: single-repo
uncertainty_level: low
validation_needs: [brain-health, full-confidence]
security_sensitivity: low
release_deployment_relevance: none
cross_functional_impact: medium
independent_review_need: recommended
recommended_autonomy_level: L2-local-artifact-write
candidate_subagent_types: [risk-governance-agent, knowledge-update-agent]
subagent_decision: subagents-recommended
child_subagents_considered: false
authority_escalation_needed: false
authority_blockers: []
subagent_assessment_triggered: true
rationale: Governance-sensitive artifact benefits from independent review, but no runtime invocation is authorized.
stop_conditions_checked: [authority, secrets, private-data, network, PR, release]
audit_reference: plan-local
```

## Failure Cases

Classification output fails when:

- `subagent_assessment_triggered` is missing or false.
- `subagent_decision` is missing.
- `no-subagents-needed` is claimed without rationale.
- Candidate subagents are listed without authority and stop-condition checks.
- Invocation is implied without authority.
- Required review or authority escalation is hidden.
- Security, release, deployment, secrets, private data, or multi-repo risk is omitted.

## Non-Authorization

This contract structures classification output only. It does not activate subagents, approve child agents, approve local writes, approve validation execution, approve remote/MCP/API/secrets behavior, approve PRs, approve deployment, or approve release execution.
