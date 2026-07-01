# Knowledge Domain Gap Report

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-domain-knowledge-gap-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Tracks missing evidence and TBDs for Epic 2 Knowledge Domains. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Knowledge Gaps

| ID | Gap | Affected domains | Source evidence | Status |
| --- | --- | --- | --- | --- |
| `KD-GAP-01` | Controlled user-test results are not present. | Product, UX, Business, Testing | `docs/testing/USER_TESTING_PLAN.md` exists; no result artifact found. | `TBD` |
| `KD-GAP-02` | Dedicated design system, tokens, screenshot baseline, and visual QA process are not defined. | Design, UX, Development, Testing | `src/ui/` exists; no design-system source found. | `TBD` |
| `KD-GAP-03` | Native production release path for iOS/Android is not defined. | Operations, Testing, Architecture | No native `ios/` or `android/` folders; Expo dev commands only. | `TBD` |
| `KD-GAP-04` | Business metrics and monetization experiments are not validated. | Business, Product, UX | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRD.md`. | `TBD` |
| `KD-GAP-05` | Epic 3 retrieval output does not yet have authority-aware JSON implementation. | Development, Operations, Testing | `.ai/brain/governance/retrieval-contracts.md` defers JSON/authority-aware ranking. | `TBD` |
| `KD-GAP-06` | Screen-reader, keyboard/focus, responsive screenshot, and native accessibility evidence is not recorded. | UX, Design, Testing, Development | `src/screens/` and `src/ui/` include accessibility props, but `docs/testing/MANUAL_SMOKE_CHECKLIST.md` has no completed assistive-tech evidence. | `TBD` |
| `KD-GAP-07` | Current Design domain maps implemented code values and component patterns, but formal component specs, approved tokens, contrast evidence, visible focus evidence, and touch-target/native visual evidence remain missing. | Design, UX, Development, Testing | `.ai/brain/domains/design/token_map.md`; `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/design/design_code_mismatch_report.md`; `.ai/brain/domains/ux/accessibility_audit.md` | `TBD` |
| `KD-GAP-08` | Completed manual smoke evidence for the budget-to-details MVP flow is not recorded. | Product, UX, Testing, Operations | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` defines required manual checks; `.ai/brain/domains/testing/validation_report.md` keeps run evidence as missing. | `TBD` |
| `KD-GAP-09` | Automated browser/native E2E coverage and route smoke results are not configured. | Product, UX, Development, Testing, Operations | `vitest.config.ts` includes only `src/**/*.test.ts`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` says web E2E is deferred. | `TBD` |
| `KD-GAP-10` | Component/widget rendered-state tests are not configured. | UX, Design, Development, Testing | `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/testing/validation_report.md`; repo test discovery shows no rendered component test harness. | `TBD` |
| `KD-GAP-11` | Backend/API contract and integration tests are not present because no backend/API implementation is shipped. | Architecture, Development, Testing, Operations | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/architecture/system_boundary_map.md`; `.ai/brain/domains/testing/validation_report.md`. | `TBD` |
| `KD-GAP-12` | Persistence, migration, and schema validation tests are not present because database persistence is not shipped. | Architecture, Development, Testing, Operations | `.ai/brain/domains/development/data_model_map.md`; `.ai/brain/domains/architecture/data_flow_map.md`; `.ai/brain/domains/testing/validation_report.md`. | `TBD` |
| `KD-GAP-13` | Performance thresholds and benchmark scripts for recommendation flow or web build are not defined. | Architecture, Development, Testing, Operations | `docs/VERIFY_MATRIX.md`; `.ai/brain/domains/testing/open_questions.md`; `.ai/brain/domains/testing/validation_report.md`. | `TBD` |
| `KD-GAP-14` | Business owner names, numeric KPI thresholds, completed user-test results, approved monetization path, cost model, go-to-market plan, compliance review, support model, and partnership readiness are not sourced. | Business, Product, Operations, Testing, UX | `.ai/brain/domains/business/kpi_map.md`; `.ai/brain/domains/business/stakeholder_map.md`; `.ai/brain/domains/business/business_risk_report.md`; `.ai/brain/domains/business/product_alignment_report.md`. | `TBD` |

## Gap Rule

Future agents must treat every `TBD` as unresolved. A gap may be closed only by adding or updating source evidence with owner review and validation evidence.
