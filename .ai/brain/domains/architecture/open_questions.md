# Architecture Open Questions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-open-questions` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Tracks unresolved Architecture questions, owner roles, source evidence, status, and review timing. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Question ID | Question | Why it matters | Owner role | Source | Status | Review timing |
| --- | --- | --- | --- | --- | --- | --- |
| `ARCH-Q001` | Should ADR-0001 and ADR-0003 be updated from `Proposed` to `Accepted` or `Implemented`? | Source code implements the stack and deterministic scoring, but ADR status remains proposed. | Architecture review board | `decisions.md`; `docs/architecture/ADR-0001-cross-platform-stack.md`; `docs/architecture/ADR-0003-recommendation-engine.md`; `package.json`; `src/domain/recommendations/scoring.ts` | `TBD` | Next architecture cleanup. |
| `ARCH-Q002` | What milestone approves backend/API/database implementation? | Current architecture is local-only; future persistence/provider work needs scope, contracts, security, and rollback planning. | Architecture review board; Product owner; Operations owner | `system_boundary_map.md`; `data_flow_map.md`; `docs/IMPLEMENTATION_BASELINE.md`; `docs/data/DATABASE_MODEL.md` | `TBD` | Before backend/API/database work. |
| `ARCH-Q003` | Where should remote branch protection and production release architecture evidence be recorded? | Local workflow files do not prove remote enforcement, native production release readiness, or hosting configuration. | Operations owner; Architecture review board | `.github/workflows/`; `architecture_risk_report.md`; `docs/epic-branch-policy.md` | `TBD` | Before PR publication/release readiness claims. |
| `ARCH-Q004` | What authentication/authorization model will govern saved preferences, feedback, admin/review tools, and restaurant self-service? | Future user data and admin flows need identity, permission, privacy, and abuse controls. | Architecture review board; Security owner; Product owner | `docs/data/DATABASE_MODEL.md`; `project-context/SECURITY_PRIVACY.md`; `system_boundary_map.md` | `TBD` | Before auth, feedback, admin, or restaurant self-service work. |
| `ARCH-Q005` | What provider abstraction and monitoring are required before Google Places or partner APIs are implemented? | Provider integration introduces API key, cost, provider terms, availability, and location privacy risks. | Architecture review board; Operations owner | `docs/architecture/ADR-0002-data-sources.md`; `docs/data/DATA_STRATEGY.md`; `architecture_risk_report.md` | `TBD` | Before provider integration. |
| `ARCH-Q006` | What production monitoring/logging policy is acceptable for recommendation, provider, feedback, and observation flows? | Current app has no production monitoring; future logs can expose budget, location, preferences, or observation data. | Operations owner; Security owner; Architecture review board | `data_flow_map.md`; `project-context/SECURITY_PRIVACY.md` | `TBD` | Before production backend or analytics work. |
