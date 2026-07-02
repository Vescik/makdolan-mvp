# Development Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-rules` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Defines Development source rules, coding standards, implementation boundaries, validation methods, and checker review expectations. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Rule Source Policy

- Prefer explicit config and docs over inferred style.
- Mark inferred rules when they come from repeated code layout or implementation patterns rather than a config file.
- Do not treat future planning docs as shipped implementation.
- Every Development coding rule must include source evidence, confidence, enforcement level, and validation method.

## Source And Boundary Rules

| Rule ID | Rule | Rationale | Examples | Source | Confidence | Enforcement level | Validation method |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `DEV-RULE-001` | Prefer actual source/config over stale docs for shipped implementation details. | Prevents agents from treating planning or generated summaries as implemented behavior. | Use `src/domain/recommendations/scoring.ts` for shipped scoring behavior; use `docs/data/DATABASE_MODEL.md` only for planned persistence. | `AGENTS.md`; `source_map.json`; `api_map.md`; `data_model_map.md` | High | required | Review cited source files before editing; checker rejects unsupported implementation claims. |
| `DEV-RULE-002` | Use `package.json` and `package-lock.json` for package manager, dependency, and script claims. | Keeps install, validation, and dependency guidance aligned with the actual Node project. | Use `npm run lint`, not an inferred Yarn or pnpm command. | `package.json`; `package-lock.json`; `AGENTS.md` | High | required | `npm run typecheck`; `npm run lint`; package-lock presence check during review. |
| `DEV-RULE-003` | Use `app/` for route surface and `src/screens/` for screen behavior. | Separates Expo Router entrypoints from screen implementation modules. | `app/results.tsx` routes to `RecommendationResultsScreen`; screen logic lives under `src/screens/`. | `app/`; `src/screens/`; `repository_map.md`; `api_map.md` | High | required | Repo inspection; route-to-screen review; `npm run typecheck`. |
| `DEV-RULE-004` | Use `src/domain/recommendations/` for shipped recommendation types, local seed data, scoring, reason chips, tag labels, and tests. | Keeps deterministic domain logic testable outside UI. | Add scoring changes near `scoring.ts` and matching `scoring.test.ts`; keep recommendation types in `types.ts`. | `src/domain/recommendations/`; `docs/IMPLEMENTATION_BASELINE.md`; `data_model_map.md` | High | required | `npm test`; `npm run typecheck`; checker confirms no UI-only domain logic drift. |
| `DEV-RULE-005` | Keep backend, database, auth, provider, event, queue, and production monitoring surfaces marked `TBD` until source files and contracts exist. | Avoids false certainty about unimplemented infrastructure. | REST/GraphQL/RPC APIs, migrations, ORM models, queues, and Google Places calls stay missing/planned until implemented. | `api_map.md`; `data_model_map.md`; repo inspection; `docs/IMPLEMENTATION_BASELINE.md` | High | required | Repo inspection; `rg` for actual source files; checker rejects invented modules. |
| `DEV-RULE-006` | Do not expose internal source, confidence, freshness, source URL, or scoring breakdown fields in MVP UI without Product approval. | Preserves current user-facing scope and avoids misleading reliability claims. | Result cards show estimated price and simple tags; they do not show `confidence`, `sourceUrl`, or `scoreBreakdown`. | `docs/IMPLEMENTATION_BASELINE.md`; `src/domain/recommendations/scoring.ts`; `data_model_map.md` | High | required | Adapter review; UI diff review; targeted tests when result/detail display changes. |
| `DEV-RULE-007` | Run the smallest relevant validation profile, and use `bash scripts/diff-gate.sh` for meaningful domain/source changes. | Keeps completion tied to evidence instead of unchecked edits. | Docs-only AI Brain updates run `npm run brain:index`, `npm run brain:health`, and diff hygiene; broad changes run diff gate. | `AGENTS.md`; `.ai/brain/governance/validation-profiles.md`; `scripts/diff-gate.sh`; `validation_report.md` | High | required | Record command, result, and key output in validation report or final response. |
| `DEV-RULE-008` | Do not add dependencies, alter scripts/CI/release, generate native projects, or add services without explicit scope and cross-domain review. | These changes affect Architecture, Testing, Operations, release readiness, and security/privacy. | New packages, EAS/native folders, workflow edits, provider calls, or backend services require explicit approval and validation. | `AGENTS.md`; `docs/epic-branch-policy.md`; Architecture and Operations domains | High | required | Diff review; package/workflow inspection; required validation and rollback notes. |

## Coding Standards Table

