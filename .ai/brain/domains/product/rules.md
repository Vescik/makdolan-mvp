# Product Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-rules` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Defines Product-domain source rules, acceptance rules, and stop conditions for agents. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Source Rules

| Rule | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Use `PRODUCT_DECISIONS.md` and `MVP_SCOPE.md` before PRD, roadmap, checkpoint, backlog, memory, or generated summaries for current product scope. | `.ai/brain/domains/source_of_truth_resolver.md` | High | Current |
| Verify shipped product behavior in `src/screens/`, `src/domain/recommendations/`, and `app/` before claiming behavior is implemented. | `.ai/brain/domains/source_of_truth_resolver.md` | High | Current |
| Treat `PRODUCT_CHECKPOINT_3.md` as controlled-test readiness, not public-launch readiness. | `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Current |
| Treat `SPRINT_3_BACKLOG_CANDIDATES.md` as candidate intake, not committed scope. | `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |
| Mark missing product facts as `TBD`; do not infer user-test results, business metrics, public readiness, or promoted backlog scope. | `.ai/brain/domains/DOMAIN_SCHEMA.yaml`, `.ai/brain/domains/knowledge_gap_report.md` | High | Current |

## Acceptance Rules

| Rule | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Product features must have source, confidence, freshness, status, and testable acceptance criteria. | `MIP-E2-PRODUCT-001`, `.ai/brain/domains/DOMAIN_SCHEMA.yaml` | High | Current |
| Features without measured success metrics must be flagged as metric gaps. | `docs/product/PRD.md`, `.ai/brain/domains/product/index.md` | High | Current |
| Product decisions must be sourced and must not be inferred as final from advisory docs. | `docs/product/PRODUCT_DECISIONS.md`, `.ai/brain/domains/source_of_truth_resolver.md` | High | Current |
| Roadmap items must be separated into current, controlled-test, candidate, future, or TBD status. | `docs/roadmap/ROADMAP.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |

## Stop Conditions

Stop before adding, approving, or treating as implemented:

- Ordering, baskets, checkout, refunds, payments, or delivery tracking.
- Delivery fees, delivery ordering, delivery pricing, delivery platform dependency, maps, route planning, or visible distance UI.
- Subscriptions, premium, paywalls, recommendation/search limits, restaurant owner panel, or restaurant self-service tools.
- Production scraping, production menu ingestion, scraper jobs, backend/API/database/migrations, analytics, or public testing.
- Full authentication, accounts, cloud sync, saved history, nutrition/macros, social features, AI chat as the main interface, or AI ranking as the core recommendation engine.
- Expansion outside Rzeszow.

These require a later approved product decision and cross-domain review.
