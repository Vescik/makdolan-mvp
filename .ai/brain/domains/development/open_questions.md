# Development Open Questions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-open-questions` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Tracks unresolved Development questions, owner roles, source evidence, status, and review timing. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Question ID | Question | Why it matters | Owner role | Source | Status | Review timing |
| --- | --- | --- | --- | --- | --- | --- |
| `DEV-Q001` | When should backend/API handlers and contracts be introduced? | Current app has no shipped backend/API; premature contracts could expand scope or create security gaps. | Architecture review board; Engineering lead; Product owner | `api_map.md`; `docs/architecture/ARCHITECTURE.md`; repo inspection | `TBD` | Before backend/API work. |
| `DEV-Q002` | Should route-level smoke/e2e tests be added before release readiness claims? | Current route APIs have unit coverage only through domain/utilities, not automated browser/native route coverage. | Quality lead; Engineering lead | `api_map.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `TBD` | Before release-readiness claims. |
| `DEV-Q003` | Should folder-level README files be added for `app/`, `src/`, `src/screens/`, `src/ui/`, `src/domain/recommendations/`, and `scripts/`? | Major source folders lack local README files; repository map currently carries orientation. | Engineering lead | `repository_map.md`; repo inspection | `TBD` | Before repository scale-up. |
| `DEV-Q004` | What is the approved persistence schema and migration path? | `docs/data/DATABASE_MODEL.md` is conceptual; no migration or ORM schema exists. | Architecture review board; Engineering lead; Operations owner | `data_model_map.md`; `docs/data/DATABASE_MODEL.md` | `TBD` | Before database work. |
| `DEV-Q005` | Should UI-safe recommendation adapters receive dedicated tests? | Adapters hide internal fields; future UI changes could leak source/confidence/scoring data. | Quality lead; Engineering lead; Product owner | `api_map.md`; `data_model_map.md`; `docs/IMPLEMENTATION_BASELINE.md` | `TBD` | Before changing result/detail display. |
| `DEV-Q006` | Should native iOS/Android project or EAS build configuration be introduced? | Current repo has Expo scripts and config but no native project folders or native production build evidence. | Operations owner; Engineering lead | `repository_map.md`; `app.json`; `AGENTS.md` | `TBD` | Before native release readiness. |
