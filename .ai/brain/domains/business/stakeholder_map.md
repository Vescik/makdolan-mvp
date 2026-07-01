# Business Stakeholder Map

Metadata:

| Field | Value |
| --- | --- |
| id | `business-stakeholder-map` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Maps known stakeholder roles, decision areas, source evidence, confidence, freshness, and missing ownership gaps. |
| domain | Business |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/business/stakeholder_map.json`.

| Stakeholder ID | Role | Decision area | Current owner status | Source | Confidence | Freshness | Gap |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIZ-STK-001 | Business owner | Business goals, KPIs, monetization hypotheses, go-to-market assumptions, stakeholder review. | Role known, real person TBD | Business domain ownership model | Medium | Current | No named owner. |
| BIZ-STK-002 | Product owner | Product decisions, MVP scope, target users, public-readiness scope. | Role known, real person TBD | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current | No named owner. |
| BIZ-STK-003 | Operations owner | Release/deployment readiness, support readiness, observability, incident routing. | Role known, real person TBD | `.ai/brain/domains/operations/` | Medium | Current | No named owner. |
| BIZ-STK-004 | Quality lead | Controlled test validation, smoke checks, release validation, KPI evidence quality. | Role known, real person TBD | `docs/testing/USER_TESTING_PLAN.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current | No named owner. |
| BIZ-STK-005 | UX researcher | Controlled testing, user comprehension, trust signals, feedback synthesis. | Role inferred from testing plan, real person TBD | `docs/testing/USER_TESTING_PLAN.md` | Medium | Current | No named owner. |
| BIZ-STK-006 | Data owner | Price verification, coverage gaps, data quality, data-source compliance. | Role inferred, real person TBD | `docs/data/DATA_STRATEGY.md`, `docs/data/PRICE_VERIFICATION_PROCESS.md` | Medium | Current | No named owner. |
| BIZ-STK-007 | Architecture review board | Payments, analytics, providers, backend, data-source architecture, compliance-impacting integration. | Role known from domain conventions, real person TBD | `.ai/brain/domains/architecture/`, `docs/data/DATA_STRATEGY.md` | Medium | Current | No named owner. |
| BIZ-STK-008 | Legal/compliance owner | Scraping research, provider terms, location privacy, partnerships, data rights. | Missing/TBD | `docs/data/SCRAPING_POLICY.md`, `docs/data/DATA_STRATEGY.md` | High | Current | No legal/compliance owner identified. |
| BIZ-STK-009 | Support owner | Public testing support model, user contact, issue escalation, customer feedback operations. | Missing/TBD | Repository inspection, Operations domain | High | Current | No support process or owner found. |
| BIZ-STK-010 | Partner/sales owner | Restaurant partnerships, affiliate/referral links, self-service subscription, official data relationships. | Missing/TBD | `docs/product/MONETIZATION_PLAN.md`, `docs/data/DATA_STRATEGY.md` | Medium | Current | No approved partnership owner or pipeline. |

## Missing Ownership Report

| Missing owner | Impact | Required before |
| --- | --- | --- |
| Named Business owner | KPI thresholds, monetization, cost, and launch decisions remain role-based only. | Phase certification or business decision approval. |
| Legal/compliance owner | Scraping, provider, location privacy, data rights, analytics, and partnership reviews cannot be approved. | Public data use, analytics, scraping research, or partnerships. |
| Support owner | Public testing or launch support readiness cannot be claimed. | Public MVP or broader beta. |
| Partner/sales owner | Partnership and restaurant self-service hypotheses cannot become actionable. | Partnership outreach or monetization experiments. |
