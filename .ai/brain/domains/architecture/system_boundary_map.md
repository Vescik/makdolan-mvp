# Architecture System Boundary Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-system-boundary-map` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Maps current and planned system boundaries, responsibilities, dependencies, trust levels, and security risks. |
| domain | Architecture |
| created | 2026-06-30 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## System Boundary Table

| Boundary ID | Name | Type | Responsibility | Owner | Inputs | Outputs | Dependencies | Consumers | Data handled | Trust level | Security requirements | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ARCH-BOUNDARY-001` | Expo app runtime | application | Runs the cross-platform Makdolan app on Expo iOS, Android, and Web targets. | Engineering lead | User interaction; route state; local bundled data. | Rendered screens and navigation actions. | Expo; React; React Native; Expo Router; React Native Web. | End users; Testing; Operations. | Budget input, location label, selected preference tags, route params, recommendation display data. | Client-trusted only. | Do not store secrets in client; validate user input before use; avoid logging private data. | `package.json`; `app.json`; `app/`; `src/screens/` | High | Current |
| `ARCH-BOUNDARY-002` | Expo Router route shell | application boundary | Defines route stack, route names, titles, and screen handoff files. | Engineering lead | Route paths and params. | Screen component rendering. | `expo-router`; `app/_layout.tsx`; route files. | Screens; UX; Testing. | Route params for budget, preferences, recommendation ID. | Client-trusted only. | Treat params as untrusted client input; validate budget and item lookup failures. | `app/_layout.tsx`; `app/*.tsx`; `app/recommendations/[id].tsx` | High | Current |
| `ARCH-BOUNDARY-003` | Screen layer | module boundary | Implements budget input, preferences, results, details, and local preferences UI. | Engineering lead | Route params; local React state; recommendation domain outputs. | User-facing views and navigation actions. | `src/ui/`; `src/domain/recommendations/`; `expo-router`. | Product; UX; Design; Testing. | Budget text, validation errors, selected tags, recommendation cards/details. | Client-trusted only. | Validate budget; do not expose internal source/confidence/scoring data in MVP UI. | `src/screens/`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| `ARCH-BOUNDARY-004` | Shared UI primitives | module boundary | Provides `AppShell`, `Button`, and text primitives for screen composition. | Design system owner; Engineering lead | React children and simple props. | Styled UI primitives. | React Native primitives. | Screens; Design; UX; Testing. | Display copy and action callbacks. | Client-trusted only. | Preserve accessible labels and avoid secret/private data in UI props. | `src/ui/` | High | Current |
| `ARCH-BOUNDARY-005` | Recommendation domain logic | module boundary | Filters, scores, ranks, and adapts recommendation candidates with deterministic local functions. | Engineering lead | `RecommendationCandidate[]`; `SearchInput`. | `RecommendationResult[]`; fallback; card/detail view models. | Local TypeScript modules; reason chips; tag labels. | Screens; Product; Testing; Business. | Menu item price, confidence, lastVerifiedAt, tags, outlet distance/rating/open status, budget, selected tags. | Internal local domain data. | Keep pure/testable; do not expose hidden reliability fields in MVP cards/details. | `src/domain/recommendations/scoring.ts`; `docs/architecture/ADR-0003-recommendation-engine.md`; `docs/data/SCORING_MODEL.md` | High | Current |
| `ARCH-BOUNDARY-006` | Local seed recommendation dataset | data boundary | Stores controlled Rzeszow MVP brands, outlets, and menu items as local TypeScript arrays. | Engineering lead; Product owner | Checked-in mock data records. | Recommendation candidates for scoring. | Type definitions; scoring module. | Recommendation domain; Product; Testing. | Restaurant brand/outlet/menu item data, prices, source, lastVerifiedAt, confidence. | Trusted only as MVP seed data. | Mark as local mock/seed data; do not claim real-time price accuracy. | `src/domain/recommendations/mockRecommendations.ts`; `docs/IMPLEMENTATION_BASELINE.md`; `docs/data/MENU_SEED_FORMAT.md` | High | Current |
| `ARCH-BOUNDARY-007` | Validation and local tooling | tooling boundary | Provides local typecheck, lint, test, web export, AI Brain index, health, and diff-gate checks. | Quality lead; Operations owner | Source files; package scripts; shell scripts. | Validation evidence and generated AI Brain index files. | npm; TypeScript; ESLint; Vitest; Expo export; AI Brain scripts. | Codex; maintainers; CI. | Source code, docs, generated index metadata. | Developer machine trusted boundary. | Do not leak `.env.local`; record failures; do not commit generated build output. | `package.json`; `scripts/diff-gate.sh`; `.ai/brain/scripts/`; `vitest.config.ts` | High | Current |
| `ARCH-BOUNDARY-008` | GitHub workflow definitions | CI/release boundary | Defines CI, Codex review, epic gate, final certification, release, dependabot, templates, and CODEOWNERS. | Operations owner | Pull requests, pushes, workflow dispatch inputs, repository secrets. | CI verdicts, review artifacts, release artifacts. | GitHub Actions; repository secrets; npm; Codex action. | Operations; Testing; Development. | Source checkout, workflow inputs, secret availability flags, certificates. | Remote CI trust boundary; remote enforcement state `TBD`. | Do not expose secrets; require certificates for epic publication/release; verify remote protection separately. | `.github/workflows/*.yml`; `.github/CODEOWNERS`; `.github/pull_request_template.md` | High | Current |
| `ARCH-BOUNDARY-009` | Backend/API service | planned service | Future API for search, provider discovery, menu data, price observations, feedback, and admin operations. | Architecture review board | `TBD` request contracts. | `TBD` API responses. | Future TypeScript API or BaaS; database; providers. | App runtime; Operations; Testing. | Budget, location, preferences, menu data, feedback, observations. | Not shipped. | Define authentication, authorization, validation, rate limits, privacy, logging, and monitoring before implementation. | `docs/architecture/ARCHITECTURE.md`; `docs/data/DATABASE_MODEL.md` | Medium | Review soon |
| `ARCH-BOUNDARY-010` | Database/persistence | planned database | Future persistence for users, preferences, restaurants, menu items, observations, recommendation requests/results, and feedback. | Architecture review board | `TBD` migrations and writes. | `TBD` persisted records and queries. | Future PostgreSQL/PostGIS or managed equivalent. | Backend/API; analytics; review tools. | Potentially sensitive user/location/feedback/observation data. | Not shipped; future high-risk data boundary. | Minimize precise location retention; validate untrusted submissions; maintain audit history; define retention. | `docs/data/DATABASE_MODEL.md`; `project-context/SECURITY_PRIVACY.md` | Medium | Review soon |
| `ARCH-BOUNDARY-011` | External providers | planned integration | Future Google Places and potential official/partner data source integration. | Architecture review board; Operations owner | Provider requests with location/query data and API keys. | Place metadata, discovery results, ratings/open status, partner/official data. | Provider APIs and secret stores. | Backend/API; data pipeline. | Location/search context and provider metadata. | Not shipped; external trust boundary. | Store API keys in secret manager/env only; monitor costs/terms; do not treat Google Places as menu price source. | `docs/architecture/ADR-0002-data-sources.md`; `docs/data/DATA_STRATEGY.md`; `docs/data/SCRAPING_POLICY.md` | Medium | Review soon |
| `ARCH-BOUNDARY-012` | Authentication/authorization | planned security boundary | Future identity and access control for saved preferences, feedback ownership, admin/review tools, and restaurant self-service. | Architecture review board; Security owner | `TBD` identity credentials and sessions. | Authenticated identity and permissions. | Future auth provider or backend. | Backend/API; app; admin tools. | Email/account data, user preferences, feedback/observations. | Not shipped. | Do not imply accounts/cloud sync before implementation; define least-privilege roles and privacy controls first. | `docs/data/DATABASE_MODEL.md`; `project-context/SECURITY_PRIVACY.md`; `docs/IMPLEMENTATION_BASELINE.md` | Medium | Review soon |

## Dependency Report

| Boundary | Depends on | Dependency type | Risk | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| `ARCH-BOUNDARY-001` | `ARCH-BOUNDARY-002`; `ARCH-BOUNDARY-003`; `ARCH-BOUNDARY-004`; `ARCH-BOUNDARY-005`; `ARCH-BOUNDARY-006` | runtime/module | Client-only architecture can hide future persistence/provider assumptions if not marked. | `package.json`; `app/`; `src/` | High | Current |
| `ARCH-BOUNDARY-003` | `ARCH-BOUNDARY-005` | module | UI can expose hidden reliability fields if Product/Architecture constraints are ignored. | `src/screens/`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| `ARCH-BOUNDARY-005` | `ARCH-BOUNDARY-006` | data/module | Local seed data is bundled and static; no freshness automation. | `src/domain/recommendations/` | High | Current |
| `ARCH-BOUNDARY-009` | `ARCH-BOUNDARY-010`; `ARCH-BOUNDARY-011`; `ARCH-BOUNDARY-012` | planned service | Future service dependencies need security/privacy review before implementation. | `docs/architecture/ARCHITECTURE.md`; `docs/data/DATABASE_MODEL.md` | Medium | Review soon |
| `ARCH-BOUNDARY-008` | `ARCH-BOUNDARY-007`; repository secrets | CI/release | Remote enforcement and secret availability are not proven by local files alone. | `.github/workflows/*.yml` | High | Current |

## Circular Dependency Report

| Finding ID | Finding | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `ARCH-CIRCULAR-001` | No circular runtime module dependency was identified from inspected app, screen, UI, and recommendation imports. | Repo inspection of `app/`, `src/screens/`, `src/ui/`, `src/domain/recommendations/` | Medium | Current |
| `ARCH-CIRCULAR-002` | Planned backend/database/provider/auth dependencies are not implemented, so circular service dependencies cannot be evaluated yet. | `docs/architecture/ARCHITECTURE.md`; repo inspection | High | Current |

## Undocumented Integration Report

| Finding ID | Integration | Status | Risk | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| `ARCH-INT-001` | Google Places | Planned, not shipped | Future provider request/privacy/cost/terms risks. | `docs/architecture/ADR-0002-data-sources.md`; repo inspection | High | Current |
| `ARCH-INT-002` | PostgreSQL/PostGIS or managed database | Planned, not shipped | Future migrations, retention, security, and geospatial data risks. | `docs/architecture/ADR-0001-cross-platform-stack.md`; `docs/data/DATABASE_MODEL.md`; repo inspection | High | Current |
| `ARCH-INT-003` | Authentication provider | Missing/not shipped | Future account and authorization model is undefined. | `docs/data/DATABASE_MODEL.md`; `docs/IMPLEMENTATION_BASELINE.md`; repo inspection | High | Current |
| `ARCH-INT-004` | Production hosting/deployment | Missing/not shipped | No production hosting or native release architecture beyond workflow scaffolding. | `.github/workflows/`; repo inspection | High | Current |

## Security Boundary Risk Report

| Risk ID | Boundary | Risk | Severity | Recommendation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ARCH-SEC-001` | Client route params | Budget, preferences, and IDs arrive through client route params and must be treated as untrusted. | Medium | Keep `validateBudgetInput`, missing-ID handling, and defensive parsing; add validation before any API persistence. | `app/`; `src/screens/`; `src/screens/budgetValidation.ts` | High | Current |
| `ARCH-SEC-002` | Local seed reliability fields | Price source, lastVerifiedAt, confidence, and score breakdown are internal system data. | Medium | Keep hidden from MVP UI unless Product changes scope. | `docs/IMPLEMENTATION_BASELINE.md`; `src/domain/recommendations/types.ts`; `src/screens/` | High | Current |
| `ARCH-SEC-003` | Future location/provider flow | Precise location and provider API keys introduce privacy and secret-management risks. | High | Require security preflight, env/secret storage, logging policy, and retention limits before implementation. | `project-context/SECURITY_PRIVACY.md`; `docs/architecture/ARCHITECTURE.md` | High | Current |
| `ARCH-SEC-004` | Future user observations/feedback | User-submitted data is untrusted and can be abusive, wrong, or sensitive. | High | Add validation, rate limiting, moderation, audit history, and privacy review before implementation. | `docs/data/PRICE_VERIFICATION_PROCESS.md`; `docs/data/DATABASE_MODEL.md` | High | Current |