| Rule ID | Category | Rule | Rationale | Examples | Source | Confidence | Enforcement level | Validation method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `DEV-CODE-001` | TypeScript | Keep TypeScript strict mode enabled, including `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`. | Strict typing catches undefined access and optional-property drift before runtime. | Check indexed values with guards; do not rely on implicit optional property widening. | `tsconfig.json` | High | required | `npm run typecheck` |
| `DEV-CODE-002` | Linting | Follow ESLint recommended, TypeScript ESLint recommended, React Hooks rules, and unused-variable checks with underscore exceptions. | Configured lint rules catch common correctness issues and hook misuse. | Prefix intentionally unused parameters or variables with `_`; do not suppress hook dependency rules without review. | `eslint.config.mjs` | High | required | `npm run lint` |
| `DEV-CODE-003` | Naming conventions | Use PascalCase for React screen/component modules and exported component functions; use camelCase for functions, variables, and local modules; keep route filenames aligned with Expo Router path semantics. | This matches current source naming and makes route/screen/component discovery predictable. | `RecommendationResultsScreen.tsx`, `ProfilePreferencesScreen.tsx`, `scoreRecommendations`, `budgetValidation.ts`, `app/recommendations/[id].tsx`. | Inferred from `app/`, `src/screens/`, `src/ui/`, `src/domain/recommendations/` | Medium | recommended | Code review; `npm run typecheck`; route/file inspection. |
| `DEV-CODE-004` | Folder conventions | Put route entrypoints in `app/`, screen modules in `src/screens/`, shared UI primitives in `src/ui/`, pure recommendation domain logic in `src/domain/recommendations/`, scripts in `scripts/`, and tests beside source as `*.test.ts`. | The current repository uses this separation to keep route wiring, UI behavior, pure logic, and tooling easy to inspect. | Add recommendation scoring helpers under `src/domain/recommendations/`; add a matching `*.test.ts`; avoid placing domain scoring in route files. | `app/`; `src/`; `vitest.config.ts`; `repository_map.md` | High | required | Repo inspection; `npm test`; `npm run typecheck`; checker review. |
| `DEV-CODE-005` | Component conventions | Keep screen components in `src/screens/` and compose shared primitives from `src/ui/`; avoid moving product logic into route wrappers. | Maintains clear route-to-screen boundaries and keeps UI primitives reusable across iOS, Android, and Web. | Route files export imported screens; screens compose `AppShell`, `Button`, and `ScreenText`. | `app/`; `src/screens/`; `src/ui/`; `docs/IMPLEMENTATION_BASELINE.md` | High | recommended | Code review; route-to-screen inspection; `npm run typecheck`. |
| `DEV-CODE-006` | Domain logic | Keep deterministic recommendation logic pure and testable outside UI. | Product ranking behavior must be reproducible, debuggable, and covered by unit tests. | `scoreRecommendations`, `scoreCandidate`, `getRecommendationResponse`, reason chips, tag labels, and validation helpers stay independent from React components. | `docs/architecture/ADR-0003-recommendation-engine.md`; `docs/IMPLEMENTATION_BASELINE.md`; `src/domain/recommendations/*.test.ts` | High | required | `npm test`; code review for UI/domain separation. |
| `DEV-CODE-007` | API conventions | Treat current APIs as Expo routes, internal TypeScript functions, npm scripts, local scripts, and workflow triggers; keep backend REST/GraphQL/RPC/event APIs marked `TBD` until implemented. | Prevents future agents from assuming network contracts exist. | `DEV-API-018` and `DEV-API-019` remain missing until backend/event source exists. | `api_map.md`; `package.json`; `app/`; `scripts/`; `.github/workflows/` | High | required | API map review; repo inspection with `rg`; `npm run typecheck`. |
| `DEV-CODE-008` | Error handling | Use explicit, user-safe validation and fallback states for current user input and no-result recommendation paths; mark broader error-handling policy gaps as `TBD`. | Current app has budget validation and recommendation fallback behavior but no global error boundary or backend error policy. | `validateBudgetInput` returns typed validation results; `getRecommendationResponse` returns fallback when no results match. | `src/screens/budgetValidation.ts`; `src/domain/recommendations/scoring.ts`; `validation_report.md` | High | required | `npm test`; screen behavior review; missing policy tracked in validation gaps. |
| `DEV-CODE-009` | Logging | Do not log secrets, tokens, authorization headers, private user data, exact location history, payment data, or sensitive provider details; no application logging framework is currently shipped. | Security/privacy policy blocks sensitive data exposure, and logging behavior is not yet formalized. | If logging is added later, redact budget/location/preferences where needed and route provider logs through security review. | `AGENTS.md`; `project-context/SECURITY_PRIVACY.md`; repo inspection | High | required | Code review for `console`/logger use; source diff or repo-wide secret scan for changed source paths; security preflight for new logging. |
| `DEV-CODE-010` | Testing | Add or update Vitest unit tests for changed pure logic; keep tests under `src/**/*.test.ts`; broaden validation when UI, routing, scripts, workflows, or release behavior changes. | Current automated tests cover pure logic and validation; broader surfaces need explicit validation evidence. | Update `scoring.test.ts` for scoring changes; update `budgetValidation.test.ts` for input validation changes. | `vitest.config.ts`; `src/**/*.test.ts`; `project-context/TEST_STRATEGY.md`; `scripts/diff-gate.sh` | High | required | `npm test`; `bash scripts/diff-gate.sh` when scope requires. |
| `DEV-CODE-011` | Dependency usage | Use npm with `package-lock.json`; prefer existing dependencies and do not add packages without explicit scope, rationale, and validation. | Dependency changes affect build, security, and cross-platform release behavior. | Use existing Expo/React Native/TypeScript/Vitest/ESLint stack before adding new libraries. | `package.json`; `package-lock.json`; `AGENTS.md`; `docs/IMPLEMENTATION_BASELINE.md` | High | required | `npm install` only when approved; lockfile review; `npm run typecheck`; `npm run lint`; `npm test`; `npm run build:web`. |
| `DEV-CODE-012` | Security | Keep secrets and credentials out of source; require explicit approval and security/privacy review for auth, payments, provider calls, production deployments, personal data, exact location storage, or automation. | Security-sensitive changes can create privacy, cost, and release risk. | Use env/secret stores for API keys; do not commit `.env.local`; do not store exact coordinates without review. | `AGENTS.md`; `project-context/SECURITY_PRIVACY.md`; `data_model_map.md` | High | required | Source diff review; repo-wide or changed-path secret scan appropriate to scope; `npm run brain:health` only for AI Brain/docs/generated text roots; security preflight for sensitive scopes. |
| `DEV-CODE-013` | Performance | Keep recommendation ranking deterministic and local for the MVP; avoid network calls, scraping, ML ranking, or heavy runtime dependencies unless explicitly approved. | Current MVP is a local deterministic prototype; external calls and heavy ranking systems are out of scope. | Rank local seed data in `scoreRecommendations`; do not add provider calls to route/screen render paths. | `docs/architecture/ADR-0003-recommendation-engine.md`; `docs/IMPLEMENTATION_BASELINE.md`; `docs/data/SCRAPING_POLICY.md` | High | required | Unit tests for deterministic output; dependency diff review; code review for network calls/scraping. |
| `DEV-CODE-014` | Documentation | Update durable AI Brain/domain docs, Epic tracking, and memory when Development-domain facts, APIs, data models, validation policy, scripts, or workflows change. | Future agents depend on current source-aware routing. | Update `repository_map.md`, `api_map.md`, `data_model_map.md`, `rules.md`, `validation_report.md`, `PHASES.md`, and memory when their scope changes. | `AGENTS.md`; `.ai/brain/domains/development/`; `docs/epics/epic-2/PHASES.md`; knowledge-maintainer skill | High | required | `npm run brain:index`; `npm run brain:health`; documentation review. |
| `DEV-CODE-015` | Review checklist | Before marking Development work done, verify source evidence, tests, platform impact, security/privacy, docs, rollback risk, and Epic phase publication rules. | Checker agents need consistent criteria for accepting implementation or knowledge updates. | Use PR template sections for validation, risk, platform impact, security/privacy, and release notes; do not push without a PASS phase certificate. | `.github/pull_request_template.md`; `AGENTS.md`; `docs/local-phase-certification.md`; `docs/epic-branch-policy.md` | High | required | Local review; `bash scripts/diff-gate.sh` when meaningful; phase certificate check before push/PR. |

