# Development Glossary

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-glossary` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Defines Development-domain terms for agents. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Expo Router route layer | Route files under `app/` that map URLs/routes to screen components. | `app/`; `repository_map.md` | High | Current |
| Screen layer | React Native screens under `src/screens/` that implement user-facing behavior and route-param handling. | `src/screens/`; `api_map.md` | High | Current |
| Recommendation domain module | Pure TypeScript recommendation logic, types, seed data, reason chips, tag labels, and tests under `src/domain/recommendations/`. | `src/domain/recommendations/`; `data_model_map.md` | High | Current |
| UI-safe view model | Adapter output used by screens that hides internal source/confidence/scoring fields from MVP UI. | `src/domain/recommendations/types.ts`; `scoring.ts`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| Local seed data | Checked-in TypeScript recommendation candidates for controlled Rzeszow MVP data. | `mockRecommendations.ts`; `docs/data/MENU_SEED_FORMAT.md` | High | Current |
| Route API | Client route surface and query-param contract exposed through Expo Router. | `app/`; `api_map.md` | High | Current |
| Internal function API | Exported TypeScript function/type surface consumed within the app. | `src/domain/recommendations/`; `src/screens/`; `api_map.md` | High | Current |
| CLI API | npm or script command surface used by developers, Codex, hooks, or CI. | `package.json`; `scripts/`; `api_map.md` | High | Current |
| Planned backend API | Future REST/GraphQL/RPC/service contract documented as `TBD`; no source implementation exists. | `api_map.md`; `docs/architecture/ARCHITECTURE.md` | High | Current |
| Conceptual persistence model | Future database entity described in docs but not implemented as a migration/schema. | `docs/data/DATABASE_MODEL.md`; `data_model_map.md` | Medium | Review soon |
| Diff gate | Local validation script that runs diff hygiene and app checks for package projects. | `scripts/diff-gate.sh` | High | Current |
