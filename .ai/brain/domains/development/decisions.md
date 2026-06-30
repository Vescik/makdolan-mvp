# Development Decisions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-decisions` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Records Development implementation decisions and decision gaps. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Decision ID | Decision | Status | Rationale | Affected areas | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `DEV-DEC-001` | Use npm with `package-lock.json`. | active | Repo has `package.json` scripts and `package-lock.json`; AGENTS.md instructs npm. | Dependencies, CI, local validation | `package.json`; `package-lock.json`; `AGENTS.md` | High | Current |
| `DEV-DEC-002` | Use Expo React Native, Expo Router, React Native Web, and TypeScript for current app implementation. | active | Current source/config implement selected cross-platform stack. | `app/`, `src/`, `app.json`, `package.json` | `package.json`; `app.json`; `docs/architecture/ADR-0001-cross-platform-stack.md` | High | Current |
| `DEV-DEC-003` | Keep recommendation logic local, deterministic, and testable outside UI for MVP. | active | Implementation baseline and ADR-0003 require local deterministic recommendation logic; source implements it under `src/domain/recommendations/`. | Recommendation module, screens, tests | `docs/IMPLEMENTATION_BASELINE.md`; `docs/architecture/ADR-0003-recommendation-engine.md`; `src/domain/recommendations/` | High | Current |
| `DEV-DEC-004` | Use local TypeScript seed data as current data source. | active | Sprint 1 baseline excludes backend/provider/database; source uses local arrays. | Data model, scoring, screens | `src/domain/recommendations/mockRecommendations.ts`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| `DEV-DEC-005` | Treat backend/API/database/auth/provider/event-handler implementation as `TBD`. | active | No source files or config implement those services. | Future APIs, persistence, operations, testing | repo inspection; `docs/architecture/ARCHITECTURE.md`; `docs/data/DATABASE_MODEL.md` | High | Current |
| `DEV-DEC-006` | Use Vitest for current unit tests. | active | Test config includes `src/**/*.test.ts`; package script runs Vitest. | Testing and validation | `vitest.config.ts`; `package.json`; `src/**/*.test.ts` | High | Current |

## Missing Rationale Or Review Needed

| Finding ID | Decision | Gap | Recommendation |
| --- | --- | --- | --- |
| `DEV-DEC-GAP-001` | Route smoke/e2e testing not implemented. | Current route APIs are documented and manually smoke-testable, but no route/e2e runner exists. | Testing domain should decide when to add route smoke automation. |
| `DEV-DEC-GAP-002` | Future backend/API contract timing unknown. | Planning docs describe future services, but no approved implementation milestone is recorded here. | Product and Architecture should approve before Development implements. |
