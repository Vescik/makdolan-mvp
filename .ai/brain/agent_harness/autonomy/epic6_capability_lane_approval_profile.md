# Epic 6 Capability Lane Approval Profile

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-capability-lane-approval-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines governed capability lanes for MCP, APIs, databases, retrieval, secrets, multi-repo, PR, deployment, and release behavior. |
| domain | AI Brain capability governance |
| epic | `epic-6` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

High-risk capabilities are usable when needed, but only through restricted capability lanes. Connector availability is not permission. A connector, tool, database, retrieval index, or release workflow being available does not grant permission to use it.

Every lane use must be justified by task classification, recorded in the Delegation Decision Record, bounded by authority, and auditable.

## Lane Requirements

Every capability lane approval must define:

- Lane name.
- Capability owner.
- Approved use cases.
- Prohibited use cases.
- Connector, tool, database, or workflow identity.
- Allowed input paths.
- Allowed output paths.
- Read/write permissions.
- Data classification limits.
- Network posture.
- Secrets posture.
- Approval ID and approver.
- Expiration or review date.
- Audit packet path.
- Rollback or disable path.
- Stop conditions.
- Checker certification requirements.

## Capability Lanes

| Lane | Minimum authority | Allowed posture | Prohibited without extra approval |
| --- | --- | --- | --- |
| MCP connector | `L7` | Use allowlisted MCP server/tools for the named task. | Unlisted tools, broad filesystem access, release/deploy actions, secret access outside broker. |
| External API | `L6` | Use approved API/remote service with scoped inputs, redaction, timeout, and audit. | Sending private/production/secret data without matching approval. |
| Database | `L6` local/dev/test; higher for production/private | Read local/dev/test DBs when lane-approved; write only to approved non-production targets. | Production/private DB access, destructive writes, migrations, or broad dumps without explicit approval. |
| Retrieval/embeddings/vector DB | `L6` or `L7` depending on tool | Use approved index/retrieval/vector store for scoped project context. | Indexing secrets, private data, raw production data, or unrelated repositories. |
| Secrets broker | `L8` | Request named secret use through broker with redacted audit. | Direct `.env*` reads, raw secret logging, broad secret scopes. |
| Multi-repo | `L9` | Coordinate allowlisted repositories with per-repo owners and paths. | Unlisted repositories, cross-repo writes without owner approval. |
| PR/update | `L10` | Create or update approved PRs after certificate and publication preflight gates pass. | Missing/stale certificate, bypassing branch protection, automatic PR loops. |
| Deployment/release | `L11-L12` | Prepare or execute approved release/deployment actions with release-owner approval and rollback. | GitHub Release, production/native release, merge, deploy, or publication without final certification. |

## Default Approval State

- `L0-L5` local work may proceed under the project-wide activation profile when path, validation, audit, and stop conditions are complete.
- MCP, API, DB, retrieval, embeddings/vector DB, secrets, multi-repo, PR, deployment, and release capabilities require a matching lane entry.
- Local/dev/test database access may be approved more broadly than production/private database access.
- Read access never implies write access.
- Planning approval never implies connector, write, PR, deployment, or release approval.

## Approval Record Template

```text
Capability Lane Approval Record

approval_id:
lane:
authority_level:
approver:
approval_date:
expires_or_review_after:
task_or_epic_scope:
approved_use_cases:
prohibited_use_cases:
connector_tool_database_or_workflow_id:
allowed_input_paths:
allowed_output_paths:
read_permissions:
write_permissions:
data_classification_limit:
network_posture:
secrets_posture:
audit_packet_path:
rollback_disable_path:
stop_conditions:
checker_certification:
```

## Audit Packet Requirements

Every capability use must produce an audit packet with:

- Task ID.
- Delegation Decision Record reference.
- Lane and approval ID.
- Agent or connector identity.
- Purpose.
- Inputs used.
- Outputs written.
- Data classification.
- Redaction notes.
- Stop checks.
- Result.
- Rollback or disable path.

## Stop Conditions

Stop capability use when:

- No matching lane approval exists.
- Lane approval does not name the exact capability.
- Approval is broad, ambiguous, expired, fake, or lower authority than required.
- Data classification exceeds approval.
- Write action is attempted under read-only approval.
- Connector or tool is not allowlisted.
- Secrets are requested outside the broker.
- Production/private data is requested without production/private data approval.
- PR, deployment, release, merge, publication, or GitHub Release action lacks release authority.

## Validation

Validate lanes with:

```bash
npm run brain:capabilities:check
```
