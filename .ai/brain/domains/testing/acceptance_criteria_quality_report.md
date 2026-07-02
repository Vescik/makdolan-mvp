# Acceptance Criteria Quality Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-acceptance-criteria-quality-report` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Reviews Product feature and user-story acceptance criteria for testability, missing detail, domain links, and testing implications. Proposed rewrites are not Product approval. |
| domain | Testing |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable mirror: `.ai/brain/domains/testing/acceptance_criteria_quality_report.json`.

## Source Policy

Primary Product sources are `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md`, and `docs/product/USER_STORIES.md`.

Routing and gap sources are `.ai/brain/domains/product/feature_inventory.json`, `.ai/brain/domains/ux/flow_inventory.json`, `.ai/brain/domains/ux/screen_state_map.json`, `.ai/brain/domains/design/component_map.json`, `.ai/brain/domains/development/api_map.json`, `.ai/brain/domains/testing/coverage_map.json`, and `.ai/brain/domains/testing/test_strategy.json`.

Generated domain maps are used for routing and gap context only. Original source documents, source code, tests, and validation evidence remain authoritative.

## Quality Status Rules

| Status | Meaning |
| --- | --- |
| `ready` | Acceptance criteria are specific and testable enough for the current stated scope, with Product, UX, Development, and Testing links present or non-applicable. |
| `partial` | Acceptance criteria exist but need stronger detail, domain links, rendered evidence, success thresholds, or coverage before readiness claims. |
| `missing` | No usable acceptance criteria exist for the item beyond approval or placeholder language. |
| `untestable` | Criteria cannot be validated as written because they are contradictory, conditional on unknown tooling/evidence, scope-only statements, or missing pass/fail thresholds. |
| `unknown` | Item is too unclear or future-facing to evaluate beyond explicit `TBD`. |

## Summary

| Metric | Count |
| --- | ---: |
| Reviewed items | 32 |
| Product features | 24 |
| User stories | 8 |
| Ready | 4 |
| Partial | 12 |
| Missing | 7 |
| Untestable | 9 |
| Issues | 16 |
| Missing criteria entries | 8 |
| Untestable criteria entries | 10 |

Confidence: High for current shipped feature criteria; Medium for proposed/future criteria.

Freshness: Current as of 2026-07-01.

## Acceptance Criteria Quality Report

