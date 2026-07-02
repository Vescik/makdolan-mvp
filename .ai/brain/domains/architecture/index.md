# Architecture Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Routes architecture decisions, current-vs-future boundaries, system boundaries, data flows, integration points, risks, and technical constraints. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Ownership

Owns stack decisions, ADR routing, current architecture map, future architecture boundaries, service/module boundaries, data-flow knowledge, integration points, and technical constraints.

Does not own product prioritization, UX research conclusions, visual design policy, implementation ownership, testing evidence, operational release approval, or business strategy.

## Artifact Index

| Artifact | Purpose | Status |
| --- | --- | --- |
| `domain.yaml` | Machine-readable Architecture metadata, source rules, entities, relationships, decisions, dependencies, open questions, and quality gates. | active |
| `index.md` | Human-readable Architecture entrypoint. | active |
| `source_map.json` | Machine-readable Architecture source map with confidence, freshness, conflicts, missing sources, and source-of-truth routing. | active |
| `decisions.md` | ADR list, inferred decisions, missing rationale, code drift, and review-needed ADRs. | active |
| `system_boundary_map.md` / `system_boundary_map.json` | Current and planned system boundaries, responsibilities, dependencies, consumers, trust levels, and security risks. | active |
| `data_flow_map.md` / `data_flow_map.json` | Current and planned data flows, sensitive data, validation gaps, monitoring gaps, and failure handling. | active |
| `architecture_risk_report.md` / `architecture_risk_report.json` | Architecture/code drift, hidden dependencies, unclear ownership, security risks, scalability risks, and follow-up. | active |
| `glossary.md` | Architecture terms and definitions. | active |
| `rules.md` | Architecture operating rules and stop conditions. | active |
| `dependency_map.md` | Cross-domain dependencies and validation routing. | active |
| `open_questions.md` | Architecture `TBD` decisions and owner routing. | active |
| `validation_report.md` | Validation status, required checks, and future validation requirements. | active |

## Source Hierarchy

| Rank | Source | Use | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| 1 | `package.json`, `app.json`, `app/`, `src/` | Current shipped architecture, dependencies, routes, modules, and local data/scoring behavior. | High | Current |
| 2 | `docs/architecture/ADR-*.md` | Architecture decision rationale and intended stack/data/scoring decisions. | High | Current or Review soon |
| 3 | `docs/data/*.md` | Future data model, scoring rules, seed format, price verification, and scraping constraints. | High | Current |
| 4 | `.github/workflows/*.yml`, scripts, AI Brain governance | Validation, publication, CI, and release architecture. | High | Current |
| 5 | `project-context/*.md`, `knowledge-base/architecture.md` | Supporting/historical context only. | Medium | Review soon |

## System Overview

Current Makdolan architecture is a local Expo React Native + TypeScript application using Expo Router and React Native Web. The shipped MVP flow uses route params and local React state across Budget, Preferences, Results, Details, and local Profile Preferences screens. Recommendation logic is pure TypeScript under `src/domain/recommendations/` and consumes checked-in Rzeszow seed/mock data.

Backend/API/database/provider/auth/queue/monitoring architecture is not shipped. Those areas are planned or `TBD` and must not be treated as available services.

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Current implementation is Expo React Native with TypeScript, Expo Router, React Native Web, Vitest, ESLint, and npm. | `package.json`, `app.json`, `app/`, `src/` | High | Current |
| Current recommendation path is local deterministic logic over controlled mock/seed data. | `src/domain/recommendations/`, `docs/architecture/ADR-0003-recommendation-engine.md`, `docs/data/SCORING_MODEL.md` | High | Current |
| Current app has no shipped backend/API/database/auth/provider/queue service. | Repo inspection; `docs/IMPLEMENTATION_BASELINE.md`; `.ai/brain/domains/architecture/system_boundary_map.md` | High | Current |
| Future provider, database, user-observation, feedback, and admin services are documented planning concepts, not source implementation. | `docs/architecture/ARCHITECTURE.md`, `docs/data/*.md`, repo inspection | High | Current |
| No native `ios/` or `android/` project folders are present in the repository root. | Repo inspection; `package.json` | High | Current |

## Services And Modules

