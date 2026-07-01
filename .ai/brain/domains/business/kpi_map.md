# Business KPI Map

Metadata:

| Field | Value |
| --- | --- |
| id | `business-kpi-map` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Extracts Business KPIs, formulas, data-source gaps, owners, targets, review cadence, Product feature links, operational metric links, source evidence, confidence, freshness, and metric risks. |
| domain | Business |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/business/kpi_map.json`.

## KPI Table

| KPI ID | Name | Definition | Business goal supported | Formula | Data source | Owner | Target value | Review cadence | Related product feature | Related operational metric | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BIZ-KPI-001 | Budget search completion rate | Share of users/testers who can submit a valid budget-first search and reach recommendations. | Validate budget-first food decision demand. | TBD; proposed formula is completed valid searches divided by started budget searches, but no analytics or result sheet exists. | Missing; future controlled-test notes or approved analytics. | Business owner, Product owner, Quality lead; named owners TBD. | TBD | After controlled user-test summary; monthly Business domain review. | `product-feature-001`, `product-feature-008` | Web smoke pass rate and local validation gate status; no production operational metric. | `docs/product/PRD.md`, `docs/testing/USER_TESTING_PLAN.md`, `.ai/brain/domains/product/feature_inventory.md` | High | Current |
| BIZ-KPI-002 | Recommendation usefulness | Whether recommendations help users choose a food option. | Validate that Makdolan solves the quick food-decision problem. | TBD; qualitative controlled-test usefulness count or future useful-mark ratio after feedback exists. | Missing; future manual feedback summary or approved in-app feedback. | Business owner, Product owner, UX researcher; named owners TBD. | TBD | After controlled user-test summary; before broader/public testing. | `product-feature-005`, `product-feature-006`, `product-feature-007`, `product-feature-013` | Manual feedback completion; no production operational metric. | `docs/product/PRD.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md`, `.ai/brain/domains/product/feature_inventory.md` | High | Current |
| BIZ-KPI-003 | Decision speed | How quickly users/testers move from budget input to a useful recommendation or decision. | Validate fast decision support. | TBD; proposed manual observation is time from first task start to selected/opened recommendation, but no baseline exists. | Missing; future moderated observation notes or approved analytics. | Business owner, UX researcher, Quality lead; named owners TBD. | TBD | After controlled user-test summary; before UX backlog prioritization. | `product-feature-001`, `product-feature-004`, `product-feature-005`, `product-feature-007` | Web smoke duration may be tracked later; no operational threshold exists. | `docs/product/PRD.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current |
| BIZ-KPI-004 | Coverage gap rate | Frequency of no-result or insufficient-result situations caused by budget, preference, or seed-data limits. | Validate Rzeszow MVP data usefulness and prioritize data expansion. | TBD; proposed formula is no-result searches divided by total valid searches, but no event source exists. | Missing; future manual test observations, approved analytics, or data-quality review. | Business owner, Product owner, Data owner; named owners TBD. | TBD | After controlled user-test summary; before public-data readiness decisions. | `product-feature-002`, `product-feature-009`, `product-feature-015`, `product-feature-016`, `product-feature-019`, `product-feature-020` | Seed-data freshness/review cadence and no-result smoke observations; no production monitoring. | `docs/product/PRD.md`, `docs/data/DATA_STRATEGY.md`, `.ai/brain/domains/product/feature_inventory.md` | High | Current |
| BIZ-KPI-005 | Repeat usage | Whether users return or express a need to repeat budget-based searches. | Validate retention potential before persistence or monetization. | TBD; proposed formula is returning users or repeat sessions divided by active users, but accounts, persistence, and analytics are not implemented. | Missing; future longitudinal test, approved analytics, or manually observed repeat-search demand. | Business owner, Product owner; named owners TBD. | TBD | After controlled user-test summary; before persistence or premium scope decisions. | `product-feature-014`, `product-feature-020`, `product-feature-021` | Local persistence usage and analytics health are future-only; no operational metric exists. | `docs/product/PRD.md`, `docs/product/MONETIZATION_PLAN.md`, `.ai/brain/domains/product/feature_inventory.md` | High | Current |
| BIZ-KPI-006 | Recommendation trust | Whether users trust estimated prices, tags, reason chips, and data framing enough to decide. | Preserve trust before broader testing or monetization. | TBD; qualitative count of trust-positive/neutral/negative tester observations, but no result summary exists. | Missing; future controlled-test observations and post-test answers. | Business owner, UX researcher, Product owner; named owners TBD. | TBD | After controlled user-test summary; before public testing or paid placement decisions. | `product-feature-006`, `product-feature-007`, `product-feature-011`, `product-feature-013` | Hidden-field smoke checks and data-quality review status; no runtime trust metric. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md`, `.ai/brain/domains/product/feature_inventory.md` | High | Current |
| BIZ-KPI-007 | Price mismatch rate | Frequency of user/tester reports that a price is wrong, unavailable, stale, or distrusted. | Protect recommendation trust and data quality. | TBD; proposed formula is price-wrong observations divided by recommendations reviewed, but feedback/review queue is not implemented. | Missing; future user observations, moderation queue, or manual feedback. | Business owner, Data owner, Operations owner; named owners TBD. | TBD | Every data-review cycle after a feedback source exists; before public data claims. | `product-feature-009`, `product-feature-010`, `product-feature-011`, `product-feature-016`, `product-feature-019` | Price verification freshness and review-queue backlog; review queue is not implemented. | `docs/data/PRICE_VERIFICATION_PROCESS.md`, `docs/data/DATA_STRATEGY.md`, `.ai/brain/domains/product/feature_inventory.md` | Medium | Current |
| BIZ-KPI-008 | Willingness-to-pay or conversion signal | Whether any monetization path could work without degrading trust or Product scope. | Evaluate post-MVP monetization only after demand validation. | TBD; no approved fake-door, billing, partnership, or conversion experiment exists. | Missing; future approved monetization experiment only. | Business owner; named owner TBD. | TBD | Only after demand/trust evidence and Product approval. | `product-feature-020`, `product-feature-021`, `product-feature-022`, `product-feature-024` | Payment, partnership, support, and incident readiness metrics are future-only. | `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md`, `.ai/brain/domains/product/feature_inventory.md` | Medium | Current |

## Undefined KPI Report

| KPI ID | Undefined area | Impact | Required resolution |
| --- | --- | --- | --- |
| BIZ-KPI-001 | Numeric target, implemented formula, analytics/event source. | Cannot declare budget-flow success. | Define pass/fail threshold and capture controlled-test or analytics evidence. |
| BIZ-KPI-002 | Usefulness threshold and collection method. | Cannot prove recommendation value. | Record controlled user-test usefulness results or approve feedback instrumentation. |
| BIZ-KPI-003 | Speed baseline and acceptable decision-time threshold. | Cannot prove fast-decision value. | Capture moderated timing observations and define threshold. |
| BIZ-KPI-004 | Coverage threshold and no-result event source. | Cannot prove Rzeszow coverage is sufficient. | Define coverage gap threshold and data source before public-readiness claims. |
| BIZ-KPI-005 | Repeat-user definition and measurement source. | Cannot justify persistence, personalization, or premium scope. | Define repeat-use evidence source after controlled testing. |
| BIZ-KPI-006 | Trust classification method and threshold. | Cannot approve paid placements or public trust claims. | Define trust observation rubric and result summary. |
| BIZ-KPI-007 | Price-mismatch denominator and feedback/review source. | Cannot quantify data-quality risk. | Implement or document a safe feedback/review source before measurement. |
| BIZ-KPI-008 | Experiment type, target, and approval path. | Cannot evaluate monetization. | Require Product and Business approval after demand validation. |

## Missing Data Source Report

| KPI ID | Missing data source | Current evidence | Status |
| --- | --- | --- | --- |
| BIZ-KPI-001 | Controlled-test result summary or approved analytics event. | Metric signal exists in `docs/product/PRD.md`. | TBD |
| BIZ-KPI-002 | Manual feedback result summary or approved feedback implementation. | User testing plan and Checkpoint 3 define qualitative questions. | TBD |
| BIZ-KPI-003 | Moderated timing notes or approved analytics event. | Testing plan defines manual observation, not timing data. | TBD |
| BIZ-KPI-004 | No-result event log, manual observation summary, or data-review report. | Data strategy defines coverage goals, not measured gaps. | TBD |
| BIZ-KPI-005 | Repeat-session analytics, longitudinal test notes, account/persistence event, or manual repeat-demand summary. | Monetization plan says repeat search matters before monetization. | TBD |
| BIZ-KPI-006 | Controlled-test trust observations and post-test answers. | Checkpoint 3 defines trust questions. | TBD |
| BIZ-KPI-007 | User price observations, review queue, or moderated feedback summary. | Price verification process describes future feedback/review process. | TBD |
| BIZ-KPI-008 | Approved conversion, pricing, partnership, or fake-door experiment. | Monetization plan lists hypotheses only. | TBD |

## Missing Owner Report

| KPI ID | Owner status | Gap | Required resolution |
| --- | --- | --- | --- |
| BIZ-KPI-001 | Role owners known. | Named Business/Product/Quality owners are TBD. | Assign named owners before KPI reporting. |
| BIZ-KPI-002 | Role owners known. | Named Business/Product/UX owners are TBD. | Assign named owners before controlled-test summary. |
| BIZ-KPI-003 | Role owners known. | Named Business/UX/Quality owners are TBD. | Assign named owners before UX backlog decisions. |
| BIZ-KPI-004 | Role owners known. | Named Business/Product/Data owners are TBD. | Assign named owners before data expansion decisions. |
| BIZ-KPI-005 | Role owners known. | Named Business/Product owners are TBD. | Assign named owners before persistence or monetization decisions. |
| BIZ-KPI-006 | Role owners known. | Named Business/UX/Product owners are TBD. | Assign named owners before trust/public-readiness decisions. |
| BIZ-KPI-007 | Role owners known. | Named Business/Data/Operations owners are TBD. | Assign named owners before public data-quality claims. |
| BIZ-KPI-008 | Role owner known. | Named Business owner and experiment owner are TBD. | Assign named owner before monetization experiment approval. |

## Vanity Metric Risk Report

| KPI ID | Risk | Severity | Handling |
| --- | --- | --- | --- |
| BIZ-KPI-001 | Counting starts or page views without successful recommendation flow would be a vanity metric. | Medium | Require completion and recovery evidence, not visits alone. |
| BIZ-KPI-002 | Counting details opens alone may overstate usefulness. | Medium | Pair click/open signals with user feedback or decision outcome notes. |
| BIZ-KPI-003 | Fast completion alone may hide confusion or low trust. | Medium | Pair timing with usefulness and trust observations. |
| BIZ-KPI-004 | Raw number of recommendations can hide bad coverage for low budgets or categories. | Medium | Measure no-result and insufficient-result gaps by budget/preference context. |
| BIZ-KPI-005 | Repeat sessions can reflect confusion, not value. | Medium | Pair repeat usage with usefulness/trust feedback. |
| BIZ-KPI-006 | Positive comments without task evidence can overstate trust. | Medium | Tie trust observations to completed tasks and specific UI/data elements. |
| BIZ-KPI-007 | Low mismatch reports can mean no feedback channel, not accurate data. | High | Do not claim price reliability until a feedback/review source exists. |
| BIZ-KPI-008 | Clicks on monetization prompts can be curiosity, not willingness to pay. | High | Require approved experiment design and trust guardrails. |

## Product Feature Success Metric Gap Report

Source: `.ai/brain/domains/product/feature_inventory.md`.

| Feature group | Product feature IDs | Gap | Related KPI |
| --- | --- | --- | --- |
| Core shipped decision flow | `product-feature-001`, `product-feature-004`, `product-feature-005`, `product-feature-006`, `product-feature-007`, `product-feature-008` | Metric signals exist, but controlled-test results, thresholds, and implemented analytics are missing. | BIZ-KPI-001, BIZ-KPI-002, BIZ-KPI-003, BIZ-KPI-006 |
| Rzeszow/data reliability | `product-feature-002`, `product-feature-009`, `product-feature-010`, `product-feature-011`, `product-feature-016`, `product-feature-019` | Coverage, price trust, and data freshness signals are not measured. | BIZ-KPI-004, BIZ-KPI-006, BIZ-KPI-007 |
| Location scope ambiguity | `product-feature-003` | Manual location input has no current metric and remains unclear against fixed Rzeszow shipped behavior. | No active Business KPI until Product resolves scope; potential future BIZ-KPI-004 dependency |
| Feedback and analytics | `product-feature-013`, `product-feature-020` | Feedback and analytics are proposed/not approved, so data sources for usefulness, repeat use, and conversion are missing. | BIZ-KPI-002, BIZ-KPI-005, BIZ-KPI-008 |
| Repeat-use and personalization | `product-feature-012`, `product-feature-014`, `product-feature-021` | Persistence/personalization value depends on future tester evidence. | BIZ-KPI-005 |
| Future expansion/monetization | `product-feature-015`, `product-feature-022`, `product-feature-023`, `product-feature-024` | Current metrics are missing or blocked because future scope is not approved for MVP. | BIZ-KPI-004, BIZ-KPI-008 |
| Testing/release gates | `product-feature-017`, `product-feature-018` | These are quality/release gates rather than product success metrics. | Operational validation, not a Business KPI |

## KPI Rules

- Do not claim KPI success from named signals alone.
- Do not invent target values; keep target values as `TBD` until a sourced threshold exists.
- Formula fields marked `TBD` are proposed calculation shapes, not approved instrumentation.
- Data-source fields marked missing block KPI claims until controlled-test evidence, approved analytics, or approved feedback data exists.
- Role owners do not replace named accountable owners for reporting.
- Manual controlled-test evidence can support qualitative Business learning, but not automated retention or conversion claims.
- Analytics, feedback capture, accounts, persistence, payment, or partnership instrumentation require Product, Architecture, Operations, Testing, and privacy/compliance review before implementation.
