# Testing Coverage Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-coverage-map` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Maps Product features, Development APIs, Design components, UX flows, Development data models, and service/module areas to current test evidence and quality risk. |
| domain | Testing |
| created | 2026-06-30 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

Machine-readable companion: `.ai/brain/domains/testing/coverage_map.json`.

## Coverage Status Rules

| Status | Meaning |
| --- | --- |
| `covered` | Current tests directly exercise the item's documented behavior for its current shipped scope. |
| `partially covered` | Current tests cover some logic, data, labels, or helper behavior, but route, rendered UI, accessibility, visual, native, integration, or manual evidence is missing. |
| `uncovered` | No current automated or completed manual evidence was found for the item. |
| `unknown` | The item is future, conceptual, unclear, or missing implementation contracts, so coverage cannot be determined beyond explicit `TBD` evidence. |

## Coverage Matrix

| Item ID | Item type | Item name | Related tests | Test type | Coverage status | Criticality | Owner | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `product-feature-001` | feature | Budget-first search | `budgetValidation.test.ts`; `scoring.test.ts`; manual smoke required | unit; manual-required | partially covered | high | Product owner; Quality lead | `product/feature_inventory.md`; `src/screens/budgetValidation.test.ts`; `scoring.test.ts` | High | Current |
| `product-feature-002` | feature | Rzeszow test market | `scoring.test.ts`; manual smoke required | unit; manual-required | partially covered | high | Product owner; Quality lead | `product/feature_inventory.md`; `scoring.test.ts`; manual smoke checklist | High | Current |
| `product-feature-003` | feature | Manual location input | none | none | unknown | medium | Product owner; UX researcher; Quality lead | `product/feature_inventory.md`; `HomeBudgetScreen.tsx` | Medium | Review soon |
| `product-feature-004` | feature | Simple preference selection | `tagLabels.test.ts`; `scoring.test.ts`; manual smoke required | unit; manual-required | partially covered | high | Product owner; UX researcher; Quality lead | `product/feature_inventory.md`; `tagLabels.test.ts`; `scoring.test.ts` | High | Current |
| `product-feature-005` | feature | Deterministic ranked recommendations | `scoring.test.ts` | unit | covered | high | Product owner; Engineering lead | `product/feature_inventory.md`; `scoring.test.ts` | High | Current |
| `product-feature-006` | feature | Simple result cards | `scoring.test.ts`; `reasonChips.test.ts`; manual smoke required | unit; manual-required | partially covered | high | Product owner; Design system owner; Quality lead | `product/feature_inventory.md`; `reasonChips.test.ts`; `scoring.test.ts` | High | Current |
| `product-feature-007` | feature | Recommendation details | `scoring.test.ts`; manual smoke required | unit; manual-required | partially covered | high | Product owner; Quality lead | `product/feature_inventory.md`; `scoring.test.ts`; manual smoke checklist | High | Current |
| `product-feature-008` | feature | Empty and invalid states | `budgetValidation.test.ts`; `scoring.test.ts`; manual smoke required | unit; manual-required | partially covered | high | Product owner; UX researcher; Quality lead | `product/feature_inventory.md`; `budgetValidation.test.ts`; `scoring.test.ts` | High | Current |
| `product-feature-009` | feature | Controlled Rzeszow seed data | `scoring.test.ts` | unit | covered | high | Product owner; Engineering lead | `product/feature_inventory.md`; `scoring.test.ts` | High | Current |
| `product-feature-010` | feature | Internal reliability metadata | `scoring.test.ts`; `reasonChips.test.ts` | unit | covered | medium | Engineering lead; Quality lead | `product/feature_inventory.md`; `scoring.test.ts`; `reasonChips.test.ts` | High | Current |
| `product-feature-011` | feature | Price-estimate copy | manual smoke required | manual-required | uncovered | medium | Product owner; UX researcher | `product/feature_inventory.md`; manual smoke checklist | High | Current |
| `product-feature-012` | feature | Profile/local preferences placeholder | none | none | uncovered | medium | Product owner; Engineering lead | `product/feature_inventory.md`; `app/profile/preferences.tsx`; repository map | High | Current |
| `product-feature-013` | feature | Basic recommendation feedback | none | future/TBD | unknown | future-high | Product owner; Business owner; Quality lead | `product/feature_inventory.md`; `UX-FLOW-009` | Medium | Review soon |
| `product-feature-014` | feature | Local persistence for last budget/preferences | none | future/TBD | unknown | future-high | Product owner; UX researcher; Engineering lead; Quality lead | `product/feature_inventory.md` | Medium | Review soon |
| `product-feature-015` | feature | Provider boundary for future place discovery | none | future/TBD | unknown | future-high | Product owner; Architecture review board; Engineering lead; Quality lead | `product/feature_inventory.md` | Medium | Review soon |
| `product-feature-016` | feature | Production data reliability process | none | future/TBD | unknown | future-high | Product owner; Operations owner; Quality lead | `product/feature_inventory.md`; data docs | Medium | Review soon |
| `product-feature-017` | feature | Automated web E2E smoke | none | future/TBD | uncovered | high | Quality lead; Engineering lead | `product/feature_inventory.md`; manual smoke checklist | Medium | Review soon |
| `product-feature-018` | feature | Native smoke readiness | none | manual-required | uncovered | high | Quality lead; Operations owner | `product/feature_inventory.md`; manual smoke checklist | High | Current |
| `product-feature-019` | feature | Expanded seed coverage | none | future/TBD | unknown | future-high | Product owner; Data owner; Quality lead | `product/feature_inventory.md` | Medium | Review soon |
| `product-feature-020` | feature | Analytics dashboard | none | future/TBD | unknown | future-high | Product owner; Business owner; Operations owner; Quality lead | `product/feature_inventory.md` | Medium | Review soon |
| `product-feature-021` | feature | Best value and advanced personalization | none | future/TBD | unknown | future-high | Product owner; Business owner; UX researcher; Quality lead | `product/feature_inventory.md` | Medium | Review soon |
| `product-feature-022` | feature | Distance-aware, delivery-aware, maps, ordering, and payments | none | future/TBD | unknown | future-high | Product owner; Architecture review board; Operations owner; Quality lead | `product/feature_inventory.md`; MVP scope exclusions | High | Review soon |
| `product-feature-023` | feature | Food assistant or AI chat | none | future/TBD | unknown | future-high | Product owner; Architecture review board; UX researcher; Quality lead | `product/feature_inventory.md`; MVP scope exclusions | High | Review soon |
| `product-feature-024` | feature | Restaurant self-service or owner tools | none | future/TBD | unknown | future-high | Product owner; Business owner; Operations owner; Quality lead | `product/feature_inventory.md`; MVP scope exclusions | Medium | Review soon |
| `DEV-API-001` | API | Root budget route | `budgetValidation.test.ts`; manual route smoke required | unit; manual-required | partially covered | high | Engineering lead; Quality lead | `development/api_map.md` | High | Current |
| `DEV-API-002` | API | Preferences route | `tagLabels.test.ts`; `scoring.test.ts`; manual route smoke required | unit; manual-required | partially covered | high | Engineering lead; Quality lead | `development/api_map.md` | High | Current |
| `DEV-API-003` | API | Results route | `budgetValidation.test.ts`; `scoring.test.ts`; `reasonChips.test.ts`; `tagLabels.test.ts`; manual route smoke required | unit; manual-required | partially covered | high | Engineering lead; Quality lead | `development/api_map.md` | High | Current |
| `DEV-API-004` | API | Recommendation details route | `scoring.test.ts`; manual route smoke required | unit; manual-required | partially covered | high | Engineering lead; Quality lead | `development/api_map.md` | High | Current |
| `DEV-API-005` | API | Local preferences route | none | none | uncovered | medium | Engineering lead; Product owner | `development/api_map.md` | High | Current |
| `DEV-API-006` | API | `validateBudgetInput` | `budgetValidation.test.ts` | unit | covered | high | Engineering lead | `development/api_map.md`; `budgetValidation.test.ts` | High | Current |
| `DEV-API-007` | API | `getRecommendationResponse` | `scoring.test.ts` | unit | covered | high | Engineering lead | `development/api_map.md`; `scoring.test.ts` | High | Current |
| `DEV-API-008` | API | `scoreRecommendations` / `rankRecommendations` | `scoring.test.ts` | unit | covered | high | Engineering lead | `development/api_map.md`; `scoring.test.ts` | High | Current |
| `DEV-API-009` | API | `scoreCandidate` / `buildRecommendationResult` | `scoring.test.ts` | unit | covered | high | Engineering lead | `development/api_map.md`; `scoring.test.ts` | High | Current |
| `DEV-API-010` | API | Recommendation view adapters | `scoring.test.ts` partial/implicit | unit | partially covered | high | Engineering lead; Quality lead | `development/api_map.md`; `scoring.test.ts` | High | Current |
| `DEV-API-011` | API | Preference tag parser/guards | `tagLabels.test.ts`; `scoring.test.ts` indirect | unit | partially covered | medium | Engineering lead | `development/api_map.md` | High | Current |
| `DEV-API-012` | API | `buildReasonChips` | `reasonChips.test.ts` | unit | covered | high | Engineering lead | `development/api_map.md`; `reasonChips.test.ts` | High | Current |
| `DEV-API-013` | API | Tag labels | `tagLabels.test.ts` | unit | covered | high | Engineering lead | `development/api_map.md`; `tagLabels.test.ts` | High | Current |
| `DEV-API-014` | API | Local seed exports | `scoring.test.ts` | unit | covered | high | Engineering lead; Product owner | `development/api_map.md`; `scoring.test.ts` | High | Current |
| `DEV-API-015` | API | npm scripts | `bash scripts/diff-gate.sh`; CI workflows | command; CI | partially covered | high | Engineering lead; Operations owner | `development/api_map.md`; package scripts | High | Current |
| `DEV-API-016` | API | Local scripts | `bash scripts/diff-gate.sh`; targeted script usage | command | partially covered | high | Operations owner; Engineering lead | `development/api_map.md`; scripts | High | Current |
| `DEV-API-017` | API | GitHub workflow APIs | local YAML inspection; remote runs TBD | CI config | partially covered | high | Operations owner | `development/api_map.md`; `.github/workflows/*.yml` | High | Current |
| `DEV-API-018` | API | REST/GraphQL/RPC backend APIs | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/api_map.md` | High | Current |
| `DEV-API-019` | API | Event/queue handlers | none | future/TBD | unknown | future-high | Architecture review board; Operations owner | `development/api_map.md` | High | Current |
| `DESIGN-COMP-001` | component | AppShell | manual responsive smoke required | manual-required | uncovered | high | Design system owner; Quality lead | `design/component_map.md` | High | Current |
| `DESIGN-COMP-002` | component | Button | `smoke-accessibility-static.mjs`; manual keyboard/focus/touch-target smoke required | command; manual-required | partially covered | high | Design system owner; Quality lead | `design/component_map.md`; `scripts/smoke-accessibility-static.mjs` | High | Current |
| `DESIGN-COMP-003` | component | ScreenText primitives | manual semantic/screen-reader smoke required | manual-required | uncovered | medium | Design system owner; Quality lead | `design/component_map.md` | High | Current |
| `DESIGN-COMP-004` | component | Budget TextInput | `budgetValidation.test.ts`; `smoke-accessibility-static.mjs`; manual form/accessibility smoke required | unit; command; manual-required | partially covered | high | Design system owner; Engineering lead | `design/component_map.md`; `budgetValidation.test.ts`; `scripts/smoke-accessibility-static.mjs` | High | Current |
| `DESIGN-COMP-005` | component | Panel | manual grouping/contrast smoke required | manual-required | uncovered | medium | Design system owner | `design/component_map.md` | High | Current |
| `DESIGN-COMP-006` | component | Preference chip | `tagLabels.test.ts`; `smoke-accessibility-static.mjs`; manual interaction/accessibility smoke required | unit; command; manual-required | partially covered | high | Design system owner; Quality lead | `design/component_map.md`; `tagLabels.test.ts`; `scripts/smoke-accessibility-static.mjs` | High | Current |
| `DESIGN-COMP-007` | component | Result card link | `scoring.test.ts`; `reasonChips.test.ts`; `smoke-accessibility-static.mjs`; manual navigation/accessibility smoke required | unit; command; manual-required | partially covered | high | Design system owner; Quality lead | `design/component_map.md`; domain tests; `scripts/smoke-accessibility-static.mjs` | High | Current |
| `DESIGN-COMP-008` | component | Empty-state panel | `scoring.test.ts`; manual recovery smoke required | unit; manual-required | partially covered | high | Design system owner; UX researcher | `design/component_map.md`; `scoring.test.ts` | High | Current |
| `DESIGN-COMP-009` | component | Reason chip | `reasonChips.test.ts`; manual contrast/grouping smoke required | unit; manual-required | partially covered | medium | Design system owner; Product owner | `design/component_map.md`; `reasonChips.test.ts` | High | Current |
| `DESIGN-COMP-010` | component | Tag chip | `tagLabels.test.ts`; manual contrast/grouping smoke required | unit; manual-required | partially covered | medium | Design system owner; Product owner | `design/component_map.md`; `tagLabels.test.ts` | High | Current |
| `DESIGN-COMP-011` | component | Route stack header | manual navigation/focus/native smoke required | manual-required | uncovered | high | Design system owner; Engineering lead | `design/component_map.md`; `app/_layout.tsx` | High | Current |
| `DESIGN-COMP-012` | component | App icon assets | `smoke-web-export.mjs`; manual native release asset smoke required | command; manual-required | partially covered | high | Design system owner; Operations owner | `design/component_map.md`; `app.json`; `scripts/smoke-web-export.mjs`; manual smoke checklist | High | Current |
| `UX-FLOW-001` | flow | Budget-first recommendation flow | domain tests; manual end-to-end smoke required | unit; manual-required | partially covered | high | UX researcher; Quality lead | `ux/flow_inventory.md`; tests | High | Current |
| `UX-FLOW-002` | flow | Preference selection flow | `tagLabels.test.ts`; `scoring.test.ts`; manual route smoke required | unit; manual-required | partially covered | high | UX researcher; Quality lead | `ux/flow_inventory.md` | High | Current |
| `UX-FLOW-003` | flow | Invalid budget recovery flow | `budgetValidation.test.ts`; manual recovery smoke required | unit; manual-required | partially covered | high | UX researcher; Quality lead | `ux/flow_inventory.md`; `budgetValidation.test.ts` | High | Current |
| `UX-FLOW-004` | flow | No-results recovery flow | `scoring.test.ts`; manual recovery smoke required | unit; manual-required | partially covered | high | UX researcher; Quality lead | `ux/flow_inventory.md`; `scoring.test.ts` | High | Current |
| `UX-FLOW-005` | flow | Recommendation details flow | `scoring.test.ts`; manual detail-route smoke required | unit; manual-required | partially covered | high | UX researcher; Quality lead | `ux/flow_inventory.md`; `scoring.test.ts` | High | Current |
| `UX-FLOW-006` | flow | Rzeszow test-market orientation flow | manual/user-test evidence required | manual-required | uncovered | medium | UX researcher; Product owner | `ux/flow_inventory.md`; user-testing plan | Medium | Current |
| `UX-FLOW-007` | flow | Local profile preferences placeholder flow | none | none | uncovered | medium | UX researcher; Product owner | `ux/flow_inventory.md` | High | Current |
| `UX-FLOW-008` | flow | Controlled user-testing flow | none completed | manual-required | uncovered | medium | UX researcher; Business owner | `ux/flow_inventory.md`; feedback template | High | Current |
| `UX-FLOW-009` | flow | Basic recommendation feedback flow | none | future/TBD | unknown | future-high | UX researcher; Product owner | `ux/flow_inventory.md` | Medium | Review soon |
| `UX-FLOW-010` | flow | Dedicated onboarding flow | none | future/TBD | unknown | low | UX researcher; Product owner | `ux/flow_inventory.md` | High | Current |
| `UX-FLOW-011` | flow | Native UX smoke flow | none completed | manual-required | uncovered | high | Quality lead; Operations owner | `ux/flow_inventory.md`; manual smoke checklist | High | Current |
| `DEV-DATA-001` | model | `PreferenceTag` | `tagLabels.test.ts`; `scoring.test.ts`; `reasonChips.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-002` | model | `PortionSize` | `scoring.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md`; `scoring.test.ts` | High | Current |
| `DEV-DATA-003` | model | `FulfillmentMode` | `scoring.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md`; `scoring.test.ts` | High | Current |
| `DEV-DATA-004` | model | `PriceSource` | `scoring.test.ts` | unit | covered | high | Engineering lead; Product owner | `development/data_model_map.md`; `scoring.test.ts` | High | Current |
| `DEV-DATA-005` | model | `MockMenuItem` | `scoring.test.ts` | unit | covered | high | Engineering lead; Product owner | `development/data_model_map.md`; `scoring.test.ts` | High | Current |
| `DEV-DATA-006` | model | `SearchInput` | `budgetValidation.test.ts`; `scoring.test.ts`; `reasonChips.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-007` | model | `RestaurantBrand` | `scoring.test.ts` | unit | covered | high | Engineering lead; Product owner | `development/data_model_map.md`; `scoring.test.ts` | High | Current |
| `DEV-DATA-008` | model | `RestaurantOutlet` | `scoring.test.ts` | unit | covered | high | Engineering lead; Product owner | `development/data_model_map.md`; `scoring.test.ts` | High | Current |
| `DEV-DATA-009` | model | `MenuItemPrice` | `scoring.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-010` | model | `MenuItem` | `scoring.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-011` | model | `UserPreference` | none | future/TBD | unknown | future-high | Engineering lead; Product owner; Quality lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-012` | model | `RecommendationCandidate` | `scoring.test.ts`; `reasonChips.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-013` | model | `ScoreBreakdown` | `scoring.test.ts` | unit | covered | medium | Engineering lead | `development/data_model_map.md`; `scoring.test.ts` | High | Current |
| `DEV-DATA-014` | model | `RecommendationResult` | `scoring.test.ts`; `reasonChips.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-015` | model | `RecommendationFallback` | `scoring.test.ts` | unit | covered | medium | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-016` | model | `RecommendationResponse` | `scoring.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-017` | model | `RecommendationCardView` and `RecommendationDetailsView` | `scoring.test.ts` partial/implicit | unit | partially covered | high | Engineering lead; Quality lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-018` | model | `BudgetValidationResult` | `budgetValidation.test.ts` | unit | covered | high | Engineering lead | `development/data_model_map.md` | High | Current |
| `DEV-DATA-101` | model | `User` persistence | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `DEV-DATA-102` | model | `UserPreference` persistence | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `DEV-DATA-103` | model | `RestaurantBrand` persistence | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `DEV-DATA-104` | model | `RestaurantOutlet` persistence | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `DEV-DATA-105` | model | `MenuItem` persistence | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `DEV-DATA-106` | model | `PriceObservation` | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `DEV-DATA-107` | model | `RecommendationRequest` persistence | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `DEV-DATA-108` | model | `RecommendationResult` persistence | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `DEV-DATA-109` | model | `UserFeedback` | none | future/TBD | unknown | future-high | Architecture review board; Engineering lead | `development/data_model_map.md` | Medium | Review soon |
| `SERVICE-APP-ROUTES` | service | Expo Router route layer | `smoke-web-export.mjs`; manual route smoke required | command; manual-required | partially covered | high | Engineering lead; Quality lead | `development/repository_map.md`; `app/`; `scripts/smoke-web-export.mjs` | High | Current |
| `SERVICE-SCREENS` | service | Screen module | `budgetValidation.test.ts`; manual rendered smoke required | unit; manual-required | partially covered | high | Engineering lead; UX researcher | `development/repository_map.md`; `src/screens/` | High | Current |
| `SERVICE-RECOMMENDATIONS` | service | Recommendation domain module | `scoring.test.ts`; `reasonChips.test.ts`; `tagLabels.test.ts` | unit | covered | high | Engineering lead | `development/repository_map.md`; `src/domain/recommendations/` | High | Current |
| `SERVICE-UI` | service | Shared UI primitives | manual component/accessibility smoke required | manual-required | uncovered | high | Design system owner; Quality lead | `development/repository_map.md`; `src/ui/` | High | Current |
| `SERVICE-SCRIPTS` | service | Local validation and epic scripts | `bash scripts/diff-gate.sh`; targeted manual checks | command | partially covered | high | Operations owner; Engineering lead | `development/repository_map.md`; scripts | High | Current |
| `SERVICE-WORKFLOWS` | service | GitHub workflow gates | local YAML inspection; remote run evidence TBD | CI config | partially covered | high | Operations owner | `development/repository_map.md`; `.github/workflows/` | High | Current |

