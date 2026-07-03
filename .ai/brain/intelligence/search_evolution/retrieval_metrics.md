# Retrieval Metrics

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-retrieval-metrics-phase-06` |
| class | `advisory` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Records local Epic 3 Phase 06 retrieval validation metrics. |
| domain | AI Brain search evolution |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Summary

Phase 06 validation used deterministic local commands only. Search results are generated advisory evidence and must not be treated as source of truth.

| Metric | Result |
| --- | --- |
| Eight-domain representative search coverage | PASS |
| Contradiction lookup coverage | PASS |
| Knowledge-gap lookup coverage | PASS |
| No-result signal coverage | PASS |
| Ranked JSON retrieval validation | PASS |
| Context packet validation | PASS |
| Impact/dependency validation | PASS |
| Runtime feedback logging | Deferred |

## Representative Query Results

| Query | Result count | Top source | Signal |
| --- | ---: | --- | --- |
| `Product MVP budget recommendation` | 3 | `docs/product/PRODUCT_DECISIONS.md` | blocked result with Product gaps/contradictions |
| `UX budget flow screen state` | 3 | `.ai/brain/domains/ux/screen_state_map.md` | blocked result with UX evidence |
| `Design Button component token` | 3 | `.ai/brain/domains/design/source_map.json` | blocked result with Design evidence |
| `Architecture backend service boundary` | 3 | `docs/architecture/ARCHITECTURE.md` | contradiction-heavy Architecture result |
| `Development API map package scripts` | 3 | `.ai/brain/domains/development/source_map.json` | blocked Development result |
| `Testing coverage smoke diff gate` | 3 | `.ai/brain/domains/testing/source_map.json` | blocked Testing result |
| `Operations release rollback certificate` | 3 | `.ai/brain/domains/operations/deployment_runbook.md` | release-readiness warnings |
| `Business KPI monetization hypothesis` | 3 | `docs/epics/epic-2/PHASES.md` | Business KPI evidence with blockers |
| `KC-006 future Architecture services conflict` | 3 | `docs/architecture/ARCHITECTURE.md` | contradiction lookup |
| `KG-IMP-001 backend API provider contracts missing` | 3 | `docs/architecture/ADR-0001-cross-platform-stack.md` | knowledge-gap lookup |
| `qzzxxyyzzppqq` | 0 | `none` | no-result validation signal |

## Known Limits

- Search recall still depends on deterministic local keyword matching and indexed local text.
- Many high-confidence results are intentionally ranked `blocked` because active gaps and contradictions remain visible.
- No-result logging is format-only in Phase 06; automatic runtime logging is deferred. Once a failed query is written into `failed_queries.jsonl`, later search runs may find the log record itself, so validation uses an unlogged random token.
- Metrics do not prove production, release, public, native, or Epic 4 readiness.
