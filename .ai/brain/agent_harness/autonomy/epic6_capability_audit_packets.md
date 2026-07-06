# Epic 6 Capability Audit Packets

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-capability-audit-packets` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines audit packet templates for governed capability-lane use. Templates are not approvals. |
| domain | AI Brain capability governance |
| epic | `epic-6` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Shared Packet Fields

```text
Capability Audit Packet

packet_id:
task_id:
delegation_decision_record:
capability_lane:
approval_id:
authority_level_used:
agent_id:
connector_tool_database_or_workflow_id:
purpose:
inputs_used:
outputs_written:
read_scope:
write_scope:
data_classification:
redaction_notes:
stop_conditions_checked:
stop_conditions_triggered:
result:
rollback_disable_path:
reviewer_requirement:
```

## Connector Audit Packet

Use for MCP, external API, remote service, and retrieval connector activity. Record request purpose, connector/tool identity, data sent/received summary, redaction notes, and output path. Do not persist raw remote payloads unless the approval permits it.

## Database Access Audit Packet

Use for database reads/writes. Record database identity, environment classification, query purpose, read/write mode, row/table scope summary, output path, and rollback. Do not store raw private or production rows unless explicitly approved.

## Secret Broker Access Record

Use for secret broker requests. Record broker request ID, named purpose, recipient agent, redacted outcome, revocation path, and reviewer. Do not record the secret value, secret fragments, authorization headers, credentials, tokens, or `.env.local` contents.

## Release Autonomy Profile Packet

Use for PR, deployment, release-candidate, GitHub Release, native release, and production release actions. Record certificate paths, target SHA, branch, version, release owner, required checks, rollback path, and final release approval.

## Non-Authorization

Audit packets are evidence artifacts. They do not authorize capability use, subagent invocation, local writes, PRs, deployment, release, publication, merge, GitHub Release creation, or secret access by themselves.
