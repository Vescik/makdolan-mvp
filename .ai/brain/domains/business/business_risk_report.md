# Business Risk Report

Metadata:

| Field | Value |
| --- | --- |
| id | `business-risk-report` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Lists Business risks, categories, affected goals/product areas, probability, impact, source evidence, mitigation routing, owner gaps, confidence, and freshness for MIP-E2-BIZ-004. |
| domain | Business |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable report: `.ai/brain/domains/business/business_risk_report.json`.

## Business Risk Table

| Risk ID | Group | Title | Description | Affected business goal | Affected product area | Probability | Impact | Mitigation | Owner | Related domains | Source | Evidence status | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BIZ-RISK-001 | customer risk | Demand validation is not complete | Controlled testing is planned, but completed user-test results are not present, so user demand and usefulness claims remain unproven. | Validate whether users want budget-first food decision help. | Controlled user testing, MVP readiness, budget-first recommendation flow. | High | High | Run the controlled 3-5 user test, record observations, summarize results, and keep public-readiness claims blocked until evidence exists. | Product owner and Business owner (role-only; named owners TBD) | Business, Product, UX, Testing | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | sourced | High | Current |
| BIZ-RISK-002 | delivery risk | KPI thresholds are missing | KPI signals exist, but numeric thresholds, approved instrumentation, and completed result evidence are missing. | Define whether MVP validation succeeded or failed. | KPI measurement, controlled testing, release-readiness decision. | High | High | Define target values, formula owners, measurement method, review cadence, and evidence source for each KPI before pass/fail business decisions. | Business owner and Quality lead (role-only; named owners TBD) | Business, Product, Testing | `docs/product/PRD.md`, `.ai/brain/domains/business/kpi_map.md` | sourced | High | Current |
| BIZ-RISK-003 | market risk | Rzeszow seed data may not prove broader market fit | The current MVP focuses on Rzeszow and controlled seed/mock data, so results cannot be generalized to broader markets or live restaurant coverage. | Validate initial market fit before expansion. | Rzeszow MVP, market expansion, data coverage. | Medium | High | Keep market-fit claims scoped to the controlled Rzeszow test; require additional market evidence before expansion or public-market claims. | Product owner and Business owner (role-only; named owners TBD) | Business, Product, Testing, Operations | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | sourced | High | Current |
| BIZ-RISK-004 | financial risk | Premature monetization could damage recommendation trust | Future paid placements, premium, subscriptions, referral links, or search limits could conflict with the MVP trust goal if introduced before demand and trust are validated. | Preserve recommendation trust before monetization experiments. | Monetization, ranking trust, Product scope. | Medium | High | Keep monetization out of MVP; require demand/trust evidence, Product approval, Business approval, and Testing evidence before experiments. | Business owner and Product owner (role-only; named owners TBD) | Business, Product, UX, Testing | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | sourced | High | Current |
| BIZ-RISK-005 | delivery risk | Public launch readiness is blocked | The product is ready only for controlled testing; public testing is blocked by native smoke, user feedback handling, public data stance, and Operations readiness gaps. | Public MVP launch readiness. | Public testing, release readiness, native smoke, feedback process. | High | High | Keep public launch blocked until Product, Testing, Operations, data reliability, support, and compliance readiness evidence exists. | Product owner, Operations owner, Quality lead, Business owner (role-only; named owners TBD) | Business, Product, Testing, Operations, Architecture | `docs/product/PRODUCT_CHECKPOINT_3.md`, `.ai/brain/domains/operations/deployment_runbook.md`, `.ai/brain/domains/operations/observability_map.md` | sourced | High | Current |
| BIZ-RISK-006 | operational risk | Production operational readiness is missing | Production hosting, runtime observability, health checks, alert ownership, and production deployment runbooks are missing or marked TBD. | Public MVP launch readiness. | Production deployment, monitoring, support, incident response. | High | High | Choose and document production hosting, deployment, rollback, monitoring, health checks, alert owners, dashboards, and incident escalation before production/public readiness claims. | Operations owner (role-only; named owner TBD) | Business, Operations, Architecture, Testing | `.ai/brain/domains/operations/operational_risk_report.md`, `.ai/brain/domains/operations/observability_map.md`, `.ai/brain/domains/operations/environment_map.md` | sourced from Operations domain gaps | High | Current |
| BIZ-RISK-007 | operational risk | Native production release path is missing | iOS and Android production build/release readiness cannot be claimed because the native production release path is not approved or configured. | Cross-platform public MVP readiness. | iOS release, Android release, cross-platform validation. | Medium | High | Define Expo/EAS or native release path, signing and secrets model, native validation gates, and rollback/recovery steps before mobile release claims. | Operations owner and Quality lead (role-only; named owners TBD) | Business, Operations, Testing, Development | `.ai/brain/domains/operations/operational_risk_report.md`, `.ai/brain/domains/operations/environment_map.md`, `AGENTS.md` | sourced from Operations domain gaps | High | Current |
| BIZ-RISK-008 | customer risk | Data reliability and price accuracy can erode trust | Mock/seed prices and missing production verification can mislead users if exact-price or live-availability claims are overstated. | Preserve recommendation trust and validate useful decisions. | Recommendation cards, price copy, seed data, feedback collection. | High | High | Keep estimated-price copy, source/confidence/freshness metadata, price verification process, and data-quality review before public use. | Data owner, Product owner, Business owner (role-only; named owners TBD) | Business, Product, Architecture, Testing, Operations | `docs/data/DATA_STRATEGY.md`, `docs/data/PRICE_VERIFICATION_PROCESS.md`, `docs/product/MVP_SCOPE.md` | sourced | High | Current |
| BIZ-RISK-009 | compliance risk | Scraping or provider misuse can create legal/compliance exposure | Production scraping is not approved, and provider/API data must follow terms; unapproved data acquisition can create legal, operational, and reputational harm. | Maintain compliant data sourcing and public-readiness trust. | Data acquisition, menu/price data, provider integrations, partnerships. | Medium | High | Follow scraping policy and provider terms; require legal/compliance, Product, and Engineering approval before scraping research or provider data use. | Legal/compliance owner, Data owner, Product owner (role-only; named legal/compliance owner missing) | Business, Architecture, Operations, Product | `docs/data/SCRAPING_POLICY.md`, `docs/data/DATA_STRATEGY.md` | sourced | High | Current |
| BIZ-RISK-010 | compliance risk | Location and analytics privacy approval is missing | Analytics and location-data handling are not approved; future instrumentation or precise location storage could create privacy and trust risk. | Measure demand without creating privacy risk. | Analytics, feedback, location context, KPI measurement. | Medium | High | Minimize stored location data, keep feedback manual until approved, and require privacy/compliance review before analytics or location-history instrumentation. | Legal/compliance owner, Product owner, Architecture review board (role-only; named legal/compliance owner missing) | Business, Product, Architecture, Operations, Testing | `docs/data/DATA_STRATEGY.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | sourced | High | Current |
| BIZ-RISK-011 | delivery risk | Stakeholder ownership is role-based only | Business, Product, Operations, legal/compliance, support, and partner/sales ownership are represented as roles, but named accountable owners are not sourced. | Make accountable business and launch decisions. | Decision rights, public readiness, monetization approval, compliance approval. | High | Medium | Assign named owners or explicit approval sources before approval-sensitive business decisions. | Business owner (role-only; named owner TBD) | Business, Product, Operations, Testing, Architecture | `.ai/brain/domains/business/stakeholder_map.md` | sourced | High | Current |
| BIZ-RISK-012 | financial risk | Cost and operating model are unknown | Provider costs, hosting, support, data review, acquisition, and operating budget assumptions are not documented. | Evaluate feasibility of public launch, providers, support, and monetization experiments. | Cost model, provider integrations, launch planning, support operations. | High | Medium | Define cost model and operating budget before provider integration, public launch, support commitments, or monetization experiments. | Business owner and Operations owner (role-only; named owners TBD) | Business, Operations, Architecture, Product | `.ai/brain/domains/business/source-map.md`, `docs/product/MONETIZATION_PLAN.md`, `.ai/brain/domains/operations/environment_map.md` | sourced from missing-source gaps | High | Current |
| BIZ-RISK-013 | financial risk | Partnership and revenue hypotheses can be mistaken for approved scope | Roadmap and monetization documents list future partner, affiliate, self-service, official data, and revenue options that are not approved MVP scope. | Preserve MVP scope discipline before monetization and partnerships. | Partnerships, affiliate/referral links, restaurant self-service, official data integrations. | Medium | Medium | Keep these as post-MVP hypotheses; require Product, Business, Architecture, Operations, Data, and compliance review before outreach or implementation. | Business owner, Product owner, Partner/sales owner (role-only; named owners TBD) | Business, Product, Architecture, Operations | `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md`, `docs/data/DATA_STRATEGY.md` | sourced | Medium | Current |
| BIZ-RISK-014 | operational risk | Support model is missing | No support owner, intake channel, triage rules, escalation model, or customer-contact process is documented for public testing or launch. | Public MVP launch readiness and user trust. | Public testing, feedback operations, issue escalation, data-quality reports. | High | Medium | Define support owner, intake path, triage rules, escalation process, and response expectations before public testing. | Support owner and Operations owner (role-only; named support owner missing) | Business, Operations, UX, Product | `.ai/brain/domains/business/stakeholder_map.md`, `.ai/brain/domains/operations/deployment_runbook.md`, `.ai/brain/domains/operations/observability_map.md` | sourced from ownership and Operations gaps | High | Current |
| BIZ-RISK-015 | adoption risk | Repeat usage and adoption are unvalidated | The current MVP goal is to learn whether users repeatedly search for budget-based recommendations, but repeat usage, retention, and willingness-to-reuse evidence are missing. | Validate repeat demand before monetization or broader launch. | Controlled user testing, KPI signals, product retention, monetization readiness. | High | High | Use controlled testing and later approved measurement to validate repeat intent, recommendation trust, and search usefulness before monetization or public growth claims. | Business owner, Product owner, Quality lead (role-only; named owners TBD) | Business, Product, UX, Testing | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRD.md`, `docs/testing/USER_TESTING_PLAN.md` | inferred from stated validation goal and missing result evidence | High | Current |

