# Development API And Interface Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-api-map` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Maps current route, function, CLI, workflow, and planned/missing network API surfaces. |
| domain | Development |
| created | 2026-06-30 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## API Table

| API ID | Name | Type | Path or identifier | Method | Request shape | Response shape | Authentication | Authorization | Validation rules | Error behavior | Consumers | Owner | Related product feature | Related tests | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `DEV-API-001` | Root budget route | route | `/` via `app/index.tsx` | client navigation | None. | Renders `HomeBudgetScreen`. | None. | None. | Budget validation happens before navigating to `/preferences`. | Invalid budget stays on screen with local error. | Users; Expo Router | Engineering lead | Budget entry | `budgetValidation.test.ts` covers validation utility. | `DEV-SRC-004`; `DEV-SRC-005` | High | Current |
| `DEV-API-002` | Preferences route | route | `/preferences` via `app/preferences.tsx` | client navigation | Query params: `budget?: string`. | Renders preference selection and navigates to results. | None. | None. | Missing budget falls back to default search budget. | Malformed budget is handled downstream by results screen. | Home route; users | Engineering lead | Optional preference selection | Domain tests cover tag labels/scoring; no route smoke evidence. | `DEV-SRC-004`; `DEV-SRC-005` | High | Current |
| `DEV-API-003` | Results route | route | `/results` via `app/results.tsx` | client navigation | Query params: `budget?: string`, `location?: string`, `preferences?: string`. | Renders result list, empty state, or budget recovery view. | None. | None. | `validateBudgetInput`; `parsePreferenceTags`; local Rzeszow override. | Invalid budget renders recovery view; empty results render fallback suggestions. | Preferences route; users | Engineering lead | Ranked recommendations | `budgetValidation.test.ts`; `scoring.test.ts`; `reasonChips.test.ts`; `tagLabels.test.ts` | `DEV-SRC-004`; `DEV-SRC-005`; `DEV-SRC-006` | High | Current |
| `DEV-API-004` | Recommendation details route | route | `/recommendations/[id]` via `app/recommendations/[id].tsx` | client navigation | Query params: `id?: string`, `budget?: string`, `preferences?: string`. | Renders detail view or not-found state. | None. | None. | Finds ID in local candidates; budget fallback uses default/max item price. | Unknown ID renders not-found state. | Results route; users | Engineering lead | Recommendation detail | `scoring.test.ts` covers scoring dependency; no route smoke evidence. | `DEV-SRC-004`; `DEV-SRC-005`; `DEV-SRC-006` | High | Current |
| `DEV-API-005` | Local preferences route | route | `/profile/preferences` via `app/profile/preferences.tsx` | client navigation | None. | Renders placeholder local preferences screen. | None. | None. | None beyond screen rendering. | No persistence or auth behavior. | Direct navigation only; not linked from main flow. | Engineering lead | Local preferences placeholder | No direct test. | `DEV-SRC-004`; `DEV-SRC-005`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| `DEV-API-006` | `validateBudgetInput` | function | `src/screens/budgetValidation.ts` | internal function | `input: string`. | Discriminated result: valid amount/normalized input or invalid message. | None. | None. | Trim, comma-to-dot normalization, finite number, amount > 0. | Returns invalid result; does not throw. | `HomeBudgetScreen`; `RecommendationResultsScreen`; `RecommendationDetailsScreen` | Engineering lead | Budget entry and route recovery | `budgetValidation.test.ts` | `DEV-SRC-005` | High | Current |
| `DEV-API-007` | `getRecommendationResponse` | function | `src/domain/recommendations/scoring.ts` | internal function | `RecommendationCandidate[]`, `SearchInput`. | `RecommendationResponse` with sorted results and optional fallback. | None. | None. | Eligibility filters active/open/currency/budget/distance/fulfillment/excluded tags/confidence. | Returns fallback when no results; does not throw. | `RecommendationResultsScreen` | Engineering lead | Ranked recommendations | `scoring.test.ts` | `DEV-SRC-006` | High | Current |
| `DEV-API-008` | `scoreRecommendations` / `rankRecommendations` | function | `src/domain/recommendations/scoring.ts` | internal function | `RecommendationCandidate[]`, `SearchInput`. | Sorted `RecommendationResult[]`. | None. | None. | Same eligibility and scoring rules as scoring module. | Empty array when no eligible candidates. | Recommendation domain; tests | Engineering lead | Ranked recommendations | `scoring.test.ts` | `DEV-SRC-006` | High | Current |
| `DEV-API-009` | `scoreCandidate` / `buildRecommendationResult` | function | `src/domain/recommendations/scoring.ts` | internal function | `RecommendationCandidate`, `SearchInput`. | `RecommendationResult` with score breakdown, reasons, reason chips, display tags, confidence. | None. | None. | Assumes caller passes a candidate; scoring clamps numeric components. | Does not handle unknown ID by itself; screen handles candidate lookup. | Details screen; tests | Engineering lead | Recommendation details | `scoring.test.ts` | `DEV-SRC-006` | High | Current |
| `DEV-API-010` | Recommendation view adapters | function | `toRecommendationCard`, `toRecommendationDetails` | internal function | `RecommendationResult`. | UI-safe card/details view models. | None. | None. | Slices card reason chips and formats price. | Does not throw for normal typed inputs. | Results and details screens | Engineering lead | User-safe result display | `scoring.test.ts` where covered by result expectations; exact adapter coverage TBD. | `DEV-SRC-006`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| `DEV-API-011` | Preference tag parser/guards | function | `parsePreferenceTags`, `isPreferenceTag`, `isFulfillmentMode`, `isPortionSize` | internal function | String/string array/undefined or string values. | Typed arrays or boolean type guards. | None. | None. | Unknown preference tags are filtered out. | Invalid values return false or empty result. | Route parsing; tests | Engineering lead | Preference filtering | `tagLabels.test.ts`; `scoring.test.ts` indirectly | `DEV-SRC-006` | High | Current |
| `DEV-API-012` | `buildReasonChips` | function | `src/domain/recommendations/reasonChips.ts` | internal function | `RecommendationCandidate`, `SearchInput`, optional limit. | Localized reason chip strings. | None. | None. | Unique chips, utility tag priority, limit. | Does not throw for normal typed inputs. | Scoring module; screens | Engineering lead | Recommendation explanation | `reasonChips.test.ts` | `DEV-SRC-006` | High | Current |
| `DEV-API-013` | Tag labels | function/constant | `PREFERENCE_TAG_LABELS`, `formatPreferenceTag` | internal function | `PreferenceTag`. | Localized label string. | None. | None. | Compile-time exhaustive record for known tags. | Invalid values blocked by TypeScript at call sites. | Screens; reason chips | Engineering lead | Preference display | `tagLabels.test.ts` | `DEV-SRC-006` | High | Current |
| `DEV-API-014` | Local seed exports | internal data | `restaurantBrands`, `restaurantOutlets`, `mockMenuItems`, `menuItems`, `mockRecommendations`, `isApprovedSprint1Tag` | internal module | Static imports. | Typed arrays and type guard. | None. | Repository write access controls changes. | TypeScript typing; `isApprovedSprint1Tag` for controlled tags. | Stale/inaccurate seed data must be handled by review, not runtime retry. | Recommendation domain; tests | Engineering lead; Product owner | Controlled Rzeszow seed data | `scoring.test.ts` | `DEV-SRC-006`; `docs/data/MENU_SEED_FORMAT.md` | High | Current |
| `DEV-API-015` | npm scripts | CLI | `npm run typecheck`, `npm run lint`, `npm test`, `npm run build:web`, `npm run brain:*` | command | CLI args per npm script. | Process exit code and command output. | Local developer shell; CI. | Local permissions; CI permissions. | Tool-specific validation; scripts fail non-zero. | Failing command exits non-zero. | Developers; CI; Codex | Engineering lead; Operations owner | Developer workflow | Exercised by local validation and CI workflows. | `DEV-SRC-001` | High | Current |
| `DEV-API-016` | Local scripts | CLI | `scripts/check-phase-certificate.sh`, `start-epic.sh`, `diff-gate.sh`, `verify-local.sh`, `install-hooks.sh`, `lint-workflows.mjs` | command | Script-specific CLI args. | Process exit code and printed evidence. | Local developer shell. | Local git/filesystem permissions. | Script argument validation and policy checks. | Exits non-zero with error messages. | Developers; hooks; CI-adjacent workflows | Operations owner; Engineering lead | Epic workflow and local validation | `diff-gate.sh` exercised; others have manual usage only. | `DEV-SRC-008` | High | Current |
| `DEV-API-017` | GitHub workflow APIs | workflow | `.github/workflows/*.yml` | GitHub Actions events | Pull request, push, workflow_dispatch, schedule inputs. | Job verdicts, artifacts, release assets, Codex review JSON where configured. | GitHub tokens/secrets. | GitHub permissions by workflow. | Workflow YAML and embedded scripts validate inputs. | Job failure blocks remote gate where configured. | GitHub; maintainers | Operations owner | CI/release gates | Remote run evidence `TBD` locally. | `DEV-SRC-009` | High | Current |
| `DEV-API-018` | REST/GraphQL/RPC backend APIs | REST/GraphQL/RPC | `TBD` | `TBD` | `TBD`; no handlers exist. | `TBD`; no response contracts exist. | `TBD` | `TBD` | `TBD` | `TBD` | Future app/backend | Architecture review board; Engineering lead | Future provider/search/persistence/feedback | Contract tests `TBD` | `DEV-SRC-011`; repo inspection | High | Current |
| `DEV-API-019` | Event/queue handlers | event/command | `TBD` | `TBD` | No queue/event handlers exist. | `TBD` | `TBD` | `TBD` | `TBD` | `TBD` | Future backend/data pipeline | Architecture review board; Operations owner | Future provider sync/observations/moderation | Tests `TBD` | repo inspection; `DEV-SRC-011` | High | Current |