| Item | Type | Quality | Specific | Testable | User-centered | Complete | Domain links | Testing implication |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `product-feature-001` Budget-first search | feature | `partial` | partial | pass | pass | partial | UX-FLOW-001/003; Budget TextInput; `validateBudgetInput`; scoring | Partially covered by unit tests and manual smoke requirements; rendered flow evidence still needed. |
| `product-feature-002` Rzeszow test market | feature | `partial` | partial | partial | pass | partial | UX-FLOW-006; screen copy; local seed exports | Unit coverage exists for data/scoring; rendered market-copy evidence is manual-required. |
| `product-feature-003` Manual location input | feature | `untestable` | fail | fail | partial | fail | Manual-location UX/Development links are `TBD` | Do not write manual-location tests until Product resolves fixed Rzeszow versus manual location. |
| `product-feature-004` Simple preference selection | feature | `partial` | pass | pass | pass | partial | UX-FLOW-002; Preference chip; tag parser/labels | Helper coverage exists; rendered preference-chip and empty-state evidence remains partial. |
| `product-feature-005` Deterministic ranked recommendations | feature | `ready` | pass | pass | pass | pass | UX-FLOW-001/004; scoring/ranking helpers | Current local deterministic criteria are covered by `scoring.test.ts`. |
| `product-feature-006` Simple result cards | feature | `partial` | partial | pass | pass | partial | UX-SCREEN-003; result card; reason/tag chips | Product Decisions v2 approves 1 to 3 matching tags and up to 3 safe reason chips; rendered cards still need future UI evidence. |
| `product-feature-007` Recommendation details | feature | `partial` | partial | pass | pass | partial | UX-FLOW-005; details route; reason/tag chips | Helper coverage exists; rendered details route evidence is manual-required. |
| `product-feature-008` Empty and invalid states | feature | `partial` | partial | pass | pass | partial | UX-FLOW-003/004; Budget TextInput; Empty-state panel | Unit coverage exists for helpers; rendered recovery and accessibility evidence needed. |
| `product-feature-009` Controlled Rzeszow seed data | feature | `ready` | pass | pass | partial | pass | UX-FLOW-006; local seed exports | Current source-controlled seed constraints are covered by scoring tests. |
| `product-feature-010` Internal reliability metadata | feature | `ready` | pass | pass | n/a | pass | Hidden from UI; scoring/view models | Current hidden-field and metadata behavior is covered by helper tests. |
| `product-feature-011` Price-estimate copy | feature | `partial` | partial | partial | pass | partial | UX-FLOW-006; screen text; view models | Copy criteria are valid but rendered placement/evidence are incomplete. |
| `product-feature-012` Profile/local preferences placeholder | feature | `untestable` | partial | fail | partial | fail | UX-FLOW-007; profile route | Route existence is observable, but approved active-use criteria are missing. |
| `product-feature-013` Basic recommendation feedback | feature | `missing` | partial | fail | pass | fail | UX-FLOW-009; no current screen | Needs Product approval, privacy, data model, UX, and tests before implementation. |
| `product-feature-014` Local persistence for last budget/preferences | feature | `untestable` | fail | fail | partial | fail | Candidate only | Evidence threshold and persisted fields are `TBD`. |
| `product-feature-015` Provider boundary for future place discovery | feature | `missing` | fail | fail | partial | fail | Provider/API contracts `TBD` | Requires provider contract, security/privacy stance, and contract/integration tests. |
| `product-feature-016` Production data reliability process | feature | `untestable` | fail | fail | partial | fail | Data process `TBD` | Needs reliability thresholds and validation workflow. |
| `product-feature-017` Automated web E2E smoke | feature | `untestable` | fail | fail | n/a | fail | Harness `TBD` | Keep as uncovered until harness, scope, cadence, and pass criteria are approved. |
| `product-feature-018` Native smoke readiness | feature | `untestable` | fail | fail | n/a | fail | UX-FLOW-011; native targets | Native readiness remains blocked without environment, commands, and evidence path. |
| `product-feature-019` Expanded seed coverage | feature | `untestable` | fail | fail | partial | fail | Depends on tester feedback | Target categories, budget bands, and source quality thresholds are `TBD`. |
| `product-feature-020` Analytics dashboard | feature | `missing` | fail | fail | partial | fail | Analytics contract `TBD` | Needs metrics, privacy, events, dashboard users, and validation gates. |
| `product-feature-021` Best value and advanced personalization | feature | `untestable` | fail | fail | partial | fail | Future Product decision | Do not extend scoring tests until Product approves behavior. |
| `product-feature-022` Distance-aware, delivery-aware, maps, ordering, and payments | feature | `missing` | fail | fail | partial | fail | Explicitly out of MVP | Future work requires Product decision, security/privacy review, rollback, and tests. |
| `product-feature-023` Food assistant or AI chat | feature | `missing` | fail | fail | partial | fail | Explicitly out as MVP main interface | Future Product approval required before acceptance/test design. |
| `product-feature-024` Restaurant self-service or owner tools | feature | `missing` | fail | fail | partial | fail | Future Product/Business scope | Future Product and Business approval required before acceptance/test design. |
| `product-story-quick-food-decision-by-budget` | user_story | `partial` | partial | partial | pass | partial | UX-FLOW-001/003; budget route | Manual/default location language conflicts with current fixed Rzeszow context. |
| `product-story-choose-simple-preferences` | user_story | `partial` | pass | pass | pass | partial | UX-FLOW-002/004; preferences route | Covered by helper tests plus manual smoke requirement; rendered evidence remains partial. |
| `product-story-view-simple-recommendations` | user_story | `partial` | partial | pass | pass | partial | UX-SCREEN-003; results route | Reconcile tag/reason requirement and add rendered card evidence. |
| `product-story-open-recommendation-details` | user_story | `partial` | partial | pass | pass | partial | UX-FLOW-005; details route | Rendered details evidence remains manual-required. |
| `product-story-basic-recommendation-feedback` | user_story | `missing` | partial | fail | pass | fail | UX-FLOW-009; no current screen | No current UI, data model, privacy handling, or tests. |
| `product-story-price-may-vary` | user_story | `partial` | partial | partial | pass | partial | UX-FLOW-006; screen text | Exact required screens and evidence method need Product/Testing alignment. |
| `product-story-seed-rzeszow-menu-data` | user_story | `untestable` | partial | partial | partial | fail | Local seed exports | "Replace without code changes" conflicts with current source-controlled seed data. |
| `product-story-review-data-quality-later` | user_story | `ready` | pass | pass | pass | pass | Internal reliability metadata; hidden from primary MVP UI | Current metadata and hidden-field behavior are covered by helper tests for MVP scope. |