## Risks Grouped By Category

| Category | Risks |
| --- | --- |
| market risk | BIZ-RISK-003 |
| customer risk | BIZ-RISK-001, BIZ-RISK-008 |
| delivery risk | BIZ-RISK-002, BIZ-RISK-005, BIZ-RISK-011 |
| operational risk | BIZ-RISK-006, BIZ-RISK-007, BIZ-RISK-014 |
| compliance risk | BIZ-RISK-009, BIZ-RISK-010 |
| financial risk | BIZ-RISK-004, BIZ-RISK-012, BIZ-RISK-013 |
| adoption risk | BIZ-RISK-015 |

## Risks Without Mitigation

No BIZ-004 risks are missing mitigation text. The mitigations are routing requirements, not proof that risks are resolved.

## Risks Without Owner

All risks list an accountable role, but several lack named human owners. Treat these as ownership gaps until an approved owner roster exists.

| Risk ID | Gap | Required before |
| --- | --- | --- |
| BIZ-RISK-001 | Named Product and Business owners are TBD. | Controlled-test result acceptance and public-readiness progression. |
| BIZ-RISK-002 | Named Business owner and Quality lead are TBD. | KPI threshold approval and validation verdicts. |
| BIZ-RISK-005 | Named Product, Operations, Quality, and Business owners are TBD. | Public-test or launch readiness claims. |
| BIZ-RISK-009 | Named legal/compliance owner is missing. | Scraping research, provider data use, or partner data use. |
| BIZ-RISK-010 | Named legal/compliance owner is missing. | Analytics instrumentation or location-history decisions. |
| BIZ-RISK-012 | Named Business and Operations owners are TBD. | Cost model, provider, hosting, support, or acquisition commitments. |
| BIZ-RISK-013 | Named Business, Product, and Partner/sales owners are TBD. | Partner outreach, affiliate/referral experiments, or restaurant self-service work. |
| BIZ-RISK-014 | Named Support owner is missing. | Public testing or customer issue handling. |

