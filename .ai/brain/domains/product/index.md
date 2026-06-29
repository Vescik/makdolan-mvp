# Product Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Routes product scope, user problem, MVP boundaries, and backlog intake knowledge. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns product scope, target user problem, MVP boundaries, accepted product decisions, and backlog intake rules.

Does not own UI implementation, architecture choices, test commands, release operations, or revenue commitments.

## Source Hierarchy

1. `docs/product/PRODUCT_DECISIONS.md`
2. `docs/product/MVP_SCOPE.md`
3. `docs/product/PRD.md`
4. `docs/product/USER_STORIES.md`
5. `project-context/PRODUCT_BRIEF.md`
6. Current implemented routes and screens when verifying shipped behavior.

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Makdolan MVP is a budget-first food decision helper for controlled Rzeszow data. | `docs/product/MVP_SCOPE.md`, `project-context/PRODUCT_BRIEF.md` | High | Current |
| Ordering, checkout, payments, full auth, delivery tracking, nutrition/macros, social features, and AI chat as main UI are out of MVP scope. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| Result cards should show simple user-safe fields and hide internal confidence, source, freshness, distance, and scoring breakdown. | `docs/product/MVP_SCOPE.md`, `docs/data/SCORING_MODEL.md` | High | Current |
| Current app implements budget entry, preferences, results, details, and profile preferences routes. | `app/`, `src/screens/` | High | Current |
| Controlled user-test results are not yet present. | `docs/testing/USER_TESTING_PLAN.md`, repo inspection | High | Current |

## Validation And Freshness

Use Product docs plus current source inspection before product-scope changes. Validate docs-only changes with `git diff --check`; escalate to the relevant app profile when user-facing behavior changes.

## Stop Conditions

Stop before adding monetization, auth, payments, ordering, delivery, scraping, production data ingestion, or AI chat as primary UI without an approved product decision.
