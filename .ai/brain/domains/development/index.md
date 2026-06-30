# Development Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Routes repository structure, implementation patterns, code modules, APIs/interfaces, data models, developer workflows, coding standards, and source-aware code-change planning. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Ownership

Owns repository structure, implementation patterns, code modules, APIs/interfaces, local data models, developer workflows, coding standards, build/test commands, and code-change routing.

Does not own product scope approval, architecture decisions, visual design policy, validation policy ownership, production operations, or release approval. Those route to Product, Architecture, Design, Testing, and Operations respectively.

## Artifact Index

| Artifact | Purpose | Status |
| --- | --- | --- |
| `domain.yaml` | Machine-readable Development metadata, sources, entities, relationships, decisions, constraints, rules, dependencies, open questions, and quality gates. | active |
| `index.md` | Human-readable Development entrypoint. | active |
| `source_map.json` | Machine-readable Development source map with source confidence, freshness, conflicts, missing sources, and source-of-truth routing. | active |
| `repository_map.md` / `repository_map.json` | Repository structure, module ownership, folder purposes, dependencies, consumers, test coverage, unclear folders, dead-code candidates, duplicate modules, ownership gaps, and missing READMEs. | active |
| `api_map.md` / `api_map.json` | Route, function, CLI, workflow, and missing backend/event API surfaces with request/response shape, auth, validation, errors, tests, and security concerns. | active |
| `data_model_map.md` / `data_model_map.json` | Shipped TypeScript data models, local seed data, planned future persistence models, and data-model gaps. | active |
| `glossary.md` | Development terms and definitions. | active |
| `decisions.md` | Development decisions, active constraints, and future/TBD decisions. | active |
| `rules.md` | Development rules, coding standards, source rules, and stop conditions. | active |
| `dependency_map.md` | Cross-domain Development dependencies and validation routing. | active |
| `open_questions.md` | Development `TBD` questions and owner routing. | active |
| `validation_report.md` | Development validation status, required checks, and gaps. | active |

## Source Hierarchy

| Rank | Source | Use | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| 1 | `app/`, `src/`, `package.json`, `package-lock.json`, `app.json`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.ts` | Current shipped routes, modules, types, data, dependencies, scripts, and coding standards. | High | Current |
| 2 | `scripts/`, `.github/workflows/`, `.github/CODEOWNERS`, `.github/pull_request_template.md` | Local and remote workflow definitions. | High | Current |
| 3 | `README.md`, `AGENTS.md`, `docs/IMPLEMENTATION_BASELINE.md`, `docs/product/*.md`, `docs/architecture/*.md`, `docs/data/*.md`, `docs/testing/*.md` | Development intent, source constraints, and future planning. | High | Current |
| 4 | Other AI Brain domain files | Cross-domain routing only. | Medium | Current |

## Current Repository Shape

Current Makdolan implementation is a local Expo React Native + TypeScript app with Expo Router routes under `app/`, screen implementations under `src/screens/`, pure recommendation domain logic and local seed data under `src/domain/recommendations/`, shared UI primitives under `src/ui/`, local scripts under `scripts/`, and checked-in GitHub workflow definitions under `.github/workflows/`.

There is no shipped backend/API/database/auth/provider/queue/event-handler service in the repository. Future backend/API/database work is documented as `TBD` planning material.

## Frameworks And Libraries

| Area | Current implementation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| App runtime | Expo React Native with React Native Web. | `package.json`; `app.json` | High | Current |
| Routing | Expo Router route files under `app/`. | `app/`; `package.json` | High | Current |
| Language | TypeScript with strict settings. | `tsconfig.json` | High | Current |
| UI | React Native primitives and local shared components. | `src/ui/`; `src/screens/` | High | Current |
| Recommendation logic | Pure local TypeScript deterministic scoring. | `src/domain/recommendations/`; `docs/architecture/ADR-0003-recommendation-engine.md` | High | Current |
| Tests | Vitest for `src/**/*.test.ts`. | `vitest.config.ts`; `src/**/*.test.ts` | High | Current |
| Lint | ESLint, TypeScript ESLint, React Hooks rules. | `eslint.config.mjs` | High | Current |

## Interfaces And APIs

Current API/interface surfaces are client routes, internal TypeScript functions, npm scripts, local shell/Node scripts, and GitHub workflow triggers. Network APIs are not implemented.

| Surface | Status | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Expo Router routes `/`, `/preferences`, `/results`, `/recommendations/[id]`, `/profile/preferences` | current | `app/`; `src/screens/` | High | Current |
| Recommendation functions and view adapters | current | `src/domain/recommendations/scoring.ts` | High | Current |
| Budget validation and preference parsing/type guards | current | `src/screens/budgetValidation.ts`; `src/domain/recommendations/scoring.ts` | High | Current |
| npm scripts and local scripts | current | `package.json`; `scripts/` | High | Current |
| REST/GraphQL/RPC/backend APIs | `TBD` missing | repo inspection; `docs/architecture/ARCHITECTURE.md` | High | Current |
| Event/queue handlers | `TBD` missing | repo inspection | High | Current |

## Data Models

Shipped data models are TypeScript types and local arrays in `src/domain/recommendations/`. Planned persistence models in `docs/data/DATABASE_MODEL.md` are conceptual until migrations/schema/API contracts exist.

| Model group | Status | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Preference tags, search input, recommendation candidates/results, UI-safe view models | current | `src/domain/recommendations/types.ts`; `scoring.ts` | High | Current |
| Local Rzeszow seed data | current | `src/domain/recommendations/mockRecommendations.ts` | High | Current |
| Budget validation result | current | `src/screens/budgetValidation.ts` | High | Current |
| User, PriceObservation, RecommendationRequest, persisted RecommendationResult, UserFeedback | `TBD` planned | `docs/data/DATABASE_MODEL.md` | Medium | Review soon |

## Coding Standards

| Standard | Evidence | Enforcement |
| --- | --- | --- |
| Use TypeScript strict mode. | `tsconfig.json` | `npm run typecheck` |
| Use ESLint recommended, TypeScript ESLint recommended, and React Hooks rules. | `eslint.config.mjs` | `npm run lint` |
| Keep domain logic testable outside UI. | `docs/IMPLEMENTATION_BASELINE.md`; `src/domain/recommendations/*.test.ts` | Vitest and review |
| Use npm and package-lock. | `package.json`; `package-lock.json`; `AGENTS.md` | local/CI commands |
| Do not commit generated build artifacts. | `AGENTS.md`; ESLint ignores; validation gate | review and diff gate |
| Do not add dependencies, backend, database, CI, release, auth, provider, or script-policy changes without explicit plan and validation. | `AGENTS.md`; Architecture/Operations domains | review and validation gates |

## Stop Conditions

Stop before adding or claiming backend/API/database/auth/provider/queue/event/monitoring, production scraping, dependency changes, package-script changes, CI/release changes, native project generation, or production deployment without explicit scope, Architecture/Product/Testing/Operations review, security/privacy preflight where relevant, rollback notes, and validation evidence.
