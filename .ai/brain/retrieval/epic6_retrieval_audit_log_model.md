# Epic 6 Retrieval Audit Log Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-retrieval-audit-log-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines required audit events and fields for indexing, retrieval queries, retrieval results, deletion, and re-indexing. |
| domain | AI Brain retrieval memory |
| epic | `epic-6` |
| phase | `phase-06-embeddings-vector-db-retrieval-memory` |
| prompt_id | `MIP-E6-PHASE06-EMBEDDINGS-VECTOR-RETRIEVAL-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Retrieval memory must be auditable. Every future indexing, query, result-use, deletion, and re-indexing action must leave enough evidence to reconstruct what source was used, why it was allowed, what data exposure occurred, and how to roll it back.

## Audit Event Types

| Event | Required when |
| --- | --- |
| `indexing-scope-review` | A source is evaluated for indexing. |
| `index-record-created` | A vector record is created. |
| `index-record-rejected` | A source or chunk is denied indexing. |
| `retrieval-query` | An agent or process queries retrieval memory. |
| `retrieval-result-returned` | Results are returned from retrieval memory. |
| `retrieval-result-used` | An agent uses a result in planning, implementation, review, or memory update. |
| `retrieval-conflict-detected` | Retrieved context conflicts with source authority, governance, or another result. |
| `record-deleted` | A vector record is deleted. |
| `source-reindexed` | A source is re-indexed after change, stale review, or supersession. |
| `retrieval-stop-condition` | A retrieval stop condition blocks work. |

## Required Fields

Every audit event must include:

- Audit ID.
- Event type.
- Created timestamp.
- Actor or agent ID.
- Authority level.
- Approval ID or non-approval reason.
- Source paths.
- Input scope.
- Output paths or result IDs.
- Sensitivity class.
- Network posture.
- Secrets posture.
- Data exposure summary.
- Allowlist/denylist decision.
- Stop-condition result.
- Review requirement.
- Rollback/disable path.
- Warnings and blockers.

Audit logs must not include raw secrets, raw private data, production data, auth headers, payment data, private keys, or unnecessary raw transcripts.

## Query Audit

Retrieval query audit must record:

- Query ID.
- Purpose.
- Requesting agent.
- Allowed source types and paths.
- Forbidden paths.
- Sensitivity ceiling.
- Max results.
- Ranking policy version.
- Conflict handling mode.
- Result count.
- Results rejected and why.

## Deletion And Re-Index Audit

Deletion and re-index audit must record:

- Deletion key.
- Source path.
- Record IDs affected.
- Deletion reason.
- Re-index reason when applicable.
- Source hash before and after when available.
- Reviewer or approver.
- Validation result.
- Residual risk.

## Review Queue Integration

Audit events must route to the Knowledge Review Queue when:

- Retrieved knowledge conflicts with canonical sources.
- Results are stale or obsolete.
- Sensitivity classification is uncertain.
- Source authority is unclear.
- A retrieval result suggests governance, authority, release, or security changes.
- Deletion or re-indexing fails.

## Status

This model defines audit requirements only. Phase 06 does not create an audit runner, background scanner, vector store, or retrieval service.
