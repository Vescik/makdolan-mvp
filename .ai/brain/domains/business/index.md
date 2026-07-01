# Business Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-business` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Routes business goals, markets, customers, stakeholders, KPIs, monetization stance, revenue/cost gaps, go-to-market assumptions, compliance needs, support gaps, risks, decisions, and Product/Operations dependencies. |
| domain | Business |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Ownership

Business owns:

| Area | Ownership rule | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Business goals | Preserve the current goal of validating budget-first food decision demand before monetization or public launch. | `docs/product/PRD.md`, `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| Target market and customers | Track Rzeszow as the first test market and students/young working people/quick-decision users as target customers. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| KPIs and success metrics | Track named KPI signals and flag missing numeric thresholds, instrumentation, and completed results. | `docs/product/PRD.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current |
| Monetization and revenue assumptions | Keep no-monetization MVP decision separate from post-MVP revenue hypotheses. | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| Commercial and compliance risks | Track risks around premature monetization, public launch, data quality, scraping, location privacy, partnerships, and support. | `docs/data/DATA_STRATEGY.md`, `docs/data/SCRAPING_POLICY.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| Dependencies | Link business decisions to Product scope and Operations readiness before implementation or launch claims. | `docs/product/MVP_SCOPE.md`, `.ai/brain/domains/operations/` | High | Current |

Business does not own Product scope approval, UX behavior, design system decisions, implementation details, testing truth, architecture decisions, release execution, deployment configuration, legal approval, or production operations. It records when those dependencies block business claims.

## Business Goals

| Goal ID | Goal | Status | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| BIZ-GOAL-001 | Validate whether users want budget-first food decision help. | Active | `docs/product/PRD.md`, `docs/product/MONETIZATION_PLAN.md` | High | Current | Current business goal before monetization or public launch. |
| BIZ-GOAL-002 | Run a small controlled test with 3-5 early users. | Planned | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current | Ready for controlled testing only; not public testing. |
| BIZ-GOAL-003 | Preserve recommendation trust before monetization experiments. | Active | `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md` | High | Current | Paid placements or revenue experiments must not degrade trust. |
| BIZ-GOAL-004 | Public MVP launch readiness. | Blocked/TBD | `docs/product/PRODUCT_CHECKPOINT_3.md`, `.ai/brain/domains/operations/` | High | Current | Blocked by native smoke, feedback handling, data reliability, compliance, deployment, observability, and support gaps. |

## Target Markets And Customers

| Entity | Current knowledge | Source | Confidence | Freshness | Gaps |
| --- | --- | --- | --- | --- | --- |
| First test market | Rzeszow is the first MVP test market. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current | Rationale for Rzeszow selection is not documented. |
| Target users | Students, young working people, and users who want a quick nearby food decision. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md` | High | Current | Segment size, acquisition channel, and willingness-to-pay evidence are missing. |
| Customer problem | User does not know what to eat, has a specific budget, and wants a quick suggestion. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md` | High | Current | Demand validation results are missing. |
| Restaurants/partners | Future partnership or self-service paths are hypotheses. | `docs/product/MONETIZATION_PLAN.md`, `docs/data/DATA_STRATEGY.md`, `docs/roadmap/ROADMAP.md` | Medium | Current | No approved partner pipeline or partner commitment. |

## KPI Map

Detailed map: `.ai/brain/domains/business/kpi_map.md` and `.ai/brain/domains/business/kpi_map.json`.

Current KPI status: metric signals exist, and BIZ-002 records definitions, formulas, data-source gaps, role owners, target values, review cadence, Product feature links, and operational metric links. Numeric thresholds, approved instrumentation, named owners, and completed result evidence remain `TBD`.

## Stakeholder Map

Detailed map: `.ai/brain/domains/business/stakeholder_map.md` and `.ai/brain/domains/business/stakeholder_map.json`.

Current stakeholder status: 14 stakeholder roles/groups are mapped across internal role-only owners, controlled testers, target users, future partners, and vendors. Real person names and several decision makers remain `TBD`.

## Monetization And Revenue

| Item | Status | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| MVP user charging | Rejected for MVP | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MONETIZATION_PLAN.md` | High | Current | Do not charge users during initial validation. |
| Ordering/payment revenue | Out of MVP scope | `docs/product/MVP_SCOPE.md`, `docs/product/PRD.md` | High | Current | No ordering or payment flow is in MVP scope. |
| Featured budget deals | Post-MVP hypothesis | `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md` | Medium | Current | Must not degrade trust or relevance. |
| Restaurant self-service subscription | Post-validation hypothesis | `docs/product/MONETIZATION_PLAN.md`, `docs/data/DATA_STRATEGY.md` | Medium | Current | Requires sales/support and claim verification. |
| Affiliate/referral links | Later hypothesis | `docs/product/MONETIZATION_PLAN.md` | Medium | Current | Availability and price mismatch risk. |
| Consumer premium | Later hypothesis | `docs/product/MONETIZATION_PLAN.md` | Medium | Current | Weak unless repeat usage is strong. |
| Data insights | Later hypothesis | `docs/product/MONETIZATION_PLAN.md` | Medium | Current | Requires privacy and aggregation requirements. |

