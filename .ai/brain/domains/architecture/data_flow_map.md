# Architecture Data Flow Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-data-flow-map` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Maps current and planned data flows, failure modes, validation gaps, monitoring gaps, and related tests. |
| domain | Architecture |
| created | 2026-06-30 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Data-Flow Table

| Flow ID | Name | Source system | Destination system | Trigger | Data entities involved | Transformations | Storage locations | Permissions required | Failure modes | Retry behavior | Logging requirements | Monitoring requirements | Related product feature | Related tests | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ARCH-FLOW-001` | Budget entry to preferences | `HomeBudgetScreen` | Expo Router `/preferences` | User presses continue after budget entry. | Budget string; normalized budget; Rzeszow location label. | `validateBudgetInput` validates and normalizes budget. | Client memory and route params only. | None beyond local app use. | Invalid budget shows local error; route not pushed. | User edits input and retries manually. | Do not log raw input in production without privacy review. | Manual smoke and future UI analytics `TBD`. | Budget-first search flow. | `src/screens/budgetValidation.test.ts` | `src/screens/HomeBudgetScreen.tsx`; `src/screens/budgetValidation.ts`; `app/preferences.tsx` | High | Current |
| `ARCH-FLOW-002` | Preferences to results | `PreferencesScreen` | Expo Router `/results` | User presses show recommendations. | Budget route param; selected preference tags CSV; Rzeszow location label. | Selected tags become comma-separated route param. | Client memory and route params only. | None beyond local app use. | Missing/invalid budget handled by results screen; malformed tags ignored by parser. | User can navigate back/change preferences. | Do not log preferences as user profile without consent/storage policy. | Manual smoke `TBD`. | Optional preference filtering. | `src/domain/recommendations/tagLabels.test.ts`; `src/domain/recommendations/scoring.test.ts` | `src/screens/PreferencesScreen.tsx`; `src/domain/recommendations/scoring.ts`; `app/results.tsx` | High | Current |
| `ARCH-FLOW-003` | Results recommendation computation | `RecommendationResultsScreen` | Recommendation domain logic and rendered result cards | Results route renders with budget/preferences params. | SearchInput; local recommendation candidates; menu item prices; confidence; tags; outlet distance/rating/open status. | Validate budget; parse tags; call `getRecommendationResponse`; filter/score/sort; adapt to card view. | Local bundled TypeScript arrays and client memory only. | None beyond local app use. | Invalid budget recovery view; no results fallback; static stale seed data can be inaccurate. | User changes budget/preferences manually; no automated retry. | Avoid logging hidden source/confidence/scoring fields. | Unit tests exist; end-to-end/browser/native smoke `TBD`. | Ranked recommendation list. | `src/domain/recommendations/scoring.test.ts`; `src/domain/recommendations/reasonChips.test.ts`; `src/domain/recommendations/tagLabels.test.ts`; `src/screens/budgetValidation.test.ts` | `src/screens/RecommendationResultsScreen.tsx`; `src/domain/recommendations/` | High | Current |
| `ARCH-FLOW-004` | Recommendation details lookup | `RecommendationDetailsScreen` | Recommendation domain logic and details view | User opens recommendation card link. | Recommendation ID; budget route param; preference tags; local candidates. | Find candidate by ID; fallback budget if invalid; score candidate; adapt to details view. | Local bundled TypeScript arrays and client memory only. | None beyond local app use. | Unknown ID renders not-found state; invalid budget falls back to max of default budget and item price. | User navigates back; no automated retry. | Avoid logging recommendation IDs as user interest events until analytics/privacy policy exists. | Details screen smoke `TBD`; domain tests cover scoring/view adapters. | Recommendation detail view. | `src/domain/recommendations/scoring.test.ts` | `src/screens/RecommendationDetailsScreen.tsx`; `app/recommendations/[id].tsx` | High | Current |
| `ARCH-FLOW-005` | Local seed data to deterministic scoring | Local TypeScript seed module | Recommendation domain scoring module | Results/details computation imports `mockRecommendations`. | RestaurantBrand; RestaurantOutlet; MenuItem; MenuItemPrice; SearchInput; RecommendationCandidate. | Static mock rows are normalized into current domain types and filtered/scored. | Checked-in source files; app bundle memory. | Repository write access to change seed data. | Stale or inaccurate prices; no live provider sync; confidence/freshness are manually maintained. | Code/data change and redeploy; no runtime retry. | No production logging; validation evidence should remain in tests/docs. | No freshness monitoring; manual review `TBD`. | Controlled Rzeszow seed MVP. | `src/domain/recommendations/scoring.test.ts` | `src/domain/recommendations/mockRecommendations.ts`; `src/domain/recommendations/types.ts`; `docs/data/MENU_SEED_FORMAT.md` | High | Current |
| `ARCH-FLOW-006` | Local validation flow | Developer/Codex workspace | Typecheck, lint, tests, web export, AI Brain health/index | Developer or Codex runs validation commands. | Source files; tests; docs; AI Brain index inputs. | Static analysis, unit tests, Expo web export, AI Brain metadata generation. | Working tree; generated `dist/` output; generated `.ai/brain/index/` metadata. | Local developer permissions. | Missing tools/env; test/build failures; generated output drift. | Fix and rerun manually. | Do not expose `.env.local` values; record command/result/key output. | Local and CI checks. | Release readiness and docs-only governance. | `scripts/diff-gate.sh`; `package.json`; `.github/workflows/verify-mobile-web.yml` | `package.json`; `scripts/diff-gate.sh`; `scripts/verify-local.sh`; `.ai/brain/scripts/` | High | Current |
| `ARCH-FLOW-007` | Future provider discovery | Backend/API service `TBD` | Google Places or approved provider `TBD` | User search with real location/provider integration after approval. | Search location; provider query; place metadata; open status; rating; provider IDs. | Provider request/response normalization and deduplication. | Future cache/database `TBD`. | Provider API key and approved provider terms. | Provider outage; rate limits; cost spikes; inaccurate metadata; privacy leakage. | Retry/backoff policy `TBD`. | Redact secrets and avoid precise location logs unless approved. | Provider cost/error/latency monitoring `TBD`. | Nearby discovery. | Contract/integration tests `TBD`. | `docs/architecture/ADR-0002-data-sources.md`; `docs/architecture/ARCHITECTURE.md`; `project-context/SECURITY_PRIVACY.md` | Medium | Review soon |
| `ARCH-FLOW-008` | Future user price observation | App/backend `TBD` | Database/review pipeline `TBD` | User submits corrected price, item unavailable, or feedback after feature approval. | User/anonymous identity; menu item; outlet; observed price; timestamp; note; abuse metadata. | Validate input; rate-limit; assign confidence; queue moderation/review. | Future database and audit history `TBD`. | Auth/anonymous submission policy `TBD`. | Abuse, wrong prices, private data in notes, conflicts, moderation backlog. | Submission retry/backoff `TBD`; duplicate handling `TBD`. | Avoid private data; log moderation/audit events safely. | Abuse/conflict/moderation monitoring `TBD`. | Price verification and feedback. | API/validation/security tests `TBD`. | `docs/data/PRICE_VERIFICATION_PROCESS.md`; `docs/data/DATABASE_MODEL.md`; `project-context/SECURITY_PRIVACY.md` | Medium | Review soon |
| `ARCH-FLOW-009` | Future persisted recommendation request/result | Backend/API service `TBD` | Database `TBD` | Search request when persistence/analytics/feedback history is approved. | RecommendationRequest; RecommendationResult; budget; selected tags; coarse or precise location. | Validate request; score candidates; persist request/result records. | Future database `TBD`. | Auth or anonymous tracking policy `TBD`. | Over-retention of location; inconsistent result reconstruction; migration failures. | Transaction/retry behavior `TBD`. | Minimize or aggregate location; avoid hidden score logs unless needed. | Request/result volume/error monitoring `TBD`. | Feedback and analytics. | Persistence and privacy tests `TBD`. | `docs/data/DATABASE_MODEL.md`; `project-context/SECURITY_PRIVACY.md` | Medium | Review soon |

## Sensitive Data Report

| Flow ID | Sensitive or private data | Current status | Risk | Required control |
| --- | --- | --- | --- | --- |
| `ARCH-FLOW-001` | Budget amount and location label. | Local route/client only. | Low; can become analytics/privacy data if logged later. | Do not persist/log until analytics policy exists. |
| `ARCH-FLOW-002` | Preferences. | Local route/client only. | Low-to-medium if treated as profile data later. | Add consent/storage policy before persistence. |
| `ARCH-FLOW-003` | Hidden reliability fields and scoring data. | Local source/client memory only. | Medium if exposed to UI or logs incorrectly. | Keep hidden from MVP UI; review before analytics. |
| `ARCH-FLOW-007` | Precise location and provider API keys. | Not shipped. | High future privacy/secret risk. | Security preflight, secret storage, redaction, retention controls. |
| `ARCH-FLOW-008` | User observations, optional notes, abuse metadata. | Not shipped. | High future abuse/privacy risk. | Validation, rate limiting, moderation, audit history, retention policy. |
| `ARCH-FLOW-009` | Recommendation requests/results with location and preferences. | Not shipped. | High future retention/privacy risk. | Minimize location, define purpose/retention, secure storage. |

## Missing Validation Report

| Flow ID | Missing validation | Owner | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `ARCH-FLOW-001` | UI/browser/native smoke for budget entry and error behavior is not recorded in this artifact. | Testing | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `ARCH-FLOW-002` | UI/browser/native smoke for preference selection and route param handoff is not recorded in this artifact. | Testing | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `ARCH-FLOW-003` | E2E smoke for full budget-to-results flow is not recorded in this artifact. | Testing | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `ARCH-FLOW-007` | Provider contract validation is missing because provider integration is not shipped. | Architecture; Testing; Operations | `docs/architecture/ADR-0002-data-sources.md` | High | Current |
| `ARCH-FLOW-008` | User-observation validation, rate limiting, and moderation tests are missing because feature is not shipped. | Architecture; Testing; Operations | `docs/data/PRICE_VERIFICATION_PROCESS.md` | High | Current |
| `ARCH-FLOW-009` | Persistence/privacy tests are missing because persistence is not shipped. | Architecture; Testing; Operations | `docs/data/DATABASE_MODEL.md` | High | Current |

## Missing Monitoring Report

| Flow ID | Missing monitoring | Status | Recommendation |
| --- | --- | --- | --- |
| `ARCH-FLOW-001` through `ARCH-FLOW-005` | No runtime analytics/monitoring is configured for local MVP app flows. | Accepted for local prototype; `TBD` for production. | Add monitoring only with privacy review and Product/Operations approval. |
| `ARCH-FLOW-006` | Local and CI validation exist, but no production monitoring applies. | Current. | Keep validation evidence in phase docs. |
| `ARCH-FLOW-007` | Provider cost/error/latency monitoring is missing. | Not shipped. | Required before provider integration. |
| `ARCH-FLOW-008` | Abuse, moderation, conflict, and review-queue monitoring is missing. | Not shipped. | Required before user observations. |
| `ARCH-FLOW-009` | Request/result volume, persistence errors, and privacy-retention monitoring are missing. | Not shipped. | Required before persistence. |

## Failure-Handling Gap Report

| Flow ID | Current failure handling | Gap | Recommendation |
| --- | --- | --- | --- |
| `ARCH-FLOW-001` | Invalid budget shows local error and blocks route push. | No native/web smoke evidence in this artifact. | Keep unit test and add smoke evidence before release readiness. |
| `ARCH-FLOW-002` | Missing/invalid budget is handled downstream in results. | Malformed preference params are silently reduced by parser; acceptable for MVP but not a formal contract. | Document route param contract before adding API persistence. |
| `ARCH-FLOW-003` | Invalid budget recovery and no-results fallback exist. | Seed staleness has no runtime mitigation beyond copy and confidence logic. | Add data freshness process before production data. |
| `ARCH-FLOW-004` | Unknown recommendation ID shows not-found state. | No persisted result lookup, so direct links rely on bundled data. | Revisit when persistence is introduced. |
| `ARCH-FLOW-007` | Not shipped. | Retry/backoff/provider error policy missing. | Define before provider work. |
| `ARCH-FLOW-008` | Not shipped. | Abuse/conflict/moderation handling missing. | Define before observation work. |
| `ARCH-FLOW-009` | Not shipped. | Transaction/retry/privacy handling missing. | Define before persistence work. |
