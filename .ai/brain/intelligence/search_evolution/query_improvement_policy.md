# Query Improvement Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-query-improvement-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines how Epic 3 search-evolution signals become local deterministic improvements. |
| domain | AI Brain search evolution |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Rules

1. Treat failed, weak, stale, contradictory, low-confidence, and blocked searches as improvement signals, not answers.
2. Keep contradictions and gaps visible in retrieval output and downstream context/impact artifacts.
3. Prefer source metadata, source maps, canonical docs, and validation reports over generated search logs.
4. Add or adjust synonyms only after checking canonical domain sources.
5. Do not use search feedback logs as source-of-truth evidence.
6. Do not suppress low-confidence, stale, blocked, or missing metadata to make a result appear better.
7. Do not introduce embeddings, vector search, MCP, remote services, external APIs, autonomous SDLC behavior, or new infrastructure.

## Signal Handling

| Signal | Handling |
| --- | --- |
| `no_result` | Record the query in `failed_queries.jsonl`, suggest a concrete rewrite, and inspect source inventory before adding terms. |
| `weak_result` | Record top result, rank tier, source class, missing metadata, and suggested canonical source checks. |
| `stale_result` | Record source path and freshness label; update source metadata only when the canonical source has actually been reviewed. |
| `contradictory_result` | Record contradiction IDs and keep stop conditions visible. |
| `low_confidence_result` | Record confidence and owner metadata gaps; route to source metadata improvement or open decision. |
| `blocked_result` | Record blocker source and do not use result as implementation, publication, or release approval. |

## Runtime Logging Decision

Phase 06 does not enable automatic runtime logging in `brain:search`. Existing search behavior remains deterministic and side-effect free.

Future opt-in runtime logging may be considered after a separate approved task defines:

- An explicit CLI flag.
- A local output path confined to `.ai/brain/intelligence/search_evolution/`.
- Secret and private-data redaction rules.
- Validation cases proving human-readable and JSON output are unchanged unless the flag is used.

## Source-Of-Truth Boundary

Search feedback logs, failed-query logs, retrieval metrics, and backlog items are advisory. They can point to likely source files, but they do not replace direct source inspection or canonical repository documents.
