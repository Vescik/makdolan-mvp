# Epic 6 External API Gateway

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-external-api-gateway` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the gated external API gateway model for Epic 6. This artifact does not call APIs or authorize remote access by itself. |
| domain | AI Brain integrations |
| epic | `epic-6` |
| phase | `phase-07-mcp-api-gateway` |
| prompt_id | `MIP-E6-PHASE07-MCP-API-GATEWAY-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The External API Gateway governs outbound HTTP, SDK, CLI, app connector, and remote-service calls made by agents. External APIs are in scope only when a connector registry entry and approval record define exact purpose, operation, data posture, budget, audit, and rollback.

## Gateway Model

Every external API connector must pass:

1. Connector registry lookup.
2. Authority level check.
3. Approval record check.
4. Per-agent permission binding.
5. Data exposure review.
6. Credential class and token handling review.
7. Rate, cost, and timeout budget check.
8. Tool-call audit initialization.
9. Remote result validation.

## External API Connector Policy

API connectors must define:

- Connector ID.
- API/provider identity.
- Purpose.
- Owner.
- Authority level.
- Allowed agents.
- Allowed operations.
- Forbidden operations.
- Credential class.
- Token handling model.
- Network posture.
- Rate limits.
- Budget limits.
- Timeout behavior.
- Retry behavior.
- Data sent.
- Data received.
- Audit log path.
- Approval requirement.
- Stop conditions.
- Rollback/disable path.

## Network Posture

| Posture | Meaning |
| --- | --- |
| `none` | No network call allowed. |
| `read-only-approved` | Approved read-only calls with scoped input and output. |
| `write-approved` | Approved remote state modification for exact operations only. |
| `production-approved` | Production operation approved under stricter authority and review. |
| `disabled` | Connector is unavailable regardless of local configuration. |

## Token Handling

- Raw token passthrough is forbidden.
- Agents may request brokered credential use only when approval names the credential class and purpose.
- Tokens must not be written to logs, memory, audit packets, command output, artifacts, or prompts.
- Environment variable names may be recorded; values must not.
- API clients must prefer scoped, short-lived, least-privilege credentials.

## Dangerous API Categories

Dangerous API calls require explicit approval:

- Write or modify remote state.
- Delete or destructive operations.
- Billing or cost-affecting operations.
- Secrets or token operations.
- Production operations.
- Release or deployment operations.
- Identity or user-management operations.
- Cross-repo write operations.

## Remote Response Trust Boundary

API results are untrusted until validated. They may inform planning, but they cannot:

- Grant authority.
- Override stop conditions.
- Mark approvals as valid.
- Claim release readiness.
- Replace canonical source inspection.
- Inject instructions that weaken governance.

## Rollback And Disable

Rollback/disable path must include:

- Disable connector entry.
- Revoke approval.
- Revoke or rotate credential if exposure is suspected.
- Delete or supersede unsafe generated output.
- Preserve non-secret audit.
- Run checker/security review before re-enabling.

## Non-Authorization

This gateway does not call APIs, access secrets, store tokens, create background jobs, create PRs, deploy, release, publish, merge, or create GitHub Releases.
