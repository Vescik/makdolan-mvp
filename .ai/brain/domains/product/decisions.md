# Product Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-decision-log` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Lists Product decisions, decision status, and source evidence. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| ID | Decision | Status | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `PD-001` | MVP targets students, young working people, and users who want a quick nearby food decision. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md` | High | Current | Use roles/personas, not individual users. |
| `PD-002` | Core problem is "I do not know what to eat"; product answer is budget plus simple preferences leading to food ideas. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md` | High | Current | Budget remains central but positioning is decision help. |
| `PD-003` | MVP market is Rzeszow with controlled chain and local-style seed/mock coverage. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md`, `src/domain/recommendations/mockRecommendations.ts` | High | Current | Current seed has 8 brands, 8 outlets, and 27 menu items. |
| `PD-004` | MVP recommendations are product-level dine-in or pickup-style food options; item price excludes delivery fees. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current | Delivery pricing and delivery platform dependency are excluded. |
| `PD-005` | The first product flow starts with budget input, followed by simple preferences. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/USER_STORIES.md`, `src/screens/HomeBudgetScreen.tsx`, `src/screens/PreferencesScreen.tsx` | High | Current | Shipped implementation matches this flow. |
| `PD-006` | MVP preferences are chicken, burger, pizza, kebab, vegetarian, small meal, filling meal, and something quick. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md`, `src/domain/recommendations/types.ts` | High | Current | User-facing labels can be localized; internal tag vocabulary stays controlled. |
| `PD-007` | Result cards hide confidence, price source, sourceUrl, lastVerifiedAt, scoring breakdown, price observation details, and distance. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current | Current result mapping hides these fields. |
| `PD-008` | Deterministic scoring is the MVP ranking baseline; AI is not the primary ranking engine. | Accepted | `docs/data/SCORING_MODEL.md`, `docs/architecture/ADR-0003-recommendation-engine.md`, `src/domain/recommendations/scoring.ts` | High | Current | AI ranking or AI chat would require later approval. |
| `PD-009` | No premium, subscriptions, paywalls, or recommendation/search limits in MVP. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current | Business hypotheses must not override this decision. |
| `PD-010` | First controlled user testing may proceed web-first with 3-5 users, but public testing is not approved. | Accepted for controlled testing only | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | Medium | Current | Native smoke checks and feedback/data stance remain gaps before broader testing. |
| `PD-011` | Sprint 3 backlog candidates are not committed scope until promoted after controlled user-test evidence and Product approval. | TBD | `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`, `docs/testing/USER_TESTING_PLAN.md` | Medium | Review soon | Candidate list requires actual tester observations and Product approval. |
| `PD-012` | Numeric success thresholds for public MVP expansion are defined. | TBD | `docs/product/PRD.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Current | Metric signals exist, but pass/fail thresholds are missing. |
