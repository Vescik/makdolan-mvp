# Business Source Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-business-source-map` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Maps Business sources by authority, confidence, freshness, limitations, and missing source-of-truth gaps. |
| domain | Business |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/business/source_map.json`.

## Sources

| Source | Class | Business use | Confidence | Freshness | Limitations |
| --- | --- | --- | --- | --- | --- |
| `docs/product/PRODUCT_DECISIONS.md` | canonical | Approved target users, positioning, Rzeszow market, monetization exclusion, MVP exclusions, and upgrade direction. | High | Current | No numeric KPI thresholds, revenue targets, cost model, named stakeholders, or validated demand results. |
| `docs/product/MVP_SCOPE.md` | canonical | MVP in-scope/out-of-scope boundaries, release criteria, and rollback criteria. | High | Current | No business-owner roster, pricing, revenue, cost, or go-to-market commitments. |
| `docs/product/PRD.md` | canonical | Product summary, target users, user problem, MVP goals, and success metric signals. | High | Current | Metric names exist, but thresholds and measurement instrumentation are missing. |
| `docs/product/MONETIZATION_PLAN.md` | advisory | MVP no-monetization stance and future monetization hypotheses. | High | Current | Future monetization paths are hypotheses, not approved features. |
| `docs/product/PRODUCT_CHECKPOINT_3.md` | canonical | Controlled testing readiness, public-testing blockers, tester profile, and missing analytics/backend evidence. | High | Current | Not a public-launch decision and not completed user-test evidence. |
| `docs/testing/USER_TESTING_PLAN.md` | canonical | Planned controlled-test process, target tester profile, success signals, failure signals, and summary fields. | High | Current | Plan only; no actual results. |
| `docs/testing/USER_TEST_FEEDBACK_TEMPLATE.md` | template | Manual feedback capture fields for future controlled tests. | Medium | Current | Empty template; not evidence that testing occurred. |
| `docs/roadmap/ROADMAP.md` | advisory | Future private beta, public MVP, monetization, and scale sequencing. | Medium | Current | Directional; Product decisions can override it. |
| `docs/data/DATA_STRATEGY.md` | canonical | Data source priority, partner/official data options, update frequency, and legal/compliance risks. | High | Current | Future provider/user/partner data phases are not shipped. |
| `docs/data/SCRAPING_POLICY.md` | canonical | Scraping restrictions and compliance approval requirements. | High | Current | No completed legal review for a specific data source. |
| `docs/data/PRICE_VERIFICATION_PROCESS.md` | canonical | Price trust, freshness windows, review queue, anti-abuse controls, and transparency copy. | High | Current | Process is documented; implementation remains local seed/mock data. |
| `docs/project/MAKDOLAN_PROJECT_CONTEXT.md` | canonical supporting | Current context snapshot and not-implemented list. | Medium | Review soon | Snapshot from 2026-06-25; check newer domain artifacts first. |
| Operations domain artifacts | generated | Operational readiness constraints for launch, observability, release, and deployment risk. | Medium | Current | Generated artifacts do not override underlying policies or workflows. |
| `.ai/brain/domains/product/feature_inventory.md` | generated | Product feature success metric gaps and Product feature IDs used by BIZ-002 KPI extraction. | Medium | Current | Generated Product artifact; verify underlying Product sources before changing scope. |

## Missing Sources

| Missing source | Impact | Status | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Completed controlled user-test result summary | Demand validation, usefulness claims, and public-readiness claims cannot be proven. | TBD | High | Current |
| Numeric KPI thresholds and measurement plan | Business success cannot be evaluated beyond named signals. | TBD | High | Current |
| Named business stakeholders or owner roster | Accountability remains role-based only. | TBD | High | Current |
| Revenue model approval and pricing decision | Pricing, revenue, payment, and subscription claims remain unsupported. | TBD | High | Current |
| Cost model or operating budget | Provider, hosting, support, data operation, and acquisition-cost assumptions cannot be quantified. | TBD | High | Current |
| Go-to-market plan for public MVP | Launch channels, market sequencing, support readiness, and public positioning remain TBD. | TBD | High | Current |
| Compliance/legal review for public data, location privacy, and partnerships | Public launch, scraping research, partner data, and analytics readiness cannot be claimed. | TBD | High | Current |
| Support model and incident/customer-contact process | Public testing or launch support readiness cannot be claimed. | TBD | High | Current |
| Partnership approval or partner pipeline | Restaurant, affiliate, official API, or POS partnership claims remain hypotheses. | TBD | High | Current |

## Conflict Report

No direct Business source conflicts were found through MIP-E2-BIZ-004. Future roadmap and monetization documents contain exploratory opportunities, but `docs/product/PRODUCT_DECISIONS.md` and `docs/product/MVP_SCOPE.md` keep monetization, payments, owner tools, delivery integrations, production scraping, analytics, and public launch expansion out of current MVP scope unless later approved. BIZ-004 treats those exploratory items as risks or hypotheses, not approved implementation scope.