## Issue Report

| Issue | Item | Type | Severity | Missing detail | Affected domains | Proposed rewrite | Testing implication |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `AC-ISSUE-001` | `product-feature-003` | contradictory or stale criteria | High | Manual location is not present in shipped UI. | Product; UX; Development; Testing; Operations | Proposed rewrite: For the current MVP, the app clearly communicates fixed Rzeszow test-market context and does not expose manual location input; any manual location input requires a new Product decision, UX flow, validation rules, and tests. | Defer manual-location tests; add fixed Rzeszow copy smoke. |
| `AC-ISSUE-002` | `product-feature-006` | coverage gap | Medium | Result-card tag and safe reason-chip scope is approved, but rendered card evidence is still incomplete. | Product; UX; Design; Development; Testing | Proposed rewrite: Each result card shows restaurant or brand, menu item name, estimated PLN price, 1 to 3 matching tags, up to 3 safe reason chips, and no internal fields. | Add card adapter/rendered tests only when future UI validation tooling is approved. |
| `AC-ISSUE-003` | `product-feature-011` | coverage gap | Medium | Exact screen placement and evidence for estimated-price copy are incomplete. | Product; UX; Design; Development; Testing | Proposed rewrite: Home, results, and details screens include user-facing estimated-price or price-may-vary copy; rendered web/native smoke evidence records that the copy is visible and does not guarantee price or availability. | Add manual smoke or rendered UI tests for copy. |
| `AC-ISSUE-004` | `product-feature-013` | missing implementation contract | High | Feedback lacks UI, data, storage, privacy, abuse handling, and tests. | Product; UX; Design; Architecture; Development; Testing; Operations; Business | Proposed rewrite: Feedback remains out of current shipped scope until Product approves the target screen, stored fields, privacy boundaries, success metric, UX states, and validation plan. | Block feedback completion without contract, privacy, accessibility, and persistence tests. |
| `AC-ISSUE-005` | `product-feature-014` | untestable trigger | Medium | Persistence trigger and persisted fields are undefined. | Product; UX; Architecture; Development; Testing | Proposed rewrite: Promote local persistence only after a dated user-test or analytics record shows repeated-search need; criteria must list persisted fields, retention behavior, reset behavior, and cross-platform validation. | Defer persistence tests until storage scope is approved. |
| `AC-ISSUE-006` | `product-feature-015` | missing criteria | High | Provider, data contract, privacy, failures, and acceptance are missing. | Product; Architecture; Development; Testing; Operations | Proposed rewrite: Provider discovery is blocked until an approved provider contract defines request/response data, auth/secrets, privacy boundaries, fallback behavior, monitoring, and contract/integration tests. | Future provider work requires contract, integration, security, failure-mode, and monitoring tests. |
| `AC-ISSUE-007` | `product-feature-016` | untestable threshold | High | Reliability stance has no pass/fail threshold. | Product; Architecture; Development; Testing; Operations; Business | Proposed rewrite: Public testing requires a documented reliability threshold for price freshness, confidence, source review, stale-row handling, and rollback before public-data readiness can pass. | Add data quality validation and release blockers before public-data claims. |
| `AC-ISSUE-008` | `product-feature-017` | untestable tooling condition | Medium | E2E harness, route list, browser targets, and pass criteria are missing. | Product; UX; Design; Development; Testing; Operations | Proposed rewrite: Automated web E2E is ready to implement only after the team approves a harness, target flows, viewport matrix, required assertions, CI cadence, and failure handling. | Use manual smoke until harness exists. |
| `AC-ISSUE-009` | `product-feature-018` | untestable environment condition | High | Native smoke environment, devices, commands, and evidence path are `TBD`. | Product; UX; Design; Development; Testing; Operations | Proposed rewrite: Native smoke readiness requires named iOS and Android targets, command or manual steps, required screens, release asset checks, pass/fail criteria, and dated evidence before mobile readiness is claimed. | Native readiness remains blocked. |
| `AC-ISSUE-010` | `product-feature-019` | untestable scope trigger | Medium | Target categories, budget bands, and feedback threshold are missing. | Product; Development; Testing; Operations; Business | Proposed rewrite: Expanded seed coverage starts only after a feedback record identifies missing categories or budget bands; acceptance criteria list added rows, required metadata, confidence threshold, and scoring tests. | Add seed tests only after Product defines target gaps. |
| `AC-ISSUE-011` | `product-feature-020` | missing criteria | High | Analytics metrics, events, privacy, users, and validation are missing. | Product; UX; Design; Architecture; Development; Testing; Operations; Business | Proposed rewrite: Analytics remains blocked until Product and Business approve metric definitions, event schema, privacy constraints, retention, dashboard audience, and validation gates. | Future analytics requires privacy/security review and event/data tests. |
| `AC-ISSUE-012` | `product-feature-021` | future scope gap | Medium | Advanced personalization lacks approved behavior. | Product; UX; Design; Architecture; Development; Testing; Business | Proposed rewrite: Advanced personalization remains out of current scope until Product approves specific filters, ranking behavior, user controls, fairness/safety constraints, and measurable outcomes. | Do not extend scoring tests beyond current deterministic scope. |
| `AC-ISSUE-013` | `product-feature-022` | out-of-scope acceptance gap | High | Maps, delivery, ordering, and payments are out of MVP and lack future criteria. | Product; UX; Design; Architecture; Development; Testing; Operations; Business | Proposed rewrite: These capabilities remain excluded from MVP; any future approval must create separate Product scope, UX flows, security/privacy review, provider/payment contracts, rollback, and tests. | Block any implementation without new Product decision and security/release plan. |
| `AC-ISSUE-014` | `product-story-seed-rzeszow-menu-data` | implementation mismatch | High | No-code seed replacement conflicts with current source-controlled seed data. | Product; Architecture; Development; Testing; Operations | Proposed rewrite: For the current local MVP, seed data is reviewed through source changes and scoring tests; replacement without code changes is future data-pipeline scope requiring separate approval and validation. | Do not claim no-code replacement. |
| `AC-ISSUE-015` | `product-features-with-success-metric-gaps` | missing success threshold | Medium | Several metric signals have no numeric threshold or source. | Product; UX; Testing; Business | Proposed rewrite: Each readiness-relevant feature lists one measurable success signal, threshold, data source, owner, and review cadence, or explicitly states that no metric gates MVP completion. | Testing cannot validate Product/Business success until thresholds exist. |
| `AC-ISSUE-016` | `shipped-rendered-ui-criteria` | coverage gap | High | Current automated tests mostly cover helpers and domain logic, not rendered UI. | Product; UX; Design; Development; Testing; Operations | Proposed rewrite: Shipped UI criteria pass only after helper tests pass and either route/component automation or dated manual smoke evidence covers the rendered web/native states. | Keep readiness partial until manual smoke or rendered UI tests are recorded. |