| Service/module | Status | Responsibility | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Expo app runtime | current | Cross-platform client runtime and app shell. | `package.json`; `app.json`; `app/` | High | Current |
| Expo Router route shell | current | Route stack and screen mapping. | `app/_layout.tsx`; route files in `app/` | High | Current |
| Screen layer | current | Budget, preferences, results, details, and local preferences UI. | `src/screens/` | High | Current |
| Shared UI primitives | current | App shell, button, and text primitives. | `src/ui/` | High | Current |
| Recommendation domain logic | current | Local deterministic filtering, scoring, ranking, and view adapters. | `src/domain/recommendations/` | High | Current |
| Local seed dataset | current | Rzeszow MVP brands, outlets, menu items, prices, source/freshness/confidence. | `src/domain/recommendations/mockRecommendations.ts` | High | Current |
| Backend/API service | `TBD` planned | Future search, provider, feedback, observations, and admin API boundary. | `docs/architecture/ARCHITECTURE.md`; `docs/data/DATABASE_MODEL.md` | Medium | Review soon |
| Database/persistence | `TBD` planned | Future users, preferences, restaurants, menu items, observations, requests/results, feedback. | `docs/data/DATABASE_MODEL.md` | Medium | Review soon |
| External providers | `TBD` planned | Future Google Places and approved official/partner data. | `docs/architecture/ADR-0002-data-sources.md`; `docs/data/DATA_STRATEGY.md` | Medium | Review soon |
| Authentication/authorization | `TBD` planned | Future saved preferences, feedback ownership, admin/review tools, restaurant self-service. | `docs/data/DATABASE_MODEL.md`; `project-context/SECURITY_PRIVACY.md` | Medium | Review soon |

## Data Flows

| Flow | Status | Summary | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Budget entry to preferences | current | Budget is validated, normalized, and passed through route params with Rzeszow label. | `data_flow_map.md`; `src/screens/HomeBudgetScreen.tsx` | High | Current |
| Preferences to results | current | Selected preference tags are joined into a route param and parsed on results. | `data_flow_map.md`; `src/screens/PreferencesScreen.tsx` | High | Current |
| Results recommendation computation | current | Results screen validates budget, parses tags, scores local candidates, and renders cards. | `data_flow_map.md`; `src/screens/RecommendationResultsScreen.tsx` | High | Current |
| Details lookup | current | Details screen finds a local candidate by ID, scores it, and renders details or not-found state. | `data_flow_map.md`; `src/screens/RecommendationDetailsScreen.tsx` | High | Current |
| Future provider discovery | `TBD` planned | Provider request/response, caching, cost, privacy, and monitoring are not implemented. | `docs/architecture/ADR-0002-data-sources.md`; `data_flow_map.md` | Medium | Review soon |
| Future user observation and persistence | `TBD` planned | Validation, auth, moderation, audit, persistence, and monitoring are not implemented. | `docs/data/PRICE_VERIFICATION_PROCESS.md`; `data_flow_map.md` | Medium | Review soon |

## Architecture Decisions

| Decision | Status | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Use Expo React Native and TypeScript for iOS, Android, and Web MVP. | proposed ADR; implemented by code | `docs/architecture/ADR-0001-cross-platform-stack.md`; `package.json`; `app/`; `src/` | High | Review soon |
| Use layered data strategy with controlled seed data first and no production scraping. | proposed ADR; partially implemented | `docs/architecture/ADR-0002-data-sources.md`; `src/domain/recommendations/mockRecommendations.ts` | High | Current |
| Use deterministic recommendation engine instead of ML for MVP. | proposed ADR; implemented by code | `docs/architecture/ADR-0003-recommendation-engine.md`; `src/domain/recommendations/scoring.ts` | High | Current |
| Keep Sprint 1 local-only without backend/API/database. | inferred | `docs/IMPLEMENTATION_BASELINE.md`; repo inspection | High | Current |

## Security And Scalability Risks

| Risk | Severity | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Future provider integration introduces API key, cost, and privacy risks. | High | `architecture_risk_report.md`; `docs/architecture/ADR-0002-data-sources.md` | High | Current |
| Future user observations are untrusted input requiring validation, rate limiting, moderation, audit, and retention controls. | High | `architecture_risk_report.md`; `docs/data/PRICE_VERIFICATION_PROCESS.md` | High | Current |
| Future backend/API/database/auth contracts are missing. | High | `architecture_risk_report.md`; repo inspection | High | Current |
| Runtime monitoring/observability is missing for production. | Medium | `architecture_risk_report.md`; repo inspection | High | Current |
| Native production release architecture is not proven. | Medium | `architecture_risk_report.md`; `package.json`; `app.json`; repo inspection | High | Current |

## Stop Conditions

Stop before adding backend services, database migrations, auth, payment, provider calls, production scraping, queues, monitoring, deployment, remote retrieval, MCP, embeddings, or vector search without approved scope, security review, rollback plan, and validation profile.
