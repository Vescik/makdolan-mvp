# Epic 6 Embeddings Strategy

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-embeddings-strategy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines how embeddings enter Epic 6 as a gated retrieval-memory implementation track. This document does not create embeddings, run embedding jobs, call models, connect providers, or index data. |
| domain | AI Brain retrieval memory |
| epic | `epic-6` |
| phase | `phase-06-embeddings-vector-db-retrieval-memory` |
| prompt_id | `MIP-E6-PHASE06-EMBEDDINGS-VECTOR-RETRIEVAL-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This strategy promotes embeddings from deferred capability into a governed Epic 6 implementation track. Embeddings may be designed and scaffolded for controlled AI Brain retrieval memory, but no embedding model, vectorization job, semantic index, remote retrieval call, MCP tool, external API, remote service, or secret access is activated by this phase.

## Source Files Inspected

| Source | Status |
| --- | --- |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | inspected |
| `.ai/brain/agent_harness/validation/epic6_checker_gate_a_autonomy_subagent_authority_report.md` | inspected |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | inspected |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | inspected |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | inspected |
| `.ai/brain/knowledge/epic6_knowledge_update_loop.md` | inspected |
| `.ai/brain/knowledge/epic6_memory_write_policy.md` | inspected |
| `.ai/brain/knowledge/epic6_knowledge_review_queue.md` | inspected |
| `.ai/brain/knowledge/epic6_knowledge_conflict_resolution.md` | inspected |
| `.ai/brain/knowledge/epic6_brain_update_agent_v1.md` | inspected |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | inspected |
| `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` | inspected |

## Strategy

Embeddings are used only to improve retrieval recall over approved local project knowledge. They are not source of truth. Any retrieved or semantically matched context remains subordinate to canonical source files, authority levels, stop conditions, approval records, validation evidence, and human or Checker review.

Initial posture:

| Area | Phase 06 posture |
| --- | --- |
| Embedding execution | Not implemented. |
| Embedding provider | Provider-neutral, unset. |
| Model calls | Forbidden in this phase. |
| Local vector generation | Future gated option. |
| Remote embedding service | Future `L6` connector-gated option. |
| Secrets | Excluded; no direct or brokered secret access in this phase. |
| Private/production data | Excluded by default; requires explicit future data approval before indexing. |
| Audit | Required before any future embedding job. |

## Embedding Inputs

Allowed inputs must pass the indexing scope model in `epic6_indexing_scope.md`:

- Approved `.ai/brain` docs.
- Approved planning docs.
- Approved architecture docs.
- Approved handoff docs.
- Approved validation reports.
- Approved source docs.

Forbidden inputs:

- Secrets, credentials, keys, tokens, auth headers, payment data, or `.env*` files.
- Private user data or production data without explicit future approval.
- Local machine/user-private files outside the repository.
- Unreviewed external dumps.
- Temporary generated artifacts or context packs not approved for durable retrieval.
- Raw chat transcripts.

## Chunking Strategy

Default chunking is source-preserving and citation-first:

| Rule | Requirement |
| --- | --- |
| Chunk unit | Prefer headings, markdown sections, schema objects, or short logical blocks. |
| Chunk size | Keep chunks small enough to cite precisely and large enough to preserve meaning. Initial target: 300-900 words for prose, one object for schemas. |
| Overlap | Use minimal overlap only where section boundaries split meaning. |
| Path traceability | Every chunk must carry the exact source path and heading/object locator when available. |
| Authority inheritance | Each chunk inherits source type, authority level, sensitivity class, review status, and stale status from indexing metadata. |
| Sensitive exclusion | Chunking must happen only after allowlist/denylist and sensitive-data checks pass. |

## Metadata Requirements

Every embedded chunk must carry:

- Source path.
- Source type.
- Created/updated timestamp if available.
- Epic ID when applicable.
- Authority level required to index, query, delete, or re-index.
- Sensitivity class.
- Review status.
- Stale status.
- Deletion key.
- Source hash or equivalent local change detector before future implementation.

## Ranking Rules

Embedding similarity never ranks alone. Future retrieval must combine semantic similarity with:

1. Source authority.
2. Sensitivity class.
3. Review status.
4. Freshness/stale status.
5. Exact keyword/path match when relevant.
6. Conflict status.
7. User/task authority level.

## Stop Conditions

Stop immediately if an embedding flow would:

- Index secrets, `.env*`, credentials, private keys, tokens, auth headers, payment data, private data, or production data.
- Use a remote embedding provider without approved `L6` connector policy.
- Use MCP without approved `L7` policy.
- Use secrets without approved `L8` broker policy.
- Treat embedding output as source of truth.
- Omit source path, sensitivity class, review status, stale status, or deletion key.
- Continue after a Checker, Maintainer/Governance, or human reviewer blocks indexing.

## Status

`PHASE 06 RETRIEVAL MEMORY READY` when paired with the vector DB strategy, retrieval policy, indexing scope, security model, audit model, stale knowledge policy, poisoning safeguards, and schema scaffolds.
