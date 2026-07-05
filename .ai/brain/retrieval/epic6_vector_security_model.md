# Epic 6 Vector Security Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-vector-security-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines security, privacy, data exposure, and stop-condition controls for embeddings, vector DB, and retrieval memory. |
| domain | AI Brain retrieval memory |
| epic | `epic-6` |
| phase | `phase-06-embeddings-vector-db-retrieval-memory` |
| prompt_id | `MIP-E6-PHASE06-EMBEDDINGS-VECTOR-RETRIEVAL-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Security Objectives

- Prevent secret ingestion.
- Prevent private or production data indexing by default.
- Prevent remote data exposure without connector approval.
- Prevent retrieval poisoning and stale-memory drift.
- Preserve source traceability for every vector record and retrieval result.
- Make deletion and re-indexing auditable.
- Ensure retrieved context cannot override governance, stop conditions, authority rules, or approval records.

## Data Exposure Rules

| Data type | Default posture |
| --- | --- |
| Public project knowledge | May be indexed after approval and audit. |
| Internal project knowledge | May be indexed after approval, classification, and source traceability. |
| Sensitive project knowledge | Requires explicit sensitive-doc indexing approval and narrow retrieval scope. |
| Secrets | Forbidden. |
| Private/production data | Forbidden by default; future explicit approval required before any exception. |
| Environment files | Forbidden. |
| Local user-private files | Forbidden. |
| Unreviewed external data | Forbidden. |

## Secret Exclusion

Indexing, chunking, embedding generation, vector storage, retrieval queries, retrieval results, and audit logs must exclude:

- Secret values.
- `.env*` contents.
- Tokens, passwords, refresh tokens, auth headers, credentials, private keys, and certificates.
- Payment data.
- Private user data.
- Production data.

Environment variable names may appear only in validation caveats or configuration posture when no values are included.

## Permission Model

| Capability | Default permission |
| --- | --- |
| Read approved local retrieval policy artifacts | Allowed at `L0`. |
| Recommend indexing or retrieval scope | Allowed at `L1`. |
| Write retrieval policy/schema artifacts | Allowed at `L2` with exact path approval. |
| Implement local retrieval code | Requires `L3` named approval. |
| Run local indexing/query validation | Requires `L4` validation approval. |
| Use remote retrieval, external APIs, or remote vector DB | Requires `L6` connector and data exposure approval. |
| Use MCP retrieval tooling | Requires `L7` MCP connector/tool approval. |
| Access secrets for retrieval providers | Requires `L8` broker approval; raw secret exposure remains forbidden. |

## Failure Behavior

Retrieval memory must fail closed when:

- Classification is missing.
- Source path is missing.
- Deletion key is missing.
- Review status is missing.
- Stale status is missing.
- Source conflicts with a higher-priority governance artifact.
- Sensitive-data scan is inconclusive.
- Approval is missing, broad, expired, ambiguous, or fake.
- Remote provider deletion, audit, or timeout behavior is undefined.

## Review Requirements

Checker and Maintainer/Governance review are required before:

- First real indexing run.
- First retrieval query against a persistent local index.
- Any sensitive-doc indexing.
- Any remote vector DB connector.
- Any retrieval integration used by subagents or autonomous loops.
- Any deletion-policy change.
- Any ranking-policy change affecting authority or source-of-truth precedence.

## Non-Authorization

This model does not grant permission to access secrets, inspect private/production data, run embeddings, create a vector DB, query remote retrieval, use MCP, call external APIs, deploy, release, publish, merge, create PRs, or create GitHub Releases.