## Undocumented API Report

| API ID | Finding | Severity | Recommendation |
| --- | --- | --- | --- |
| `DEV-API-018` | No shipped backend/API handlers or contract docs exist in source. | High future risk | Keep backend/API work blocked until Architecture/Product/Operations approve contracts and validation. |
| `DEV-API-019` | No event, queue, or command-handler implementation exists. | Medium future risk | Keep future provider sync or moderation flows marked `TBD`. |
| `DEV-API-015`; `DEV-API-016` | CLI/script contracts are documented by scripts but not all have automated tests. | Medium | Use Operations/Testing validation before modifying scripts. |

## APIs Without Tests

| API ID | Test status | Recommendation |
| --- | --- | --- |
| `DEV-API-001` through `DEV-API-005` | No automated route/e2e tests. | Use manual smoke checklist before release-readiness claims; add route smoke tests when UI flows stabilize. |
| `DEV-API-010` | Adapter-specific coverage is partial/implicit. | Add focused tests if adapter output changes. |
| `DEV-API-016` | Local scripts lack dedicated automated unit tests. | Use `bash scripts/diff-gate.sh` and targeted script dry-runs for script changes. |
| `DEV-API-017` | Remote workflows require GitHub run evidence. | Do not infer remote pass from local YAML inspection. |
| `DEV-API-018`; `DEV-API-019` | Not implemented. | Add contract, integration, auth, validation, error, and security tests before implementation. |

