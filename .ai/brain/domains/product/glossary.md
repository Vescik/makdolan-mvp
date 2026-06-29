# Product Glossary

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-glossary` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Defines Product-domain terms future agents must use consistently. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Budget-first search | User starts with a food budget; recommendations are filtered and ranked around that budget. | `docs/product/MVP_SCOPE.md`, `docs/product/USER_STORIES.md`, `src/screens/HomeBudgetScreen.tsx`, `src/domain/recommendations/scoring.ts` | High | Current |
| Budget-first food decision helper | Product positioning: help users decide what to eat when they have a budget and want a quick suggestion. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md` | High | Current |
| Rzeszow test market | Initial MVP market using controlled local seed/mock data. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md`, `src/domain/recommendations/mockRecommendations.ts` | High | Current |
| Controlled seed/mock data | Small, reviewable local data used for MVP validation, not production scraping or live menu coverage. | `docs/product/MVP_SCOPE.md`, `docs/data/DATA_STRATEGY.md`, `src/domain/recommendations/mockRecommendations.ts` | High | Current |
| Preference tag | Controlled product vocabulary used for simple preference selection and recommendation matching: chicken, burger, pizza, kebab, vegetarian, small, filling, quick. | `docs/product/PRODUCT_DECISIONS.md`, `docs/data/SCORING_MODEL.md`, `src/domain/recommendations/types.ts` | High | Current |
| MVP result card | User-facing card showing restaurant/brand, item, estimated price, simple tags, and safe UX reason chips while hiding internal scoring/reliability fields. | `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/screens/RecommendationResultsScreen.tsx` | High | Current |
| Safe reason chip | UX-only label that helps explain a recommendation without exposing raw score, confidence, source, distance, or scoring breakdown. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/domain/recommendations/reasonChips.ts` | High | Current |
| Estimated price | Product copy that tells users the item price is approximate and may vary by location. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md`, `src/domain/recommendations/scoring.ts` | High | Current |
| Hidden internal metadata | Source, sourceUrl, lastVerifiedAt, confidence, price observation metadata, exact distance, score, and score breakdown that support reliability but are not primary MVP UI. | `docs/product/PRODUCT_DECISIONS.md`, `docs/data/SCORING_MODEL.md`, `src/domain/recommendations/types.ts` | High | Current |
| Controlled user testing | Small moderated web-first MVP test with 3-5 early users; not public testing. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | Medium | Current |
| Backlog candidate | Possible future scope that is not committed until supported by user evidence and approved Product decision. | `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |
| Public testing | Broader external testing that is not approved until user feedback, native smoke checks, and public data stance are resolved. | `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Current |
