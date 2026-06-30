# Architecture Risk Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-risk-report` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Records architecture/code drift, hidden dependencies, unclear ownership, security risks, scalability risks, and required follow-up. |
| domain | Architecture |
| created | 2026-06-30 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Risk Table

| Risk ID | Risk | Type | Severity | Current evidence | Impact | Recommendation | Owner domain | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ARCH-RISK-001` | ADR statuses remain `Proposed` while some decisions are implemented in source. | Architecture/code drift | Medium | Expo stack and deterministic scoring are implemented, but ADR-0001 and ADR-0003 status fields remain `Proposed`. | Agents may treat implemented decisions as still undecided. | Review ADR statuses in a focused architecture cleanup. | Architecture | `docs/architecture/ADR-0001-cross-platform-stack.md`; `docs/architecture/ADR-0003-recommendation-engine.md`; `package.json`; `src/domain/recommendations/scoring.ts` | High | Current |
| `ARCH-RISK-002` | Future architecture docs can be mistaken for shipped services. | Architecture/code drift | High | `docs/architecture/ARCHITECTURE.md` lists API and services, but repo has local-only app and no backend/API/database modules. | Future agents may plan against nonexistent services or bypass missing validation/security work. | Keep current-vs-future boundary explicit in Architecture artifacts. | Architecture; Development | `docs/architecture/ARCHITECTURE.md`; repo inspection | High | Current |
| `ARCH-RISK-003` | Backend/API/database/auth contracts are missing. | Hidden dependency | High | No shipped backend/API/database/auth implementation found. | Any remote data or persistence work would lack contract, migration, validation, privacy, and rollback coverage. | Require explicit architecture plan, security preflight, and validation profile before implementation. | Architecture; Operations; Testing | `docs/data/DATABASE_MODEL.md`; repo inspection | High | Current |
| `ARCH-RISK-004` | Client route params are the current handoff between screens. | Security/privacy | Medium | Budget, preferences, and recommendation ID flow through Expo Router params. | Malformed params can affect UI state; future analytics/persistence could turn local data into privacy data. | Continue validation/parsing; define API contracts before persistence. | Architecture; Development; Testing | `app/`; `src/screens/`; `src/domain/recommendations/scoring.ts` | High | Current |
| `ARCH-RISK-005` | Local seed data has no automated freshness or provider sync. | Data quality/scalability | Medium | Mock recommendations are checked in as TypeScript arrays. | Stale prices can reduce recommendation quality if used beyond local MVP. | Keep MVP copy honest; add freshness/review process before production data expansion. | Product; Architecture; Operations | `src/domain/recommendations/mockRecommendations.ts`; `docs/data/PRICE_VERIFICATION_PROCESS.md` | High | Current |
| `ARCH-RISK-006` | Future user observations are untrusted input. | Security/privacy | High | Data docs describe future observations and feedback, but no implementation exists. | Abuse, incorrect prices, private data in notes, and moderation burden. | Add validation, rate limiting, moderation, audit, and retention controls before implementation. | Architecture; Operations; Testing | `docs/data/PRICE_VERIFICATION_PROCESS.md`; `project-context/SECURITY_PRIVACY.md` | High | Current |
| `ARCH-RISK-007` | Future provider integration introduces API key, cost, and privacy risks. | Security/operations | High | Google Places is planned but not shipped. | Secret leakage, provider terms violations, cost spikes, precise-location handling risk. | Require env/secret storage, provider terms review, logging policy, and monitoring before implementation. | Architecture; Operations | `docs/architecture/ADR-0002-data-sources.md`; `docs/data/SCRAPING_POLICY.md` | High | Current |
| `ARCH-RISK-008` | Native production release architecture is not proven. | Release/scalability | Medium | Expo start scripts and web export exist; no native project folders or EAS release config found. | Mobile release readiness cannot be claimed from source inspection alone. | Add EAS/native release path and smoke evidence before mobile production release. | Operations; Testing; Architecture | `package.json`; `app.json`; repo inspection | High | Current |
| `ARCH-RISK-009` | Runtime monitoring/observability is missing. | Operations/scalability | Medium | No production monitoring, analytics, logging, or hosting config found. | Production incidents and data-quality issues would lack signals. | Define monitoring only after privacy/product approval and production architecture exists. | Operations; Architecture | repo inspection; `.github/workflows/` | High | Current |

## Architecture/Code Drift Report

| Drift ID | Drift | Handling |
| --- | --- | --- |
| `ARCH-DRIFT-001` | ADR-0001/ADR-0003 statuses are `Proposed` while source implements the stack and deterministic scorer. | Keep visible; source code is current behavior, ADRs are rationale/status needing review. |
| `ARCH-DRIFT-002` | High-level architecture services are future target architecture, not source implementation. | Keep services marked planned or `TBD` until source/config exists. |
| `ARCH-DRIFT-003` | Conceptual database model is implementation-ready planning, not a migration/schema. | Keep database persistence marked `TBD` until migration/source exists. |

## Hidden Dependency Report

| Dependency | Status | Risk | Required owner review |
| --- | --- | --- | --- |
| Backend/API service for provider/user-observation flows | `TBD` | Future flows depend on a service boundary that is not defined. | Architecture; Product; Operations; Testing |
| Database/persistence for RecommendationRequest/Result and feedback | `TBD` | Persistence affects privacy, rollback, migrations, and monitoring. | Architecture; Operations; Testing |
| Provider secrets and API terms | `TBD` | Requires secret storage and terms/cost monitoring. | Operations; Architecture; Security |
| Authentication/authorization | `TBD` | Needed before saved preferences, feedback ownership, admin, or self-service. | Architecture; Security; Product |

## Agent Usage Notes

- Treat this report as a risk register for architecture planning, not as proof of shipped defects.
- Do not implement backend, database, auth, provider integration, monitoring, or native release architecture from this report without a follow-up implementation prompt and approval.