## Inferred Rule List

| Rule ID | Inferred rule | Evidence | Confidence | Enforcement level | Validation method |
| --- | --- | --- | --- | --- | --- |
| `DEV-INF-001` | React screen/component files use PascalCase filenames and exported component names. | `src/screens/HomeBudgetScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx`; `src/ui/AppShell.tsx`; `src/ui/Button.tsx` | Medium | recommended | Code review; source tree inspection. |
| `DEV-INF-002` | Non-component helper modules use camelCase filenames. | `src/screens/budgetValidation.ts`; `src/domain/recommendations/mockRecommendations.ts`; `reasonChips.ts`; `tagLabels.ts` | Medium | recommended | Code review; source tree inspection. |
| `DEV-INF-003` | Unit tests sit beside source modules as `*.test.ts` under `src/`. | `vitest.config.ts`; `src/domain/recommendations/*.test.ts`; `src/screens/budgetValidation.test.ts` | High | required | `npm test`; source tree inspection. |
| `DEV-INF-004` | Route files stay thin and delegate behavior to screen modules. | `app/index.tsx`; `app/results.tsx`; `app/recommendations/[id].tsx`; `src/screens/` | Medium | recommended | Route diff review; `npm run typecheck`. |

## Missing Rule List

| Missing rule ID | Missing or incomplete rule | Current status | Risk | Required before |
| --- | --- | --- | --- | --- |
| `DEV-MISS-001` | No formatter config is present. | Missing; no Prettier/Biome config found. | Formatting expectations rely on ESLint, TypeScript, and review rather than an automated formatter. | Adding a formatter, broad reformatting, or style-only cleanup. |
| `DEV-MISS-002` | No backend/API error-handling convention exists. | `TBD`; backend/API is not shipped. | Future network APIs could diverge on error shape, validation, and retry semantics. | Backend/API implementation. |
| `DEV-MISS-003` | No centralized logging/observability standard exists. | `TBD`; no app logging framework or monitoring stack is shipped. | Future logging could leak sensitive data or create inconsistent diagnostics. | Provider calls, backend services, production monitoring, or analytics. |
| `DEV-MISS-004` | No automated UI/component/e2e smoke test convention exists. | Partial; unit tests exist, manual smoke docs exist. | Route and screen regressions may escape unit-only validation. | Release-readiness claims or major route/screen changes. |
| `DEV-MISS-005` | No dependency approval template beyond general AGENTS/PR guidance exists. | Partial; explicit scope and validation are required, but no structured dependency RFC exists. | Future package additions may lack consistent risk review. | Adding non-trivial dependencies or provider SDKs. |