## Validation Gap Report

| API ID | Gap | Owner | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `DEV-API-001` through `DEV-API-005` | Browser/native route smoke evidence is missing from this artifact. | Testing | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `DEV-API-018` | Request/response/auth/error contracts are missing because backend APIs are not shipped. | Architecture; Development; Testing | `docs/architecture/ARCHITECTURE.md`; repo inspection | High | Current |
| `DEV-API-019` | Event schemas, retry, dead-letter, idempotency, and monitoring rules are missing because event handlers are not shipped. | Architecture; Operations; Testing | repo inspection | High | Current |

## Error-Handling Inconsistency Report

| Finding ID | Finding | Impact | Recommendation |
| --- | --- | --- | --- |
| `DEV-ERR-001` | Route-level error handling is intentionally local and screen-specific rather than centralized. | Acceptable for local MVP; future API persistence would need formal contracts. | Define route/API error contracts before adding backend or persistence. |
| `DEV-ERR-002` | Domain functions return fallback/empty arrays for known cases but do not expose a typed error model. | Acceptable for pure local deterministic functions. | Add typed errors only if API/service boundaries are introduced. |

## Security Concern Report

| Finding ID | API | Concern | Severity | Required control |
| --- | --- | --- | --- | --- |
| `DEV-SEC-001` | Route params | Budget, preferences, and IDs are client-supplied. | Medium | Continue validation/defensive parsing; validate again before future persistence/API calls. |
| `DEV-SEC-002` | Local seed data | Hidden source/confidence/scoring fields can leak if adapters/screens change. | Medium | Keep UI adapters user-safe and Product-approved. |
| `DEV-SEC-003` | Future backend/provider APIs | API keys, precise location, user observations, auth, and retention are high-risk. | High | Security preflight, secret storage, authz, logging redaction, validation, rate limits, and tests before implementation. |
