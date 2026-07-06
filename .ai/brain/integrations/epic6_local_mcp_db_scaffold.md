# Epic 6 Local MCP And DB Scaffold

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-local-mcp-db-scaffold` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Documents the concrete local MCP server and local DB scaffold added for Phase 07. |
| domain | AI Brain integrations |
| epic | `epic-6` |
| phase | `phase-07-mcp-api-gateway` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This scaffold gives Epic 6 an actual local MCP server and local DB-shaped store that can be validated before live connectors, secrets, remote services, or production data are introduced.

It is local-only, secret-free, network-free, and disabled for live MCP client use by default.

## MCP Scaffold

| Field | Value |
| --- | --- |
| Script | `.ai/brain/integrations/mcp/local-ai-brain-mcp-server.mjs` |
| Codex config key | `mcp_servers.local_ai_brain` |
| Enabled by default | `false` |
| Credential class | `none` |
| Network posture | `disabled` |
| Tools | `ai_brain_integration_status`; `ai_brain_validate_integrations` |

The server speaks a minimal MCP-compatible JSON-RPC-over-stdio frame protocol and supports:

- `initialize`
- `tools/list`
- `tools/call`

It only reads approved local integration files and returns JSON summaries.

## DB Scaffold

| Field | Value |
| --- | --- |
| DB file | `.ai/brain/integrations/db/local-ai-brain-db.json` |
| CLI | `.ai/brain/integrations/db/local-ai-brain-db.mjs` |
| Network required | `false` |
| Secrets required | `false` |
| Token passthrough | `forbidden` |
| Write behavior | Not supported by scaffold CLI. |

Tables:

- `connector_approvals`
- `tool_permission_bindings`
- `tool_call_audits`
- `remote_result_validations`

## Commands

```bash
npm run brain:mcp:scaffold:check
npm run brain:db:scaffold:check
npm run brain:integrations:check
```

## Activation Boundary

This scaffold does not approve:

- live MCP use
- external API calls
- remote services
- remote retrieval
- secrets access
- remote DB connections
- DB writes or migrations
- PR behavior
- deployment
- release
- GitHub Release creation

Enabling live MCP client use requires a named MCP capability-lane approval and review. DB writes require a named DB capability-lane approval.