## Missing Criteria List

| Item | Missing criteria | Severity | Affected domains |
| --- | --- | --- | --- |
| `product-feature-013` | Approved current-scope feedback UI, storage, privacy, and success criteria. | High | Product; UX; Architecture; Development; Testing |
| `product-feature-015` | Provider contract and acceptance criteria. | High | Product; Architecture; Development; Testing; Operations |
| `product-feature-020` | Analytics metric, event, privacy, dashboard, and validation criteria. | High | Product; Business; Architecture; Development; Testing; Operations |
| `product-feature-022` | Future approved criteria for distance, delivery, maps, ordering, or payments. | High | Product; Architecture; Development; Testing; Operations; Business |
| `product-feature-023` | Future approved criteria for food assistant or AI chat. | Medium | Product; UX; Architecture; Development; Testing |
| `product-feature-024` | Future approved criteria for restaurant owner tools. | Medium | Product; Business; UX; Development; Testing |
| `product-story-basic-recommendation-feedback` | Current implementation contract and privacy-aware acceptance details. | High | Product; UX; Architecture; Development; Testing |
| `product-features-with-success-metric-gaps` | Numeric success thresholds or explicit no-metric decision for most Product success signals. | Medium | Product; Testing; Business |

## Untestable Criteria List

| Item | Criterion | Reason | Severity |
| --- | --- | --- | --- |
| `product-feature-003` | User can continue with mocked/default location or manual location. | Manual location is not present in shipped UI and fixed Rzeszow context appears to be current implementation. | High |
| `product-feature-012` | Route exists / no approved active use. | Existence is observable, but active-use acceptance is unresolved. | Medium |
| `product-feature-014` | Implement only if multiple testers ask for it or repeated-search evidence proves value. | Evidence threshold and data source are undefined. | Medium |
| `product-feature-016` | Public testing needs a clearer data reliability stance. | The statement is a need, not a pass/fail criterion. | High |
| `product-feature-017` | Add only if a stable harness can be introduced with low risk. | Harness, low-risk definition, route scope, and pass/fail criteria are undefined. | Medium |
| `product-feature-018` | Run and record iOS/Android smoke checks before mobile or broader testing if tooling is available. | Tooling availability, commands, target devices, and pass criteria are undefined. | High |
| `product-feature-019` | Expand only after tester feedback identifies missing categories or budget bands. | Feedback threshold and target coverage are undefined. | Medium |
| `product-feature-021` | Explicitly future / not MVP. | Scope boundary is clear, but no future testable behavior is defined. | Medium |
| `product-story-seed-rzeszow-menu-data` | Seed data can be reviewed and replaced without code changes. | Current seed data is source-controlled code, so no-code replacement is not current-scope testable. | High |
| `product-story-price-may-vary` | The app uses simple copy such as estimated price or price may vary by location. | Testable in principle, but exact required screens and evidence method are not fully specified. | Medium |

