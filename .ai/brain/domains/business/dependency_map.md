# Business Dependency Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-business-dependency-map` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Maps Business dependencies and downstream impacts. |
| domain | Business |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

| Direction | Domain | Dependency | Impact | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product decisions and MVP scope define allowed Business claims, target users, market, and exclusions. | Business cannot approve MVP scope expansion alone. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| Upstream | Testing | Controlled user-test plans and future results determine demand validation and KPI evidence. | Business success remains TBD until tests/results exist. | `docs/testing/USER_TESTING_PLAN.md`, `kpi_map.md` | High | Current |
| Upstream | UX | User comprehension, trust, and feedback evidence inform demand and go-to-market assumptions. | Business should not infer demand without user evidence. | `docs/testing/USER_TESTING_PLAN.md`, `.ai/brain/domains/ux/` | Medium | Current |
| Upstream | Operations | Deployment, release, observability, incident, and support readiness constrain public launch and support claims. | Public launch and support readiness remain TBD while Operations gaps are open. | `.ai/brain/domains/operations/` | Medium | Current |
| Upstream | Architecture | Payments, analytics, backend, provider, partner, and data-source decisions require architecture/security review. | Business experiments can create technical, security, privacy, and release work. | `docs/data/DATA_STRATEGY.md`, `.ai/brain/domains/architecture/` | Medium | Current |
| Downstream | Product | Business KPI and demand evidence can inform Product backlog and scope decisions. | Product should use Business evidence only when sourced and validated. | `kpi_map.md`, `product_alignment_report.md` | Medium | Current |
| Downstream | Operations | Business launch/support expectations can require deployment, observability, incident, support, and data operations updates. | Operations risk changes when public testing, partnerships, analytics, or monetization are approved. | `business_risk_report.md`, `.ai/brain/domains/operations/` | Medium | Current |
| Downstream | Architecture | Business monetization, provider, analytics, payment, partnership, or support decisions can require architecture changes. | Architecture review is required before implementation. | `product_alignment_report.md`, `docs/product/MONETIZATION_PLAN.md` | Medium | Current |

## Dependency Rules

- Product source-of-truth wins for current MVP scope.
- Operations readiness gates constrain public launch and support claims.
- Testing evidence is required before KPI success claims.
- Business decisions that change implementation scope require impact analysis across Product, Architecture, Development, Testing, and Operations.
