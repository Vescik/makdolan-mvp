# Business KPI Map

Metadata:

| Field | Value |
| --- | --- |
| id | `business-kpi-map` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Maps Business KPI signals, current measurement status, owners, thresholds, source evidence, confidence, freshness, and gaps. |
| domain | Business |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/business/kpi_map.json`.

## KPI Table

| KPI ID | KPI | Business question | Current status | Threshold | Measurement method | Owner | Source | Confidence | Freshness | Gap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BIZ-KPI-001 | Budget search completion rate | Can users complete budget-first searches successfully? | Signal defined, not measured | TBD | Future controlled test notes or analytics, not implemented. | Business owner, Product owner, Quality lead | `docs/product/PRD.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current | Numeric threshold and measurement source missing. |
| BIZ-KPI-002 | Recommendation usefulness | Do recommendations help users choose food? | Signal defined, not measured | TBD | Future details opens, usefulness feedback, or manual post-test answers. | Business owner, Product owner, UX researcher | `docs/product/PRD.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current | No completed user-test result summary or usefulness instrumentation. |
| BIZ-KPI-003 | Decision speed | Can users move from budget input to useful results quickly? | Signal defined, not measured | TBD | Future moderated test observation or analytics, not implemented. | Business owner, UX researcher, Quality lead | `docs/product/PRD.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current | No timing baseline or success threshold. |
| BIZ-KPI-004 | Coverage gap rate | Are no-result gaps decreasing as data improves? | Signal defined, not measured | TBD | Future no-results tracking or manual test observations. | Business owner, Product owner, Data owner | `docs/product/PRD.md`, `docs/data/DATA_STRATEGY.md` | High | Current | No analytics, backend, or result summary. |
| BIZ-KPI-005 | Repeat usage | Do users return for additional quick food decisions? | Signal defined, not measured | TBD | Future analytics or longitudinal test, not implemented. | Business owner, Product owner | `docs/product/PRD.md`, `docs/product/MONETIZATION_PLAN.md` | High | Current | No persistence, analytics, account, or repeat-use measurement source. |
| BIZ-KPI-006 | Recommendation trust | Do users trust estimated prices, tags, and reason chips enough to decide? | Planned qualitative signal | TBD | Controlled user-test observations and post-test answers. | Business owner, UX researcher, Product owner | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current | No completed controlled-test evidence. |
| BIZ-KPI-007 | Price mismatch rate | How often are prices wrong or distrusted? | Future data-quality signal | TBD | Future user observations, review queue, or manual feedback. | Business owner, Data owner, Operations owner | `docs/data/PRICE_VERIFICATION_PROCESS.md`, `docs/data/DATA_STRATEGY.md` | Medium | Current | User observation flow and review queue are not implemented. |
| BIZ-KPI-008 | Willingness-to-pay or conversion signal | Is any monetization path viable without hurting trust? | Post-MVP hypothesis | TBD | Future fake-door, partner, or billing experiment only after approval. | Business owner | `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md` | Medium | Current | No approved monetization experiment or demand validation. |

## Missing KPI Report

| Missing item | Impact | Required before |
| --- | --- | --- |
| Numeric thresholds for each KPI | Cannot declare success, failure, or readiness from metric names alone. | Public-readiness or monetization claims. |
| Measurement owner per KPI | Accountability remains role-based and incomplete. | Controlled-test summary and backlog prioritization. |
| Completed controlled-test result summary | Demand and recommendation usefulness remain unproven. | Public testing or launch claims. |
| Analytics/event taxonomy | Repeat usage, coverage gaps, and conversion cannot be measured automatically. | Broader beta or public MVP instrumentation. |
| Privacy/compliance review for analytics | Instrumentation could collect sensitive behavior without approval. | Analytics implementation. |

## KPI Rules

- Do not claim KPI success from named signals alone.
- Manual controlled-test evidence can support qualitative Business learning, but not automated retention or conversion claims.
- Analytics, feedback capture, accounts, persistence, or payment instrumentation require Product, Architecture, Operations, Testing, and privacy/compliance review before implementation.