## Suggested Improved Criteria

These are proposal-only rewrites. They must not be treated as accepted Product decisions unless promoted into a canonical Product source.

| Item | Proposed rewrite |
| --- | --- |
| `product-feature-003` | Proposed rewrite: Current MVP accepts fixed Rzeszow test-market context only; manual location remains out of scope until Product approves a separate flow, validation rules, and tests. |
| `product-feature-006` | Proposed rewrite: Result cards show restaurant or brand, menu item, estimated PLN price, and Product-approved tags/reasons while hiding distance, score, confidence, source metadata, source URL, lastVerifiedAt, scoring breakdown, and price observations. |
| `product-feature-011` | Proposed rewrite: The home, result, and detail screens include visible estimated-price or price-may-vary copy, and no screen guarantees item price or availability. |
| `product-feature-013` | Proposed rewrite: Feedback is not ready for implementation until Product defines the target screen, useful/not-useful actions, stored fields, privacy constraints, failure behavior, and success metric. |
| `product-feature-016` | Proposed rewrite: Public test data readiness passes only when every public-test row has source, lastVerifiedAt, confidence, freshness status, stale-row handling, and a documented review owner. |
| `product-feature-018` | Proposed rewrite: Native smoke readiness passes when a dated iOS and Android smoke record covers budget entry, preferences, results, details, invalid/empty states, navigation, app icons, and any platform-specific failures. |
| `product-story-seed-rzeszow-menu-data` | Proposed rewrite: In the current MVP, seed data changes require source review and scoring tests; no-code replacement is future data-pipeline scope. |
| `shipped-rendered-ui-criteria` | Proposed rewrite: Rendered UI criteria require helper/domain tests plus manual smoke or automated route/component evidence for the relevant screens and states. |

## Testing Implication Report

| ID | Summary | Affected items | Recommended backlog | Severity |
| --- | --- | --- | --- | --- |
| `AC-TEST-IMP-001` | Manual location scope must be resolved before tests. | `product-feature-003`; budget user story | Add fixed Rzeszow context smoke now; defer manual-location tests. | High |
| `AC-TEST-IMP-002` | Rendered UI evidence is the biggest gap for shipped criteria. | Budget, market copy, preferences, cards, details, invalid/empty, price copy | Record manual smoke evidence or add route/component automation. | High |
| `AC-TEST-IMP-003` | Future feature categories need Product approval and implementation contracts before test design. | Feedback, persistence, provider, analytics, personalization, maps/payments, AI, owner tools | Keep tests as `TBD` until decisions, UX flows, contracts, models, and security/privacy notes exist. | High |
| `AC-TEST-IMP-004` | Native smoke and data reliability acceptance need concrete pass/fail thresholds. | Data reliability; native smoke | Define thresholds, environments, commands/steps, evidence paths, and release blockers. | High |
| `AC-TEST-IMP-005` | Success metrics are not validation gates until thresholds exist. | Product/Business metric gaps | Add thresholds or explicit no-metric decisions before using metric success as acceptance evidence. | Medium |

## Agent Usage Notes

- Use this report before converting Product criteria into tests or release gates.
- Treat every recommended rewrite as proposal-only until Product accepts it in a canonical Product source.
- Do not use partial criteria quality as a coverage pass; cross-check `coverage_map.json` and completed validation evidence.
- Refresh this report after Product feature inventory, user stories, UX flows, screen-state map, Design component map, Development APIs, coverage map, or test strategy changes.
