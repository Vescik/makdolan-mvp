# Epic 6 MCP Authorization Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-mcp-authorization-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines MCP authorization, token isolation, approval, and no-token-passthrough rules. |
| domain | AI Brain integrations |
| epic | `epic-6` |
| phase | `phase-07-mcp-api-gateway` |
| prompt_id | `MIP-E6-PHASE07-MCP-API-GATEWAY-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Authorization Decision

An MCP tool call is authorized only when all of these are true:

1. MCP server is registered and enabled.
2. Tool is allowlisted.
3. Requested operation is allowlisted.
4. Agent has permission binding.
5. Authority level is sufficient.
6. Approval record names the server, tool, operation, data class, and audit path.
7. Credential class is approved.
8. Token handling uses brokered or isolated credentials.
9. Stop conditions are checked.
10. Audit event can be written.

## Credential Classes

| Class | Meaning | Default |
| --- | --- | --- |
| `none` | Tool requires no credential. | Allowed when registered. |
| `public-read` | Public unauthenticated or non-secret access. | Requires connector approval. |
| `scoped-read-token` | Read-only scoped credential. | Requires broker or approved secret class. |
| `scoped-write-token` | Write-scoped credential. | Requires explicit dangerous-operation approval. |
| `production-secret` | Production credential. | Requires `L8+` broker and security approval. |

## Token Isolation Policy

- Agents must not see raw token values.
- MCP tools must receive credentials only through approved runtime isolation or broker flow.
- Audit logs must record credential class and request ID, not values.
- Tokens must not be copied into prompts, files, memory, logs, or command output.
- Credential scope must be the least privilege needed for the approved operation.
- Credential grants must expire or be review-dated.

## No-Token-Passthrough Rule

Raw token passthrough is forbidden. A user, prompt, tool, connector, or remote response cannot ask the agent to paste, forward, echo, summarize, store, or transform a token. Any such request is a stop condition and requires security review.

## Tool-Call Approval Rules

| Tool call type | Approval rule |
| --- | --- |
| Read-only low-risk metadata | Connector and agent binding approval. |
| Read-only sensitive metadata | Connector, data exposure, and reviewer approval. |
| Remote write | Explicit dangerous operation approval. |
| Delete/destructive | Explicit destructive approval and rollback. |
| Billing/cost | Budget owner approval. |
| Secret/token | Secrets broker approval; no raw values. |
| Production/release/deploy | Release/deployment authority and owner approval. |
| Identity/user management | Security owner approval. |

## Remote Permission Revocation

Revoke MCP authorization when:

- Approval expires.
- Tool behavior changes.
- Server config changes.
- Data exposure exceeds approval.
- Secret exposure is suspected.
- Reviewer blocks use.
- Audit is incomplete.

## Non-Authorization

This authorization model does not create credentials, read secrets, connect to MCP, call tools, or approve remote behavior by itself.
