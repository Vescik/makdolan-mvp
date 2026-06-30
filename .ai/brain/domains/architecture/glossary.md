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
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Expo React Native | Current cross-platform app stack used for iOS, Android, and Web MVP delivery. | `package.json`; `docs/architecture/ADR-0001-cross-platform-stack.md` | High | Current |
| Expo Router | File-based route system under `app/` that maps routes to screen components. | `package.json`; `app/` | High | Current |
| React Native Web | Web target used through Expo for the shared React Native app. | `package.json`; `docs/architecture/ADR-0001-cross-platform-stack.md` | High | Current |
| Deterministic recommendation engine | Local pure TypeScript scoring flow that ranks candidates without AI/ML or network dependency. | `src/domain/recommendations/scoring.ts`; `docs/architecture/ADR-0003-recommendation-engine.md` | High | Current |
| Local seed dataset | Checked-in TypeScript arrays for Rzeszow MVP restaurants, outlets, and menu items. | `src/domain/recommendations/mockRecommendations.ts`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| System boundary | A responsibility and trust boundary such as app runtime, route shell, domain logic, local seed data, CI workflows, or planned services. | `system_boundary_map.md` | High | Current |
| Data flow | Movement/transformation of data between screens, route params, domain logic, local seed data, validation tooling, or future services. | `data_flow_map.md` | High | Current |
| Future backend/API | Planned service architecture described in docs but not shipped in source. | `docs/architecture/ARCHITECTURE.md`; `system_boundary_map.md` | Medium | Review soon |
| Future database/persistence | Conceptual persistent model for users, preferences, restaurants, menu items, observations, requests/results, and feedback; not a migration. | `docs/data/DATABASE_MODEL.md`; `data_flow_map.md` | Medium | Review soon |
| External provider boundary | Future Google Places or approved partner/official API integration with secret, privacy, cost, and terms risks. | `docs/architecture/ADR-0002-data-sources.md`; `architecture_risk_report.md` | Medium | Review soon |
| Architecture/code drift | A mismatch where docs describe a future or outdated state while source/config show current behavior. | `decisions.md`; `architecture_risk_report.md` | High | Current |
| Hidden dependency | A planned or implied dependency that is not implemented, contracted, validated, or owned yet. | `architecture_risk_report.md` | High | Current |
