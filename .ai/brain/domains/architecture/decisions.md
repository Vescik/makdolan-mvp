# Architecture Decisions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-decisions` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Records sourced ADRs, inferred implementation decisions, missing rationale, contradictions, and review needs. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## ADR List

| ADR ID | Title | Status | Context | Decision | Consequences | Alternatives considered | Affected services/modules | Affected domains | Date | Owner | Source | Confidence | Open questions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ADR-0001` | Cross-Platform Stack for MVP | proposed; implemented by code | Makdolan needs one MVP app for iOS, Android, and Web. | Use Expo React Native, TypeScript, Expo Router, and React Native Web. | One shared app surface; Expo Web needs responsive testing; advanced native features may require dev builds. | Flutter; Next.js web plus separate mobile app; Capacitor/Ionic. | `package.json`; `app/`; `src/screens/`; `src/ui/` | Architecture; Development; Testing; Operations; Design; UX | 2026-06-23 | Architecture review board | `docs/architecture/ADR-0001-cross-platform-stack.md`; `package.json`; `app/`; `src/` | High | Should the ADR status be updated from `Proposed` to `Accepted` or `Implemented`? |
| `ADR-0002` | MVP Data Sources | proposed; partially implemented | MVP needs restaurant discovery and menu price data with compliance and provenance. | Use controlled seed data first; Google Places for discovery later; user observations later; no production scraping. | Lower legal risk; incomplete coverage; requires confidence/freshness handling. | Production scraping; official APIs/partnerships first; restaurant self-service first. | `src/domain/recommendations/mockRecommendations.ts`; future API/database/provider modules `TBD` | Architecture; Product; Development; Operations; Business | 2026-06-23 | Architecture review board | `docs/architecture/ADR-0002-data-sources.md`; `docs/data/DATA_STRATEGY.md`; `src/domain/recommendations/mockRecommendations.ts` | High | When will Google Places and user-observation services be approved for implementation? |
| `ADR-0003` | MVP Recommendation Engine | proposed; implemented by code | MVP recommendations must be deterministic, explainable, testable, and resilient to incomplete data. | Use deterministic scoring instead of ML for MVP. | Fast implementation, testable ranking, transparent reasons; less personalization until data exists. | ML ranking; AI-first ranking; collaborative filtering. | `src/domain/recommendations/scoring.ts`; `src/domain/recommendations/*.test.ts` | Architecture; Product; Development; Testing; Business | 2026-06-23 | Architecture review board | `docs/architecture/ADR-0003-recommendation-engine.md`; `docs/data/SCORING_MODEL.md`; `src/domain/recommendations/scoring.ts` | High | Should scoring weights be externalized only after product validation? |
| `ARCH-INF-001` | Local-only Sprint 1 architecture | inferred | Current source/config contains no backend, API route, database migration, provider client, auth module, queue, or production deployment service. | Run the Sprint 1 MVP entirely from local Expo app code and TypeScript seed/scoring modules. | Simple local validation; no remote data persistence, monitoring, auth, or API boundary. | Backend API; BaaS; database-backed API; provider integrations. | `app/`; `src/domain/recommendations/`; `src/screens/`; `package.json` | Architecture; Development; Testing; Operations; Product | TBD | Engineering lead | `docs/IMPLEMENTATION_BASELINE.md`; repo inspection; `package.json`; `app/`; `src/` | High | What milestone approves backend/API/database implementation? |
| `ARCH-INF-002` | GitHub workflow gate architecture | inferred | Checked-in workflows define local CI, Codex PR gates, final certification, and release creation, but remote branch protection state is not visible locally. | Treat checked-in workflows as workflow definitions and keep remote enforcement evidence `TBD`. | Local docs can describe gates; release/merge readiness still depends on remote configuration and certification. | No CI; local-only checks; different remote CI provider. | `.github/workflows/`; `scripts/check-phase-certificate.sh`; `docs/epic-branch-policy.md` | Architecture; Operations; Testing; Development | TBD | Operations owner | `.github/workflows/*.yml`; `docs/epic-branch-policy.md`; `docs/local-phase-certification.md` | High | Where should remote branch protection evidence be recorded? |

## Decisions Missing Rationale

| Decision ID | Gap | Source | Confidence | Freshness | Required follow-up |
| --- | --- | --- | --- | --- | --- |
| `ADR-0001` | ADR has strong rationale, but status remains `Proposed` despite implementation evidence. | `docs/architecture/ADR-0001-cross-platform-stack.md`; `package.json` | High | Review soon | Review and update ADR status in a later architecture cleanup. |
| `ADR-0002` | Decision is proposed and only controlled seed data is currently implemented; provider/user-observation timing is not decided. | `docs/architecture/ADR-0002-data-sources.md`; `src/domain/recommendations/mockRecommendations.ts` | High | Current | Keep future services `TBD` until Product/Operations approve implementation. |
| `ARCH-INF-001` | Local-only MVP architecture is inferred from source and implementation baseline rather than recorded as a formal ADR. | `docs/IMPLEMENTATION_BASELINE.md`; repo inspection | High | Current | Consider an ADR when backend implementation planning starts. |

## Code Contradiction Report

| ID | Decision | Evidence | Status | Owner | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| `ARCH-CODE-DRIFT-001` | `ADR-0001` says the stack was not implemented yet in its context section. | `package.json`, `app/`, and `src/` now implement Expo React Native. | Not a blocker; source code supersedes the stale context sentence for current behavior. | Architecture review board | High | Current |
| `ARCH-CODE-DRIFT-002` | `docs/architecture/ARCHITECTURE.md` describes Recommendation API, discovery service, menu data service, price verification service, feedback service, and admin tools. | Repo inspection found no shipped backend/API/database/provider service modules. | Planned architecture only; do not treat as shipped. | Architecture review board | High | Current |
| `ARCH-CODE-DRIFT-003` | `docs/data/DATABASE_MODEL.md` defines conceptual persistent entities. | Repo inspection found no migrations, Prisma schema, database client, backend API, or persistence config. | Future data model only; current source uses TypeScript types and local arrays. | Architecture review board | High | Current |

## Review-Needed ADR List

| ADR ID | Reason | Priority | Review owner | Trigger |
| --- | --- | --- | --- | --- |
| `ADR-0001` | Status should be reconciled with shipped Expo implementation. | Medium | Architecture review board | Before final Epic 2 certification or next architecture cleanup. |
| `ADR-0002` | Provider/user-observation/service timing remains unresolved. | Medium | Architecture review board; Product owner; Operations owner | Before adding Google Places, feedback, observation, or data-ingestion work. |
| `ADR-0003` | Status should be reconciled with shipped deterministic scoring implementation. | Medium | Architecture review board; Quality lead | Before changing ranking weights or adding AI/ML ranking. |
| `ARCH-INF-001` | Local-only Sprint 1 architecture should become a formal ADR if backend planning begins. | Medium | Architecture review board | Before backend/API/database implementation. |

## Agent Usage Notes

- Treat `Proposed` ADR status as document status, not proof that the decision is unimplemented.
- Treat source code and package/config files as current implementation evidence.
- Do not infer backend, database, provider, queue, auth, or monitoring services from future architecture documents.
