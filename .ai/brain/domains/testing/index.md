# Testing Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Owns test strategy, coverage mapping, quality gates, validation rules, release-readiness evidence, and explicit test gaps. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Ownership

Owns validation profile routing, local and remote gate mapping, test-level coverage knowledge, test gap reporting, manual smoke requirements, release validation evidence, and cross-domain testing dependencies.

Does not own Product approval, UX behavior design, Design visual policy, Architecture implementation boundaries, Development source ownership, Operations publication approval, or Business success metrics.

## Test Strategy

Detailed strategy artifacts:

- Human-readable: `.ai/brain/domains/testing/test_strategy.md`.
- Machine-readable: `.ai/brain/domains/testing/test_strategy.json`.

The detailed strategy defines required test levels, quality gates, release-blocking criteria, naming conventions, test data rules, mocking rules, CI requirements, and missing testing capabilities for MIP-E2-TEST-003. It is policy and routing knowledge; executable tests, package scripts, gate scripts, workflows, and completed manual evidence remain the proof sources.

| Test level | Current status | Evidence | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Unit tests | Implemented for pure logic and helpers. | `src/domain/recommendations/*.test.ts`; `src/screens/budgetValidation.test.ts`; `vitest.config.ts` | High | Current | Vitest discovers `src/**/*.test.ts`. |
| Integration tests | Missing/TBD. | Repo inspection; `development/api_map.md` | High | Current | No backend/API/persistence integration surface is shipped. |
| End-to-end tests | Missing/TBD. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; repo inspection | High | Current | No Playwright, Cypress, Detox, or equivalent harness found. |
| Contract tests | Missing/TBD. | `development/api_map.md`; `architecture/system_boundary_map.md` | High | Current | Backend/API/event contracts are not shipped. |
| Accessibility tests | Manual-required/TBD. | `ux/accessibility_audit.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current | Requirements exist; completed keyboard/focus/screen-reader/contrast evidence is not recorded. |
| Visual regression tests | Missing/TBD. | `design/component_map.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current | No screenshot baseline or visual regression tool found. |
| Performance tests | Missing/TBD. | `docs/VERIFY_MATRIX.md`; repo inspection | Medium | Review soon | No thresholds or benchmark scripts are configured. |
| Security tests | Partial/manual-required. | `project-context/SECURITY_PRIVACY.md`; `validation-profiles.md`; `development/api_map.md` | High | Current | No backend/security test suite exists; source diff and security preflight are required for sensitive scopes. |
| Test data checks | Implemented for local recommendation seed data. | `src/domain/recommendations/scoring.test.ts`; `mockRecommendations.ts` | High | Current | Tests cover brands, outlets, menu items, price bands, tags, confidence, and Rzeszow constraints. |
| Release validation | Partial/TBD. | `scripts/diff-gate.sh`; `.github/workflows/verify-mobile-web.yml`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current | Web build is gated; native production build and release asset rendering are not proven. |

## Coverage Matrix