## Critical Uncovered Area Report

| Area ID | Critical uncovered area | Affected items | Why it matters | Recommended owner | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `TEST-COV-GAP-001` | Interactive route/browser/native E2E coverage is missing; static web export smoke exists. | `DEV-API-001` through `DEV-API-005`; `UX-FLOW-001` through `UX-FLOW-005`; `SERVICE-APP-ROUTES` | Current tests and static export smoke prove helpers, export shell, assets, and route entrypoints, not interactive route navigation or rendered end-to-end behavior. | Quality lead; Engineering lead | `vitest.config.ts`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `scripts/smoke-web-export.mjs`; Development API map | High | Current |
| `TEST-COV-GAP-002` | Rendered component and state tests are missing; static accessibility source smoke exists for selected controls and contrast pairs. | `DESIGN-COMP-001` through `DESIGN-COMP-012`; `SERVICE-UI` | UI state, focus, touch target, responsive regressions, and rendered behavior are not caught by Vitest or static smoke. | Quality lead; Design system owner | Design component map; UX accessibility audit; `scripts/smoke-accessibility-static.mjs` | High | Current |
| `TEST-COV-GAP-003` | Completed manual smoke evidence is missing. | Product shipped features; core UX flows; native and release asset items | Manual checklist exists but no completed run is recorded. | Quality lead; Operations owner | manual smoke checklist; Testing validation report | High | Current |
| `TEST-COV-GAP-004` | Native release validation is missing; web favicon export smoke exists. | `product-feature-018`; `DESIGN-COMP-012`; `UX-FLOW-011` | iOS/Android release readiness cannot be claimed from web export or Expo config alone. | Operations owner; Quality lead | manual smoke checklist; workflow map; `scripts/smoke-web-export.mjs` | High | Current |
| `TEST-COV-GAP-005` | Backend/API, persistence, and event contract tests are unknown because contracts are unshipped. | `DEV-API-018`; `DEV-API-019`; `DEV-DATA-101` through `DEV-DATA-109` | Future services would introduce auth, validation, migration, privacy, and error-handling risk. | Architecture review board; Engineering lead; Quality lead | Development API map; Development data model map | High | Current |
| `TEST-COV-GAP-006` | User-value, market, and business readiness evidence is missing. | `UX-FLOW-008`; `product-feature-013`; Business-dependent coverage claims | Templates and plans are not completed user-test evidence. | UX researcher; Business owner; Quality lead | user testing plan; Business domain | Medium | Current |

