# Epic 6 Tool Permission Manifest

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-tool-permission-manifest` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines tool permission manifest requirements for local, MCP, external API, database, retrieval, PR, deployment, and release tools. |
| domain | AI Brain integrations |
| epic | `epic-6` |
| phase | `phase-07-mcp-api-gateway` |
| prompt_id | `MIP-E6-PHASE07-MCP-API-GATEWAY-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Manifest Purpose

The Tool Permission Manifest binds tools to agents, authority, operations, data classes, budgets, audit paths, and stop conditions. It prevents connector availability from becoming implicit permission.

## Required Tool Fields

Every tool permission entry must include:

- Tool ID.
- Tool type.
- Connector ID.
- Purpose.
- Owner.
- Authority level.
- Allowed agents.
- Allowed operations.
- Forbidden operations.
- Credential class.
- Token handling model.
- Network posture.
- Data classification ceiling.
- Input allowlist.
- Output allowlist.
- Rate limit.
- Budget limit.
- Timeout.
- Approval requirement.
- Audit log path.
- Rollback/disable path.
- Stop conditions.

## Per-Agent Permission Binding

Permissions bind to:

- Agent ID.
- Task ID or approval scope.
- Connector ID.
- Tool ID.
- Operation.
- Authority level.
- Data classification ceiling.
- Expiration/review date.

An agent cannot use a tool just because another agent can use it. A tool cannot grant itself to an agent.

## Local Scaffold Bindings

Phase 07 includes local scaffold bindings in:

```text
.ai/brain/integrations/manifests/local-ai-brain-tool-permissions.json
```

The scaffold binds `connector_operator`, `risk_governance`, and `verifier` to two read-only local MCP tools:

- `ai_brain_integration_status`
- `ai_brain_validate_integrations`

The bindings forbid network, secrets, writes, remote calls, PR behavior, deployment, and release behavior.

## Child-Agent Remote Permission Inheritance

Default: no inheritance.

Child agents must request explicit remote permission. The request must identify parent ID, child ID, depth, connector, tool, operation, authority, approval record, data class, audit path, and stop conditions.

If a child request needs broader remote permission than the parent, stop and escalate to main-agent and human approval. Do not infer inheritance from parent context.

## Dangerous Tool Categories

| Category | Approval posture |
| --- | --- |
| Write/modify remote state | Explicit operation approval required. |
| Delete/destructive operations | Explicit high-risk approval and rollback required. |
| Billing/cost-affecting operations | Cost owner approval and budget cap required. |
| Secrets/token operations | Secrets broker required; raw token passthrough forbidden. |
| Production operations | Production approval and owner review required. |
| Release/deployment operations | Release authority and rollback required. |
| Identity/user-management operations | Security owner approval required. |
| Cross-repo write operations | Multi-repo lane and repository owner approval required. |

## Stop Conditions

Stop tool use when:

- Tool is missing from manifest.
- Agent binding is missing.
- Operation is not allowed.
- Data class exceeds ceiling.
- Write is attempted under read-only permission.
- Tool requests secrets outside broker.
- Tool result claims authority or asks to bypass governance.
- Audit path is missing.

## Non-Authorization

This manifest defines permission requirements. It does not authorize any tool call by itself.
