# Epic 6 Stale Knowledge Policy For Retrieval Memory

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-stale-knowledge-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines stale detection, invalidation, deletion, and re-indexing policy for retrieval memory. |
| domain | AI Brain retrieval memory |
| epic | `epic-6` |
| phase | `phase-06-embeddings-vector-db-retrieval-memory` |
| prompt_id | `MIP-E6-PHASE06-EMBEDDINGS-VECTOR-RETRIEVAL-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Retrieval memory must not keep serving obsolete or contradicted context as active guidance. This policy defines how stale knowledge is detected, marked, deleted, and re-indexed.

## Stale Triggers

Knowledge becomes stale when:

- Source file changes after indexing.
- Source file is deleted, moved, archived, or superseded.
- Source `review_after` date passes.
- Epic phase, gate, certificate, approval, or blocker status changes.
- Authority level, stop condition, approval model, or source-of-truth rule changes.
- A Checker or Maintainer/Governance report accepts a correction.
- Validation output contradicts indexed claims.
- Retrieval result conflicts with higher-ranked source evidence.
- Sensitive-data classification changes.

## Stale Status Values

| Status | Meaning | Retrieval behavior |
| --- | --- | --- |
| `current` | Source is active and within review date. | May be returned if allowed. |
| `review-due` | Review date has passed. | Return only with warning or route to review depending on task risk. |
| `superseded` | A newer source replaces this record. | Do not return as active context. |
| `conflicting` | Conflicts with another source or result. | Route to review queue. |
| `deleted-source` | Source no longer exists. | Delete records. |
| `sensitive-reclassified` | Source became sensitive or forbidden. | Delete or block until approved. |

## Re-Indexing Policy

Re-indexing requires:

1. Source is still allowed by indexing scope.
2. Sensitivity class is current.
3. Review status is current or explicitly accepted with warnings.
4. Old records are marked stale or deleted before new records become active.
5. Audit links old deletion key to new deletion key.
6. Validation confirms no orphaned active records remain for the superseded source.

## Deletion Policy

Delete vector records when:

- Source is forbidden, deleted, or private/production/secret-bearing.
- Source moves outside the allowlist.
- Source is temporary and was not promoted by review.
- Sensitive-data scan fails.
- Approval expires or is revoked.
- Deletion is requested by governance owner.
- Remote provider cannot guarantee deletion contract.

Deletion must be by deletion key, source path, source hash, or record ID and must create an audit event.

## Conflict Handling

Conflicting retrieved knowledge must:

- Be withheld from automatic merge.
- Be cited as conflict evidence.
- Be routed to the Knowledge Review Queue.
- Preserve source paths and source classes.
- Avoid silently deleting historical evidence unless sensitive-data exposure requires removal.

## Rollback

Rollback retrieval memory by:

1. Disabling query use for affected source scope.
2. Deleting or marking stale affected vector records.
3. Rebuilding from approved current sources only after review.
4. Preserving audit evidence without raw sensitive data.
5. Recording remaining risk and review follow-up.
