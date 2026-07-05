# Epic 6 Vector DB Strategy

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-vector-db-strategy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines local-first and provider-neutral vector store posture for Epic 6. This document does not create a vector database, connect to a remote service, or index records. |
| domain | AI Brain retrieval memory |
| epic | `epic-6` |
| phase | `phase-06-embeddings-vector-db-retrieval-memory` |
| prompt_id | `MIP-E6-PHASE06-EMBEDDINGS-VECTOR-RETRIEVAL-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This strategy promotes vector DB use into gated Epic 6 scope while keeping the first implementation path local, auditable, reversible, and provider-neutral. Phase 06 produces policy and schemas only.

## Implementation Options

| Option | Status | Use | Minimum authority before use |
| --- | --- | --- | --- |
| Local JSON prototype | Gated future option | Store small fixture-like vector records or mock retrieval records for schema validation and audit rehearsal. | `L2` for artifacts; `L4` for validation. |
| Local SQLite prototype | Gated future option | Durable local index with deletion keys and source hashes. | `L3` or higher if runtime code is added. |
| Local vector DB | Gated future option | Larger local semantic retrieval without remote data transfer. | Named approval, data exposure review, deletion test, Checker review. |
| Remote vector DB | Deferred/gated | Shared or hosted vector memory. | `L6` connector approval, data exposure review, network approval, deletion contract, security review. |
| Provider-neutral adapter | Recommended design direction | Keep retrieval policy independent from a specific vector provider. | `L3` for adapter code; no provider activation without approval. |

## Default Posture

- No persistent vector store exists after Phase 06.
- No remote vector service is connected.
- No embedding records are generated.
- No source file is indexed.
- Schemas define future vector record, query, result, audit, and indexing-scope shapes.
- Future implementation must support deletion, re-indexing, stale detection, source citation, and audit.

## Vector Store Requirements

Any future vector store must support:

- Explicit allowlist and denylist enforcement before indexing.
- Source path and source hash metadata.
- Sensitivity class metadata.
- Review status and stale status metadata.
- Deletion key per vector record.
- Bulk delete by source path, source hash, epic ID, sensitivity class, or deletion key.
- Re-indexing with old-record invalidation.
- Audit log for indexing, query, retrieval result use, deletion, and re-indexing.
- Local export or backup only when approved and sensitive-data checks pass.
- Failure-closed behavior when metadata is missing.

## Retention And Deletion

| Item | Policy |
| --- | --- |
| Vector record | Retain only while the source remains approved, current, and non-stale. |
| Deleted source | Delete all records by source path and deletion key. |
| Superseded source | Mark stale, then re-index approved replacement only after review. |
| Sensitive reclassification | Delete records first, then route source to review before any new indexing. |
| Remote provider copy | Forbidden until a provider-specific deletion and audit policy is approved. |

## Provider-Neutral Adapter Boundary

Future code should separate:

- Source discovery.
- Sensitivity classification.
- Chunking.
- Embedding generation.
- Vector storage.
- Retrieval query execution.
- Result ranking.
- Audit logging.
- Deletion and re-indexing.

Provider-specific code must not bypass the shared policy checks.

## Remote Vector DB Gate

Remote vector DB use requires:

- `L6` authority approval.
- Connector policy naming provider, data sent, data received, retention, deletion, budget, timeout, and failure behavior.
- Data exposure review.
- Network approval.
- Security/Governance review.
- Test of deletion and audit path before storing durable records.
- Stop condition rehearsal for sensitive-data exposure and stale retrieval.

## Non-Authorization

This strategy does not authorize model calls, vectorization, vector DB creation, remote retrieval, MCP, external APIs, remote services, secrets, PR behavior, deployment, release, publication, merge, or GitHub Release creation.