## Outdated Test Report

| Finding ID | Finding | Evidence | Required action | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `TEST-OUTDATED-001` | No outdated automated test was proven. | The four current Vitest files pass through `npm test` and `bash scripts/diff-gate.sh`. | Reassess after source behavior, test config, or package scripts change. | High | Current |
| `TEST-OUTDATED-002` | Manual smoke evidence is missing, so it cannot be evaluated for freshness. | Checklist exists without completed run artifact. | Store dated smoke results before readiness claims. | High | Current |

## Flaky Test Report

| Finding ID | Finding | Evidence | Required action | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `TEST-FLAKY-001` | No flaky test evidence found. | Local `npm test` and `bash scripts/diff-gate.sh` passed; no flaky-test log or retry evidence found in repo artifacts. | Reassess if CI/local runs show nondeterministic failures. | Medium | Current |

## Duplicated Test Report

| Finding ID | Finding | Evidence | Required action | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `TEST-DUP-001` | No harmful duplicate tests found. | `scoring.test.ts`, `reasonChips.test.ts`, `tagLabels.test.ts`, and `budgetValidation.test.ts` cover related but distinct responsibilities. | Keep overlap intentional around hidden-field protection and user-safe labels. | High | Current |
| `TEST-DUP-002` | Adapter safety is partly covered through scoring tests rather than dedicated adapter tests. | `DEV-API-010`; `DEV-DATA-017`; `scoring.test.ts` | Add focused adapter tests before changing card/details projections. | High | Current |