## Cost Model

| Cost area | Status | Source | Confidence | Freshness | Gap |
| --- | --- | --- | --- | --- | --- |
| App hosting/deployment | TBD | Operations domain artifacts | Medium | Current | No production hosting provider or deployment cost source. |
| Data verification | TBD | `docs/data/DATA_STRATEGY.md`, `docs/data/PRICE_VERIFICATION_PROCESS.md` | Medium | Current | Manual review cadence exists, but staffing/cost model is missing. |
| Provider APIs | TBD | `docs/data/DATA_STRATEGY.md` | Medium | Current | Future Google Places/official API/partner costs are not estimated. |
| Support | TBD | Repository inspection | High | Current | No support process or staffing model found. |
| Acquisition/marketing | TBD | Repository inspection | High | Current | No go-to-market budget or channel plan found. |

## Compliance Needs

| Need | Status | Source | Confidence | Freshness | Business impact |
| --- | --- | --- | --- | --- | --- |
| Scraping/legal review | Required before scraping research | `docs/data/SCRAPING_POLICY.md` | High | Current | Scraping cannot feed production recommendations without explicit approval. |
| Provider terms compliance | Required before provider use | `docs/data/DATA_STRATEGY.md` | High | Current | Google Places or official APIs must follow provider terms. |
| Price accuracy transparency | Required | `docs/data/PRICE_VERIFICATION_PROCESS.md`, `docs/product/MVP_SCOPE.md` | High | Current | Do not guarantee exact prices; use estimated/variable copy. |
| Location privacy | Required before location storage/analytics | `docs/data/DATA_STRATEGY.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current | Minimize storage; analytics is not implemented or approved. |
| Partnership claims | TBD | `docs/product/MONETIZATION_PLAN.md`, `docs/data/DATA_STRATEGY.md` | Medium | Current | Do not imply restaurant partnership without approval/source. |

## Business Risks

Detailed risk report: `.ai/brain/domains/business/business_risk_report.md` and `.ai/brain/domains/business/business_risk_report.json`.

Current risk status: BIZ-004 maps 15 risks across market, customer, delivery, operational, compliance, financial, and adoption categories. Every risk includes source evidence or an explicit inferred status, probability, impact, mitigation, owner status, related domains, confidence, and freshness. Named owners remain `TBD` for several approval-sensitive risks.

## Product Alignment

Detailed alignment report: `.ai/brain/domains/business/product_alignment_report.md` and `.ai/brain/domains/business/product_alignment_report.json`.

Core alignment rule: Business hypotheses cannot override Product decisions, MVP scope, or Operations readiness gates.

## Dependencies

Detailed dependency map: `.ai/brain/domains/business/dependency_map.md`.

| Domain | Dependency | Impact |
| --- | --- | --- |
| Product | Product decisions and MVP scope define allowed business claims. | Business cannot approve MVP scope expansion alone. |
| Operations | Deployment, release, observability, support, and incident readiness constrain public launch claims. | Public launch and support readiness remain TBD. |
| Testing | Controlled user-test evidence and KPI measurement determine demand validation. | No result evidence means KPI success remains TBD. |
| UX | User comprehension and trust evidence shape business priorities. | Business should not infer demand without user evidence. |
| Architecture | Monetization, analytics, partnerships, payments, or provider data can require architecture/security review. | Future business decisions may create technical and compliance work. |

## Agent Usage Notes

- Use Business artifacts to identify assumptions, gaps, and dependencies, not to approve implementation scope.
- Do not invent revenue, pricing, KPI thresholds, market sizing, stakeholder names, cost estimates, partnerships, support process, or compliance approvals.
- Treat roadmap and monetization ideas as hypotheses until promoted by a later approved decision.
- Check Product and Operations domains before any business-driven implementation, launch, or monetization work.
