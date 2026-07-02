# Architecture Source Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-source-map` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Maps Architecture sources by authority, confidence, and freshness. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Source | Class | Use | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `docs/architecture/ADR-0001-cross-platform-stack.md` | canonical ADR | Stack rationale. | High | Review soon |
| `docs/architecture/ADR-0002-data-sources.md` | canonical ADR | Data-source strategy. | High | Current |
| `docs/architecture/ADR-0003-recommendation-engine.md` | canonical ADR | Deterministic recommendation decision. | High | Current |
| `docs/architecture/ARCHITECTURE.md` | canonical | Current shipped MVP architecture plus explicit future target architecture separation. | High | Current |
| `docs/data/*.md` | canonical | Data, scoring, seed, scraping, database constraints. | High | Current |
| `package.json`, `app/`, `src/` | source code/config | Current implemented architecture. | High | Current |

## Missing Sources

| Missing source | Impact | Status | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Shipped backend/API contract | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Database migration/schema for production persistence | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Google Places/provider integration contract | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Authentication and authorization architecture | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Production monitoring/logging/observability configuration | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Native production release or EAS build architecture | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