## Recommended Test Backlog

| Backlog ID | Recommendation | Covers | Priority | Owner | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `TEST-BACKLOG-001` | Add automated web route smoke for budget -> preferences -> results -> details, invalid budget, empty results, and details not-found. | `DEV-API-001` through `DEV-API-005`; `UX-FLOW-001` through `UX-FLOW-005`; `SERVICE-APP-ROUTES` | high | Quality lead; Engineering lead | manual smoke checklist; API map | High | Current |
| `TEST-BACKLOG-002` | Add focused rendered component tests or a documented manual component checklist for Button, preference chips, result cards, empty state, and budget input. | `DESIGN-COMP-002`, `DESIGN-COMP-004`, `DESIGN-COMP-006`, `DESIGN-COMP-007`, `DESIGN-COMP-008` | high | Quality lead; Design system owner | Design component map | High | Current |
| `TEST-BACKLOG-003` | Record manual smoke results for desktop, tablet, mobile web, native placeholders, hidden fields, Rzeszow copy, and release assets. | Product shipped features; `UX-FLOW-011`; `DESIGN-COMP-012` | high | Quality lead; Operations owner | manual smoke checklist | High | Current |
| `TEST-BACKLOG-004` | Add interactive accessibility evidence for keyboard traversal, focus recovery, screen-reader announcements, rendered touch targets, and native assistive technology. | UX accessibility issues; Design components | high | Quality lead; UX researcher; Design system owner | UX accessibility audit; Design component map; `scripts/smoke-accessibility-static.mjs` | High | Current |
| `TEST-BACKLOG-005` | Add dedicated adapter tests for `toRecommendationCard` and `toRecommendationDetails` before changing user-safe display fields. | `DEV-API-010`; `DEV-DATA-017`; result cards/details | medium | Engineering lead; Quality lead | API map; data model map | High | Current |
| `TEST-BACKLOG-006` | Define contract/integration/migration/security test requirements before backend, provider, persistence, feedback, auth, analytics, or event work begins. | `DEV-API-018`; `DEV-API-019`; `DEV-DATA-101` through `DEV-DATA-109` | future-high | Architecture review board; Engineering lead; Quality lead | API map; data model map; security/privacy context | High | Current |
| `TEST-BACKLOG-007` | Define performance thresholds or benchmark smoke for recommendation flow and web build before performance claims. | performance readiness claims | medium | Architecture review board; Quality lead | `docs/VERIFY_MATRIX.md`; Testing open questions | Medium | Review soon |
| `TEST-BACKLOG-008` | Store controlled user-test summaries and link them to Product, UX, Business, and Testing claims. | `UX-FLOW-008`; user-value and market-readiness claims | medium | UX researcher; Business owner; Quality lead | user testing plan; feedback template | Medium | Current |

## Agent Usage Notes

- Treat `covered` as current-scope coverage only; it does not imply release readiness for rendered UI, native, accessibility, or business outcomes.
- Treat `partially covered` as requiring targeted validation before changing the related source or making readiness claims.
- Treat `unknown` as a stop sign for future implementation until contracts, owners, and validation requirements exist.
- Refresh this map after changes to Product features, UX flows, Design components, Development APIs, data models, service modules, tests, scripts, workflows, or Business/user-test evidence.
