# Epic 6 Secret Scope Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-secret-scope-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines secret scope limits, allowed metadata, forbidden data, approval boundaries, and revocation rules for Epic 6. |
| domain | AI Brain security |
| epic | `epic-6` |
| phase | `phase-08-secrets-access-broker` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Secret scope policy limits what agents may request, record, transmit, and persist when a future task needs credential-dependent behavior. It supports the Secrets Access Broker by defining least privilege and no-raw-value boundaries.

## Scope Levels

| Scope | Meaning | Default |
| --- | --- | --- |
| `no-secret` | No credential, token, key, or private value is needed. | Required default. |
| `metadata-only` | Environment variable names or secret classes may be referenced without values. | Allowed when relevant. |
| `brokered-read` | Brokered read-only use by an approved tool/process. | Requires `L8` approval. |
| `brokered-write` | Brokered write-capable use by exact approved operation. | Requires `L8` plus dangerous-operation approval. |
| `release-secret` | Production/native release, deployment, signing, or publication credential. | Requires `L11-L12`, release owner, and final gates. |

## Allowed Secret Metadata

Agents may record:

- Secret class.
- Environment variable name without value.
- Broker request ID.
- Broker grant ID.
- Redacted decision.
- Approved connector/tool/workflow identity.
- Expiration or review date.
- Revocation status.

## Forbidden Secret Material

Agents must not read, print, summarize, copy, persist, transform, or quote:

- `.env.local` contents.
- Tokens.
- Passwords.
- Refresh tokens.
- Private keys.
- Signing credentials.
- Authorization headers.
- Payment secrets.
- Production secrets.
- Secret-derived raw API responses.

## Approval Boundary

Every brokered secret scope must name:

- Task ID.
- Authority level.
- Approver.
- Secret class.
- Purpose.
- Operation.
- Connector/tool/workflow identity.
- Allowed inputs.
- Allowed outputs.
- Data classification limit.
- Audit path.
- Revocation path.
- Expiration/review date.
- Reviewer requirement.

Approval for a secret class does not approve connector use, PR updates, deployment, release, merge, publication, or GitHub Release behavior. Those require their own capability lanes.

## Cross-Capability Rules

| Capability | Secret scope rule |
| --- | --- |
| MCP/API | Requires connector approval plus brokered credential handling. |
| Retrieval/vector DB | Must exclude secrets and secret-bearing generated artifacts. |
| Database | Production/private DB credentials require broker and data approval. |
| Multi-repo | Secrets must not be copied across repos; each repo needs owner approval. |
| PR/update | Secret use does not authorize PR updates. |
| Deployment/release | Release secrets require release-owner approval and final release gates. |

## Stop Conditions

Stop when:

- Raw secret value is requested.
- Secret-bearing path is selected for indexing, retrieval, memory, audit, review, or generated artifacts.
- Approval lacks exact secret class, purpose, tool, scope, audit, or expiration.
- Secret scope is broader than the task.
- A remote result includes secret material.
- A generated artifact might expose a secret.
- A release, deployment, PR, merge, publication, or GitHub Release action is attempted without separate authority.

## Non-Authorization

This policy does not grant secrets, activate broker use, read `.env.local`, configure credentials, create tokens, rotate credentials, deploy, release, push, merge, publish, or create GitHub Releases.