## Non-Enforceable Rule Report

| Report ID | Rule or expectation | Why not fully enforceable today | Current mitigation | Source | Confidence |
| --- | --- | --- | --- | --- | --- |
| `DEV-NONENF-001` | Responsive cross-platform UI quality across iOS, Android, and Web. | No native project folders, EAS/native CI, or automated browser/native smoke suite is currently configured. | Use `npm run build:web`, manual smoke checklist, and platform-impact review until native/web smoke automation exists. | `AGENTS.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `validation_report.md` | High |
| `DEV-NONENF-002` | Product approval for exposing internal reliability/scoring fields. | Approval state is a governance decision, not mechanically enforceable from code alone. | Keep current UI adapters hiding internal fields; require Product-domain review before display changes. | `docs/IMPLEMENTATION_BASELINE.md`; `data_model_map.md` | High |
| `DEV-NONENF-003` | Security/privacy review quality for future sensitive data work. | Review depth depends on scope and human/model review, not a single static command. | Run security preflight, changed-path or repo-wide source secret scans, `npm run brain:health` for AI Brain/docs/generated text, and cross-domain review before sensitive changes. | `AGENTS.md`; `project-context/SECURITY_PRIVACY.md` | High |
| `DEV-NONENF-004` | Inferred naming/layout conventions. | No formatter or naming lint rule enforces these conventions. | Mark inferred rules as recommended and validate through review. | Current `app/` and `src/` layout | Medium |

## Review Checklist

- Source evidence is cited for implementation claims.
- New or changed code follows TypeScript strictness and ESLint rules.
- Domain logic changes include or update Vitest coverage.
- Route/screen/UI changes include platform impact notes for iOS, Android, and Web.
- Dependency, script, workflow, backend, database, auth, provider, logging, or release changes have explicit scope and validation.
- Security/privacy impacts are reviewed when user data, location, provider calls, secrets, auth, payments, or logging are touched.
- Development domain maps, Epic tracking, and AI Brain memory are updated when durable facts change.
- Phase certificate is not created until phase work is complete and locally reviewed; push/PR remains blocked until a PASS certificate exists and `scripts/check-phase-certificate.sh <epic-id> <phase-number>` passes for the active epic and phase.

## Stop Conditions

- Stop before treating future docs as implemented backend/API/database/auth/provider/event/queue modules.
- Stop before changing dependencies, package scripts, CI, release workflows, native project structure, or local gate scripts without explicit scope and validation.
- Stop before implementing persistence, analytics, provider calls, user observations, auth, production monitoring, or logging of sensitive data without security/privacy review.
- Stop before claiming route/browser/native coverage unless there is test or smoke evidence.
