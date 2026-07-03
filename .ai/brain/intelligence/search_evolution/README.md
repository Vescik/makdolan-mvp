# Search Evolution

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-search-evolution` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines Epic 3 Phase 06 local search-evolution artifacts and boundaries. |
| domain | AI Brain search evolution |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

Search evolution captures weak, failed, stale, contradictory, low-confidence, and no-result retrieval behavior as local improvement signals. These artifacts close Epic 3 by giving future maintainers a deterministic place to record search quality gaps before Epic 4 Agent Harness work.

Search evolution does not implement embeddings, vector search, MCP, remote services, external APIs, autonomous SDLC behavior, or Epic 4 Agent Harness behavior.

## Artifacts

| File | Purpose | Source-of-truth status |
| --- | --- | --- |
| `failed_queries.jsonl` | JSONL records for no-result or failed retrieval queries. | Generated/advisory signal log. |
| `search_feedback_log.jsonl` | JSONL records for weak, stale, contradictory, low-confidence, blocked, or otherwise degraded retrieval. | Generated/advisory signal log. |
| `synonym_map.yaml` | Deterministic local synonym candidates by domain. | Canonical local suggestion map, not runtime search behavior yet. |
| `query_improvement_policy.md` | Rules for turning search feedback into local improvements. | Canonical Phase 06 policy. |
| `retrieval_metrics.md` | Final Epic 3 retrieval metrics and validation query results. | Advisory validation report. |
| `search_evolution_backlog.md` | Future improvement backlog for later epics. | Advisory planning backlog. |

## Runtime Logging Status

Runtime search feedback logging is deferred. Phase 06 preserves the existing side-effect-free `npm run brain:search` behavior and creates deterministic log formats only.

Future runtime logging should be opt-in, local-only, deterministic, and validated before enabling. It must not write secrets, raw user private data, `.env.local`, credentials, authorization headers, production data, payment data, or raw chat transcripts.

## Improvement Signal Types

| Signal | Meaning | Required action |
| --- | --- | --- |
| `no_result` | Search returned zero results. | Record query, domain guess, and suggested source checks. |
| `weak_result` | Results exist but are weak, generated, unknown, or low-authority. | Inspect canonical sources before adding synonyms or metadata. |
| `stale_result` | Results depend on stale or review-soon evidence. | Update source freshness metadata or canonical source docs. |
| `contradictory_result` | Results include active contradictions. | Keep contradiction visible and route to source inspection. |
| `low_confidence_result` | Results include Low or TBD confidence. | Improve source metadata or document an open decision. |
| `blocked_result` | Results are blocked by gaps, contradictions, or validation status. | Do not treat output as approval; resolve blocker or keep stop condition. |

## Boundary

Search evolution creates local feedback artifacts. It does not change the search ranking engine in Phase 06 and does not claim production, release, public, native, or Epic 4 readiness.
