# Epic 6 Connector Registry

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-connector-registry` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the connector registry format for MCP, external API, remote service, database, retrieval, PR, deployment, and release connectors. |
| domain | AI Brain integrations |
| epic | `epic-6` |
| phase | `phase-07-mcp-api-gateway` |
| prompt_id | `MIP-E6-PHASE07-MCP-API-GATEWAY-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Registry Status

This registry defines the format and placeholder classes only. No live connector is approved by this artifact alone.

## Connector Fields

Every connector entry must include:

- Connector ID.
- Connector type.
- Purpose.
- Owner.
- Authority level.
- Allowed agents.
- Allowed operations.
- Forbidden operations.
- Required credential class.
- Token handling model.
- Network posture.
- Rate limits.
- Budget limits.
- Timeout.
- Retry behavior.
- Data sent.
- Data received.
- Audit log path.
- Approval requirement.
- Stop conditions.
- Rollback/disable path.
- Expiration or review date.

## Connector Types

| Type | Minimum authority | Examples |
| --- | --- | --- |
| `mcp-server` | `L7` | MCP tool/context server. |
| `external-api` | `L6` | HTTP/SDK/API provider. |
| `remote-service` | `L6` | SaaS/platform service. |
| `remote-retrieval` | `L6-L7` | Remote docs/search/context retrieval. |
| `database` | `L6+` by data class | Local/dev/test or remote DB connector. |
| `multi-repo` | `L9` | Cross-repository coordination connector. |
| `pr-update` | `L10` | PR creation/update connector. |
| `deployment-release` | `L11-L12` | Deployment, release candidate, native/public release connector. |

## Placeholder Registry Entries

| Connector ID | Type | Status | Purpose | Authority |
| --- | --- | --- | --- | --- |
| `connector-mcp-generic-placeholder` | `mcp-server` | `disabled-placeholder` | Template for future MCP server registration. | `L7` |
| `connector-mcp-local-ai-brain` | `mcp-server` | `disabled-scaffold` | Local read-only AI Brain integration status and validation MCP server. | `L7` |
| `connector-api-generic-placeholder` | `external-api` | `disabled-placeholder` | Template for future API connector registration. | `L6` |
| `connector-remote-retrieval-placeholder` | `remote-retrieval` | `disabled-placeholder` | Template for future remote retrieval registration. | `L6-L7` |
| `connector-db-local-placeholder` | `database` | `disabled-placeholder` | Template for future local/dev/test DB connector registration. | `L6` |
| `connector-db-local-ai-brain` | `database` | `scaffold-read-only` | Local JSON-backed AI Brain integration audit/approval scaffold. | `L6` |

## Approval Requirement

A connector can move from `disabled-placeholder` to `approved` only after:

1. Connector entry is complete.
2. Capability-lane approval record names the connector.
3. Tool permission manifest binds allowed tools and agents.
4. Credential class is approved.
5. Data exposure is reviewed.
6. Rate/budget/timeout limits exist.
7. Audit path exists.
8. Rollback/disable path exists.
9. Checker or security/governance review passes.

## Rollback And Disable

Every connector must be disableable by setting status to `disabled`, revoking approval, removing tool bindings, and preserving non-secret audit evidence.

## Non-Authorization

Registry entries are not approvals. This registry does not activate network, MCP, APIs, remote services, retrieval, databases, secrets, PRs, deployment, release, merge, publication, or GitHub Release creation.
