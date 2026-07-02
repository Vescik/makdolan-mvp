# Business Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-business-decision-log` |
| class | `canonical` |
| owner | Business owner |
| status | `active` |
| authority | Lists Business decisions, hypotheses, missing rationale, and cross-domain impacts. |
| domain | Business |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

| Decision ID | Decision | Status | Source | Confidence | Freshness | Notes | Affected domains |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIZ-DEC-001 | Do not monetize during initial MVP validation. | accepted | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current | No user charging, premium, subscriptions, paywalls, recommendation/search limits, ordering, or payments in MVP. | Product, UX, Development, Operations, Testing, Architecture |
| BIZ-DEC-002 | Proceed only with controlled 3-5 user testing; public testing is not approved. | accepted | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current | Public readiness remains blocked by native smoke, feedback handling, data reliability, compliance, and Operations gaps. | Product, UX, Testing, Operations, Business |
| BIZ-DEC-003 | Future monetization paths are hypotheses until demand and trust are validated. | proposed | `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md` | Medium | Current | Featured deals, self-service, affiliate links, premium, and data insights are post-MVP hypotheses. | Product, Architecture, Operations, Business |
| BIZ-DEC-004 | Partnerships and official data integrations are future/post-MVP options. | proposed | `docs/data/DATA_STRATEGY.md`, `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md` | Medium | Current | Requires Product approval, compliance review, data rights, support model, and architecture review. | Product, Architecture, Operations, Business |
| BIZ-DEC-005 | Numeric KPI thresholds are not yet defined. | unknown | `docs/product/PRD.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `kpi_map.md` | High | Current | Metric signals exist, but thresholds, measurement plan, and result evidence are missing. | Product, Testing, Operations, Business |
| BIZ-DEC-006 | Named business stakeholders are not yet assigned. | unknown | `stakeholder_map.md`, repository inspection | High | Current | Only roles are known; real people remain TBD. | Business, Operations |

## Decisions Missing Rationale

| Decision | Missing rationale | Source | Confidence | Status |
| --- | --- | --- | --- | --- |
| Rzeszow first market | Why Rzeszow was selected is not documented. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | active gap |
| No numeric KPI thresholds | No threshold-setting rationale exists. | `docs/product/PRD.md`, `kpi_map.md` | High | active gap |
| Future monetization sequence | Hypotheses are listed, but no selection criteria or owner decision exists. | `docs/product/MONETIZATION_PLAN.md` | Medium | active gap |

## Contradictions Or Unsupported Decisions

No direct Business decision contradictions were found during MIP-E2-BIZ-001. Future monetization and roadmap ideas remain hypotheses and must not be treated as approved MVP scope.