| Area | Current coverage | Automated evidence | Manual or missing evidence | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| Budget validation | Automated unit coverage. | `src/screens/budgetValidation.test.ts` | Rendered form error announcement and focus behavior TBD. | `budgetValidation.test.ts`; `ux/accessibility_audit.md` | High | Current |
| Recommendation scoring | Automated unit coverage. | `src/domain/recommendations/scoring.test.ts` | Full route smoke and UI rendering TBD. | `scoring.test.ts`; `manual smoke checklist` | High | Current |
| Seed data quality | Automated unit coverage. | `scoring.test.ts` | Real price accuracy and public data reliability TBD. | `scoring.test.ts`; `product/feature_inventory.md` | High | Current |
| Preference tags and labels | Automated unit coverage. | `tagLabels.test.ts`; `scoring.test.ts` | Preference chip rendered accessibility smoke TBD. | `tagLabels.test.ts`; `design/component_map.md` | High | Current |
| Reason chips and hidden fields | Automated helper coverage. | `reasonChips.test.ts`; `scoring.test.ts` | Rendered result/detail card smoke TBD. | `reasonChips.test.ts`; `product/feature_inventory.md` | High | Current |
| Root, preferences, results, details, profile routes | No automated route/e2e coverage. | None found. | Manual smoke checklist required. | `development/api_map.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Shared UI primitives | No component/widget tests. | None found. | Manual responsive, focus, touch-target, and contrast checks required. | `design/component_map.md`; repo inspection | High | Current |
| UX flows and screen states | Unit tests cover underlying helpers only. | `budgetValidation.test.ts`; recommendation tests | Flow-level browser/native smoke TBD. | `ux/flow_inventory.md`; `ux/screen_state_map.md` | High | Current |
| Accessibility | Requirements mapped, no completed evidence recorded. | None found beyond helper tests. | Keyboard, focus, screen-reader, contrast, touch-target, native a11y smoke TBD. | `ux/accessibility_audit.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| API contracts | No shipped backend/API contracts. | Not applicable to current local-only app. | Contract tests required before backend/API implementation. | `development/api_map.md`; `architecture/system_boundary_map.md` | High | Current |
| Data models | Shipped TypeScript data shapes have unit coverage where used. | `scoring.test.ts`; `tagLabels.test.ts`; `budgetValidation.test.ts` | Persistence/migration validation TBD. | `development/data_model_map.md` | High | Current |
| CI gates | Configured local/remote app checks. | `scripts/diff-gate.sh`; `.github/workflows/verify-mobile-web.yml` | Remote run pass evidence TBD locally. | scripts/workflows | High | Current |
| Native release | Placeholder/manual only. | None found. | iOS/Android production build, launcher icon, adaptive icon evidence TBD. | `verify-mobile-web.yml`; manual smoke checklist | High | Current |

## Detailed Coverage Map

Use `.ai/brain/domains/testing/coverage_map.md` and `.ai/brain/domains/testing/coverage_map.json` for MIP-E2-TEST-002 item-level mapping across Product features, Development APIs, Design components, UX flows, Development data models, and service/module areas.

The detailed map distinguishes `covered`, `partially covered`, `uncovered`, and `unknown` items. It also records critical uncovered areas, outdated-test findings, flaky-test findings, duplicate-test findings, and a recommended test backlog with source, confidence, and freshness.

## Acceptance Criteria Quality

Use `.ai/brain/domains/testing/acceptance_criteria_quality_report.md` and `.ai/brain/domains/testing/acceptance_criteria_quality_report.json` for MIP-E2-TEST-004 acceptance criteria validation across Product features and user stories.

The report reviews 24 Product features and 8 user stories. It assigns each reviewed item a quality status of `ready`, `partial`, `missing`, `untestable`, or `unknown`; flags 16 criteria issues; lists missing criteria and untestable criteria; marks suggested rewrites as proposal-only; and records Testing implications for rendered UI, manual location scope, future feature contracts, native smoke, data reliability, and success-metric gaps.

| Criteria area | Current status | Evidence | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Current deterministic recommendation criteria | Ready/partial depending on rendered evidence. | Product feature inventory; scoring tests; coverage map | High | Current | Pure scoring and seed-data criteria are strongest. |
| Shipped rendered UI criteria | Partial. | Coverage map; manual smoke checklist; UX and Design maps | High | Current | Budget, preferences, results, details, invalid/empty states, and price copy still need rendered smoke or component/route automation evidence. |
| Manual location criteria | Untestable. | User stories; Product feature inventory; current HomeBudgetScreen evidence | High | Current | Current MVP appears fixed to Rzeszow context; manual location requires Product decision before tests. |
| Proposed/future feature criteria | Missing or untestable. | Product feature inventory; roadmap/backlog sources; Testing strategy | Medium | Review soon | Feedback, persistence, provider, analytics, advanced personalization, maps/payments, AI, and owner tools need Product approval and implementation contracts before test design. |
| Native smoke and data reliability criteria | Untestable until thresholds and evidence paths exist. | Testing strategy; Operations domain; feature inventory | High | Current | Native environments, pass/fail steps, and data reliability thresholds are TBD. |

## Quality Gates

