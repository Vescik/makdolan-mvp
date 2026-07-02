# Architecture Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-decision-log` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Lists Architecture decisions and status. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Decision | Status | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Use Expo React Native and TypeScript for iOS, Android, and Web MVP. | Implemented; ADR wording needs review | `package.json`, `docs/architecture/ADR-0001-cross-platform-stack.md` | High | Review soon | Current source confirms stack. |
| Use controlled data and deterministic recommendation logic for MVP. | Accepted and implemented | `docs/architecture/ADR-0002-data-sources.md`, `docs/architecture/ADR-0003-recommendation-engine.md`, `src/domain/recommendations/` | High | Current | Core MVP constraint. |
| Backend/database production architecture. | Future/TBD | `docs/architecture/ARCHITECTURE.md`, `docs/data/DATABASE_MODEL.md` | Medium | Review soon | Not current implementation. |
