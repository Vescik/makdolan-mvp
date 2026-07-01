# Business Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-business-rules` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Defines Business rules, stop conditions, validation methods, and enforcement levels. |
| domain | Business |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

| Rule ID | Rule | Rationale | Source | Confidence | Enforcement | Validation method |
| --- | --- | --- | --- | --- | --- | --- |
| BIZ-RULE-001 | Business hypotheses do not expand MVP scope by themselves. | Product decisions and MVP scope protect current delivery boundaries. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | required | Check Product alignment report before implementation. |
| BIZ-RULE-002 | No subscriptions, premium, paywalls, recommendation/search limits, ordering, or payments in MVP. | MVP validates demand before monetization or transaction scope. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MONETIZATION_PLAN.md`, `docs/product/MVP_SCOPE.md` | High | required | Reject implementation unless a later approved Product decision supersedes this. |
| BIZ-RULE-003 | Mark unvalidated KPIs, revenue, costs, stakeholders, partnerships, support, and compliance facts as `TBD`. | Future agents must not infer unsupported business facts. | `.ai/brain/domains/DOMAIN_SCHEMA.yaml`, `source_map.json` | High | required | Structural check for TBD gaps and source/confidence/freshness fields. |
| BIZ-RULE-004 | Public launch claims require Product, Testing, Operations, data reliability, and compliance evidence. | Controlled testing is approved; public testing is not approved. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `.ai/brain/domains/operations/` | High | required | Check Product alignment report, risk report, KPI map, and Operations artifacts. |
| BIZ-RULE-005 | Monetization experiments require demand/trust evidence and Product approval. | Paid placement or premium work can undermine recommendation trust. | `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md` | High | required | Require KPI/user-test evidence and Product decision before implementation. |
| BIZ-RULE-006 | Scraping, provider data, partnerships, analytics, and location-data changes require compliance/privacy review. | Data acquisition and user behavior tracking can create legal, provider, and trust risk. | `docs/data/SCRAPING_POLICY.md`, `docs/data/DATA_STRATEGY.md` | High | required | Require approval record and Architecture/Operations review. |
| BIZ-RULE-007 | Empty templates are not evidence. | Feedback templates and test plans do not prove completed testing. | `docs/testing/USER_TEST_FEEDBACK_TEMPLATE.md`, `docs/testing/USER_TESTING_PLAN.md` | High | required | Require completed result summary before business success claims. |

## Stop Conditions

- Stop before adding pricing, payments, subscriptions, premium, paywalls, paid placement, recommendation limits, ordering, partner links, restaurant tools, production scraping, analytics, or public launch commitments without approved Product and Business decisions.
- Stop before claiming business success when KPI thresholds or completed test results are missing.
- Stop before claiming support, launch, or incident readiness when Operations marks those capabilities `TBD`.
