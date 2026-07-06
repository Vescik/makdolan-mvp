# Epic 6 Tool Call Audit Log Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-tool-call-audit-log-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines audit requirements for MCP, API, remote service, database, retrieval, and dangerous tool calls. |
| domain | AI Brain integrations |
| epic | `epic-6` |
| phase | `phase-07-mcp-api-gateway` |
| prompt_id | `MIP-E6-PHASE07-MCP-API-GATEWAY-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Every connector-backed tool call must leave enough evidence to reconstruct why it was allowed, what it did, what data moved, what output was produced, and how to disable or roll back the capability.

## Audit Event Fields

Every tool-call audit event must include:

- Audit ID.
- Created timestamp.
- Task ID.
- Agent ID.
- Parent agent ID when applicable.
- Connector ID.
- Tool ID.
- Operation.
- Authority level.
- Approval ID.
- Credential class.
- Token handling model.
- Network posture.
- Data sent summary.
- Data received summary.
- Data classification.
- Input paths.
- Output paths.
- Rate/budget usage.
- Stop conditions checked.
- Stop conditions triggered.
- Remote result validation status.
- Sanitization status.
- Reviewer requirement.
- Rollback/disable path.
- Outcome.

Audit logs must not include raw tokens, credentials, auth headers, private keys, payment data, private data, production data, or unnecessary raw remote payloads.

## Event Types

| Event | Meaning |
| --- | --- |
| `tool-call-requested` | Agent requested a connector-backed tool call. |
| `tool-call-approved` | Policy allowed the call. |
| `tool-call-denied` | Policy denied the call. |
| `tool-call-started` | Approved call began. |
| `tool-call-completed` | Approved call completed. |
| `tool-call-failed` | Approved call failed. |
| `tool-output-sanitized` | Output was redacted or reduced. |
| `tool-result-rejected` | Output failed validation. |
| `tool-stop-condition` | Stop condition blocked or halted the call. |
| `tool-authorization-revoked` | Approval or binding was revoked. |

## Dangerous Tool Call Audit

Dangerous tool calls must additionally record:

- Dangerous category.
- Explicit approval evidence.
- Owner or reviewer.
- Rollback rehearsal or rollback notes.
- Cost/billing impact when relevant.
- Production/release target when relevant.
- Reason lower-risk alternative was insufficient.

## Non-Authorization

Audit logs are evidence. They do not authorize a tool call by themselves.