| Gate ID | Gate | Required evidence | Blocks release/readiness when missing? | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| `TEST-GATE-001` | Focused Testing domain structural check | Required sections, sources, coverage matrix, quality gates, gaps, dependencies, and validation evidence pass. | Yes for TEST-001 completion. | This domain; `DOMAIN_SCHEMA.yaml` | High | Current |
| `TEST-GATE-002` | Full local confidence gate | `bash scripts/diff-gate.sh` passes diff hygiene, typecheck, lint, tests, and web build. | Yes for meaningful/broad changes. | `scripts/diff-gate.sh`; validation profiles | High | Current |
| `TEST-GATE-003` | AI Brain freshness gate | `npm run brain:index` and `npm run brain:health` pass. | Yes for AI Brain/domain changes. | package scripts; AI Brain governance | High | Current |
| `TEST-GATE-004` | Remote CI gate | GitHub workflow runs typecheck, test, lint, and web build successfully. | Yes before merge when configured/required. | `.github/workflows/verify-mobile-web.yml`; `epic-pr-review.yml` | High | Current |
| `TEST-GATE-005` | Manual flow smoke | Budget -> preferences -> results -> details, hidden fields, responsive, native placeholder, and release assets recorded. | Yes before release-readiness claims. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `TEST-GATE-006` | Phase certificate gate | Local phase certificate PASS and checker passes before push/PR update. | Yes before publication. | `docs/local-phase-certification.md`; `scripts/check-phase-certificate.sh` | High | Current |
| `TEST-GATE-007` | Final release gate | Final epic certification and release workflow inputs pass from `main`. | Yes before GitHub Release. | `final-epic-certification.yml`; `create-github-release.yml` | High | Current |

## Test Gap Report

| Gap ID | Gap | Affected domains | Severity | Required before | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `TEST-GAP-001` | No automated route/browser/native E2E coverage. | Product; UX; Development; Operations | High | Broader user testing or release-readiness claims. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; repo inspection | High | Current |
| `TEST-GAP-002` | No component/widget rendered-state tests. | Design; UX; Development | High | Component library formalization or broad UI changes. | `design/component_map.md` | High | Current |
| `TEST-GAP-003` | Accessibility requirements are mapped but not executed as evidence. | UX; Design; Testing | High | Accessibility readiness claims. | `ux/accessibility_audit.md` | High | Current |
| `TEST-GAP-004` | No visual regression or screenshot baseline. | Design; Testing | Medium | Visual-regression-sensitive work or design readiness claims. | `design/component_map.md`; manual smoke checklist | High | Current |
| `TEST-GAP-005` | No backend/API contract or integration tests. | Architecture; Development; Operations | High future risk | Backend/API implementation. | `development/api_map.md`; `architecture/system_boundary_map.md` | High | Current |
| `TEST-GAP-006` | No database migration/schema tests. | Architecture; Development; Operations | High future risk | Persistence implementation. | `development/data_model_map.md` | High | Current |
| `TEST-GAP-007` | No native production build or release asset validation path. | Operations; Design; Testing | High | Mobile release readiness. | `verify-mobile-web.yml`; manual smoke checklist | High | Current |
| `TEST-GAP-008` | No performance thresholds or benchmark scripts. | Architecture; Development; Operations | Medium | Performance/readiness claims. | `docs/VERIFY_MATRIX.md`; repo inspection | Medium | Review soon |
| `TEST-GAP-009` | No completed controlled user-test results. | Product; UX; Business; Testing | Medium | User-value or market-readiness claims. | `docs/testing/USER_TEST_FEEDBACK_TEMPLATE.md`; Business domain | Medium | Review soon |

## Release-Blocking Criteria

- Any required local validation command fails.
- Any source or workflow change lacks matching test/gate evidence or a documented skip reason.
- Route, UI, accessibility, visual, or native readiness is claimed without manual or automated evidence.
- Backend/API, persistence, auth, provider, user feedback, analytics, exact-location, or production data work appears without contract/security/integration tests.
- Phase certificate is missing, stale, failing, or mismatched before push/PR update.
- Final release certification is missing or failing before GitHub Release creation.

## Agent Usage Notes

- Treat automated coverage as limited to the four current Vitest test files unless new tests are added.
- Use `test_strategy.md` or `test_strategy.json` to choose test level, owner, gate, failure handling, and missing capability before planning or certifying work.
- Treat manual smoke checklist items as requirements until a completed smoke record exists.
- Treat CI workflow YAML as configured gates, not successful remote execution evidence.
- Refresh this domain after any package script, test config, test file, CI workflow, gate script, route, UI, API, data model, accessibility, release, or certification change.
