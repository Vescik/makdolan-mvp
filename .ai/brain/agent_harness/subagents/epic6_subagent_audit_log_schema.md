# Epic 6 Subagent Audit Log Schema

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-subagent-audit-log-schema` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines audit log content, event types, redaction rules, and required evidence for Epic 6 subagent delegation. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Every subagent selection, creation, authorization, child request, output merge, cancellation, failure, expiry, or revocation must be auditable. Audit logs are local governance records and do not authorize runtime execution by themselves.

The JSON shape is scaffolded in `audit_log.schema.json`.

## Audit Log Required Fields

| Field | Required | Meaning |
| --- | --- | --- |
| `audit_id` | Yes | Stable local audit identifier. |
| `schema_version` | Yes | Schema version. |
| `current_epic` | Yes | Epic ID. |
| `current_phase` | Yes | Phase ID. |
| `created_at` | Yes | Creation timestamp or date. |
| `created_by` | Yes | Main agent or reviewer role. |
| `authority_level` | Yes | Maximum authority used. |
| `approval_id` | Conditional | Required when authority or mode requires approval. |
| `delegation_mode` | Yes | Recommendation, schema-scaffold, dry-run, manual invocation, automatic invocation, or blocked. |
| `root_agent_id` | Yes | Main agent or root subagent. |
| `agents` | Yes | Agents selected, proposed, created, authorized, or rejected. |
| `events` | Yes | Ordered event list. |
| `source_files` | Yes | Source files inspected for the decision. |
| `allowed_scope` | Yes | Allowed files/actions. |
| `forbidden_scope` | Yes | Forbidden files/actions. |
| `budget_summary` | Yes | Initial, reserved, consumed, released, denied. |
| `stop_conditions_checked` | Yes | Stop checks performed. |
| `warnings` | Yes | Warning IDs or text. |
| `blockers` | Yes | Blocking issues. |
| `final_status` | Yes | Proposed, authorized, completed, blocked, cancelled, failed, expired, or revoked. |

## Event Types

| Event type | Meaning |
| --- | --- |
| `task_intake_recorded` | Main agent captured task, scope, and mode. |
| `risk_domain_classified` | Complexity, risk, and domain analysis completed. |
| `authority_checked` | Authority ceiling and approval needs evaluated. |
| `stop_conditions_checked` | Forbidden capability and kill-switch checks completed. |
| `registry_lookup_completed` | Existing registry profiles considered. |
| `capability_map_matched` | Capability map selected or rejected profile candidates. |
| `subagent_proposed` | Candidate profile proposed. |
| `subagent_created` | Profile or request created with required fields. |
| `budget_reserved` | Budget reserved for an agent or child request. |
| `child_subagent_requested` | Parent requested a child through the bounded request format. |
| `child_subagent_denied` | Child request denied due to policy, authority, budget, or stop condition. |
| `subagent_authorized` | Future-use state showing prechecks passed. |
| `subagent_invocation_blocked` | Runtime invocation blocked because approval or phase authority is missing. |
| `output_received` | Subagent output received. |
| `output_validated` | Output contract, evidence, warnings, blockers, and authority claims checked. |
| `merge_decision_recorded` | Main agent accepted, rejected, partially accepted, or deferred output. |
| `conflict_detected` | Outputs or sources conflict. |
| `hallucinated_authority_detected` | Unsupported authority, approval, readiness, or source-of-truth claim detected. |
| `stop_triggered` | Stop condition triggered. |
| `cancelled` | User, main agent, or reviewer cancelled work. |
| `failed` | Delegation failed. |
| `expired` | Request or profile expired. |
| `revoked` | Kill switch or governance revocation occurred. |
| `completed` | Delegation/audit closed successfully. |

## Agent Audit Fields

Each audited agent record must include:

- Agent ID.
- Name.
- Type.
- Parent agent.
- Lifecycle state.
- Child delegation allowed.
- Authority level.
- Allowed tools.
- Allowed files.
- Forbidden files.
- Network posture.
- Secrets posture.
- Input contract.
- Output contract.
- Validation requirements.
- Audit log path.
- Budget.
- Expiry.
- Stop conditions.

## Redaction And Data Hygiene

Audit logs must not contain:

- Secret values.
- `.env.local` contents.
- Tokens, passwords, refresh tokens, auth headers, payment data, or private user data.
- Raw private transcripts.
- Production data.
- Unnecessary full source dumps.
- Remote service payloads.

Audit logs may mention environment variable names only when necessary and without values.

## Final Status Values

| Status | Meaning |
| --- | --- |
| `proposed` | Candidate profile or request was proposed only. |
| `schema-scaffolded` | Schema/policy scaffolding was created; no runtime invocation. |
| `authorized` | Prechecks passed for a future approved mode. |
| `completed` | Delegation completed and output was reviewed. |
| `blocked` | Missing approval, missing field, stop condition, or forbidden capability blocked. |
| `cancelled` | Actor cancelled before completion. |
| `failed` | Validation, output, authority, or budget failure. |
| `expired` | Reuse blocked by expiry. |
| `revoked` | Kill switch or governance action revoked use. |

## Review Requirements

Audit records must be reviewed before subagent output affects:

- Source-of-truth changes.
- Memory or knowledge updates.
- Certification evidence.
- Release readiness.
- Runtime activation.
- Connector or secret access.
- PR, workflow, deployment, release, merge, or GitHub Release decisions.