## Cross-Domain Risk Impact Report

| Domain | Risk IDs | Impact |
| --- | --- | --- |
| Product | BIZ-RISK-001, BIZ-RISK-003, BIZ-RISK-004, BIZ-RISK-005, BIZ-RISK-008, BIZ-RISK-013, BIZ-RISK-015 | Product scope, public readiness, market claims, monetization timing, and trust claims cannot be advanced without Product decisions and evidence. |
| UX | BIZ-RISK-001, BIZ-RISK-004, BIZ-RISK-014, BIZ-RISK-015 | User comprehension, reason-chip trust, feedback handling, and repeat-use signals drive Business readiness. |
| Testing | BIZ-RISK-001, BIZ-RISK-002, BIZ-RISK-005, BIZ-RISK-007, BIZ-RISK-015 | Controlled-test evidence, KPI thresholds, native smoke, and release validation define whether risks can be mitigated. |
| Operations | BIZ-RISK-005, BIZ-RISK-006, BIZ-RISK-007, BIZ-RISK-012, BIZ-RISK-014 | Launch, support, production deployment, monitoring, alerting, cost, and incident readiness remain blockers for public claims. |
| Architecture | BIZ-RISK-008, BIZ-RISK-009, BIZ-RISK-010, BIZ-RISK-012, BIZ-RISK-013 | Provider, analytics, location, data-source, partnership, backend, and persistence choices require architecture/security review. |
| Development | BIZ-RISK-005, BIZ-RISK-007, BIZ-RISK-010, BIZ-RISK-013 | No implementation should start for analytics, providers, payments, partnerships, native release, or public-launch infrastructure without approved scope and validation plan. |
| Business | BIZ-RISK-002, BIZ-RISK-004, BIZ-RISK-011, BIZ-RISK-012, BIZ-RISK-013, BIZ-RISK-015 | Business must resolve KPI thresholds, owners, cost model, monetization hypotheses, partnership hypotheses, and adoption evidence before readiness claims. |

## Risk Rules

- High-impact Business risks block public launch, monetization-readiness, or adoption-success claims until mitigated or explicitly accepted by accountable owners.
- Medium-impact Business risks require owner assignment, documented follow-up, or explicit acceptance before broader beta/public launch.
- Business risks do not authorize implementation; they route Product, Operations, Architecture, Testing, Development, data, support, and compliance review.
- Generated Operations and Product domain artifacts are routing evidence, not independent source of truth; verify their underlying sources before final launch or implementation decisions.
