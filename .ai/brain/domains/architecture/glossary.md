# Architecture Glossary

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-glossary` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Defines Architecture-domain terms for agents. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Expo React Native | Current cross-platform app stack. | `package.json`, `docs/architecture/ADR-0001-cross-platform-stack.md` | High | Current |
| Expo Router | Route system used by `app/` files. | `package.json`, `app/` | High | Current |
| Deterministic recommendation engine | Local scoring code that ranks candidates without an AI model. | `src/domain/recommendations/scoring.ts`, `docs/architecture/ADR-0003-recommendation-engine.md` | High | Current |
| Future backend | API/database/service architecture described in docs but not implemented. | `docs/architecture/ARCHITECTURE.md`, `docs/data/DATABASE_MODEL.md` | Medium | Review soon |
