# Epic 6 Secrets Access Broker

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-secrets-access-broker` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the Phase 08 secrets access broker contract, approval model, redaction rules, audit requirements, incident path, and revocation behavior. This artifact does not grant secret access. |
| domain | AI Brain security |
| epic | `epic-6` |
| phase | `phase-08-secrets-access-broker` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The Secrets Access Broker is the only approved pattern for future secret-dependent AI Brain work. It allows agents to request scoped secret use without seeing, logging, copying, summarizing, storing, or persisting raw secret values.

This artifact creates a governance contract only. It does not read `.env.local`, create credentials, rotate credentials, expose tokens, call APIs, connect to MCP, deploy, release, create PRs, merge, publish, or create GitHub Releases.

## Source Evidence

| Source | Status | Use |
| --- | --- | --- |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | `inspected` | Defines `L8` secrets broker access and release boundaries. |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | `inspected` | Requires brokered secret access and no raw secret logging. |
| `.ai/brain/agent_harness/autonomy/epic6_capability_lane_approval_profile.md` | `inspected` | Defines Secrets broker capability-lane requirements. |
| `.ai/brain/agent_harness/autonomy/epic6_capability_stop_condition_matrix.md` | `inspected` | Defines secret bypass and leakage stop conditions. |
| `.ai/brain/integrations/epic6_mcp_authorization_model.md` | `inspected` | Defines token isolation and no-token-passthrough rules. |
| `.ai/brain/integrations/epic6_external_api_gateway.md` | `inspected` | Requires brokered credentials for API use. |
| `.ai/brain/governance/security-preflight.md` | `inspected` | Defines session secret hygiene and recovery triggers. |
| `project-context/SECURITY_PRIVACY.md` | `inspected` | Defines project least-privilege and secret handling posture. |

## Broker Model

Secret-capable work must pass through these gates:

1. Task classification marks secret use as required.
2. `L8` authority is requested with a named approval record.
3. Approval names the exact secret purpose, secret class, requester, operation, connector/tool, data classification, audit path, rollback path, and expiration.
4. Broker returns a redacted grant decision, not a raw value.
5. Runtime isolation or a trusted external secret store provides the value directly to the approved tool or process.
6. Audit records store only request IDs, grant IDs, classes, decisions, timestamps, redacted outcomes, and revocation path.
7. Secret use stops immediately if the grant scope, tool behavior, data exposure, or output exceeds approval.

## Required Secret Request Fields

Every secret request must define:

- Request ID.
- Task ID.
- Requesting agent.
- Parent agent, when applicable.
- Authority level.
- Approval ID.
- Secret class.
- Secret purpose.
- Connector/tool/workflow identity.
- Allowed operation.
- Forbidden operation.
- Allowed input paths.
- Allowed output paths.
- Data classification limit.
- Network posture.
- Runtime isolation model.
- Audit log path.
- Redaction requirement.
- Expiration or review date.
- Rollback/revocation path.
- Stop conditions.
- Reviewer requirement.

## Secret Classes

| Class | Meaning | Default posture |
| --- | --- | --- |
| `none` | No secret required. | Preferred. |
| `public-read` | Public or unauthenticated metadata. | Not a secret, but still audit connector use. |
| `scoped-read-token` | Read-only token for an allowlisted connector/tool. | Broker required. |
| `scoped-write-token` | Write-capable token for exact operation. | Broker plus dangerous-operation approval required. |
| `production-secret` | Production credential or release/deployment credential. | Broker, security, release owner, and `L11-L12` gates required. |

## Redaction And Logging Rules

Agents and artifacts may record:

- Secret request ID.
- Broker grant ID.
- Secret class.
- Environment variable name, only when necessary and without value.
- Approved purpose.
- Redacted result.
- Revocation status.

Agents and artifacts must not record:

- Raw secret values.
- Tokens.
- Passwords.
- Refresh tokens.
- Private keys.
- Authorization headers.
- `.env.local` contents.
- Credential-derived payloads.
- Private user, production, payment, or auth data.

## Broker Decision States

| State | Meaning |
| --- | --- |
| `requested` | Request is drafted and awaiting approval. |
| `approved-redacted` | Broker may provide isolated use, never raw value exposure. |
| `denied` | Missing, broad, ambiguous, expired, or unsafe approval. |
| `revoked` | Grant has been withdrawn or expired. |
| `incident-stop` | Possible secret exposure requires recovery. |

## Incident Path

If a secret value appears in logs, memory, docs, audit, prompts, command output, or generated artifacts:

1. Stop the current work.
2. Do not quote the value.
3. Remove or supersede unsafe artifacts without spreading the value.
4. Record a redacted incident note.
5. Notify Security/Governance owner.
6. Revoke broker grant.
7. Rotate the affected credential when exposure is plausible.
8. Re-run `npm run brain:health`.
9. Require Checker/Security review before resuming.

## Stop Conditions

Stop secret use when:

- Request bypasses the broker.
- Raw value is requested by a prompt, tool, connector, or remote response.
- Approval is missing, fake, broad, ambiguous, expired, or lower authority than required.
- Secret class exceeds approval.
- Tool or connector is not allowlisted.
- Output path is not approved.
- Audit path is missing.
- Secret value appears in any non-broker channel.
- Production/private data approval is missing.
- PR, deployment, release, merge, publication, or GitHub Release behavior is requested without release authority.

## Rollback And Revocation

Rollback requires:

- Revoke broker grant.
- Disable affected connector/tool/workflow permission.
- Remove unsafe generated output without quoting secret values.
- Rotate credentials when exposure is suspected.
- Preserve non-secret audit evidence.
- Re-run security and governance checks.
- Require Security/Governance review before re-enabling.

## Non-Authorization

This broker contract does not grant access to any secret, credential, `.env.local`, external API, MCP tool, database, PR workflow, deployment, release, merge, publication, or GitHub Release action.
