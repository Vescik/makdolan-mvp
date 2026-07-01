# Business Risk Report

Metadata:

| Field | Value |
| --- | --- |
| id | `business-risk-report` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Lists Business risks, severity, source evidence, mitigation routing, confidence, and freshness. |
| domain | Business |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable report: `.ai/brain/domains/business/business_risk_report.json`.

| Risk ID | Risk | Severity | Status | Impact | Mitigation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BIZ-RISK-001 | Demand validation is not complete. | High | Open | Public readiness, market fit, repeat usage, and monetization claims cannot be proven. | Run controlled tests, summarize results, and define KPI thresholds before broader launch claims. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current |
| BIZ-RISK-002 | KPI thresholds are missing. | High | Open | Named metrics cannot support pass/fail business decisions. | Define thresholds, owner, measurement method, and evidence source for each KPI. | `docs/product/PRD.md`, `kpi_map.md` | High | Current |
| BIZ-RISK-003 | Premature monetization could damage recommendation trust. | High | Open | Paid placements, premium, subscriptions, or search limits could conflict with MVP trust and Product scope. | Keep monetization out of MVP; require demand/trust evidence and Product approval before experiments. | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| BIZ-RISK-004 | Public launch readiness is blocked by Operations gaps. | High | Open | Missing production deployment, observability, support, native release, and incident readiness can invalidate launch claims. | Use Operations readiness artifacts before public testing or launch approval. | `.ai/brain/domains/operations/`, `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Current |
| BIZ-RISK-005 | Data reliability and price accuracy can erode trust. | High | Open | Handcrafted prices and missing production verification can mislead users if claims are overstated. | Keep estimated-price copy, controlled seed data stance, price verification process, and data-quality review before public use. | `docs/data/DATA_STRATEGY.md`, `docs/data/PRICE_VERIFICATION_PROCESS.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| BIZ-RISK-006 | Scraping or provider misuse can create legal/compliance exposure. | High | Open | Unapproved data acquisition can cause legal, provider, operational, or reputational harm. | Follow scraping policy and provider terms; require legal/compliance approval before research or production data use. | `docs/data/SCRAPING_POLICY.md`, `docs/data/DATA_STRATEGY.md` | High | Current |
| BIZ-RISK-007 | Stakeholder ownership is role-based only. | Medium | Open | Decisions may lack accountable human owners for business, legal, support, partnerships, and launch. | Assign named owners before approval-sensitive business decisions. | `stakeholder_map.md` | High | Current |
| BIZ-RISK-008 | Cost and operating model are unknown. | Medium | Open | Provider costs, hosting, support, data review, and acquisition assumptions cannot be evaluated. | Define cost model before provider, launch, or monetization commitments. | Repository inspection, `docs/product/MONETIZATION_PLAN.md` | High | Current |
| BIZ-RISK-009 | Partnership and revenue hypotheses can be mistaken for approved scope. | Medium | Open | Future ideas may drive premature owner tools, paid placements, affiliate links, or integrations. | Keep hypotheses marked post-MVP and require Product/Architecture/Operations review. | `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md`, `docs/data/DATA_STRATEGY.md` | Medium | Current |
| BIZ-RISK-010 | Support model is missing. | Medium | Open | Public testing or launch may create feedback, data-quality, or user issue volume without a process. | Define support owner, intake channel, triage rules, and escalation before public testing. | Repository inspection, Operations domain | High | Current |

## Compliance Risk Notes

- Scraping is not approved as an MVP production data source.
- Google Places or official APIs must follow provider terms and cannot be treated as menu-price authority unless a specific licensed source exists.
- Location and analytics instrumentation require privacy review before implementation.
- Partnership claims must not imply restaurant participation without a source.

## Risk Rules

- High risks block public launch and monetization-readiness claims until mitigated or explicitly accepted by accountable owners.
- Medium risks require owner assignment or follow-up before broader beta/public launch.
- Business risks do not authorize implementation; they route Product, Operations, Architecture, Testing, and compliance review.
