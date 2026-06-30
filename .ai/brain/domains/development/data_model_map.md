# Development Data Model Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-data-model-map` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Maps shipped TypeScript data models, local seed data, conceptual future persistence models, source evidence, confidence, freshness, and implementation gaps. |
| domain | Development |
| created | 2026-06-30 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Current TypeScript Data Model

| Model ID | Name | Kind | Status | Purpose | Key fields | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `DEV-DATA-001` | `PreferenceTag` | union type | shipped | Controlled preference vocabulary used by filters, tags, labels, and seed data. | `chicken`, `burger`, `pizza`, `kebab`, `vegetarian`, `small`, `filling`, `quick` | `src/domain/recommendations/types.ts`; `src/domain/recommendations/tagLabels.ts` | High | Current |
| `DEV-DATA-002` | `SearchInput` | type | shipped | Input contract for local recommendation scoring. | `budgetAmount`, `currency`, `locationLabel`, `distanceLimitKm`, `selectedTags`, `excludedTags`, `portionSizePreference`, `fulfillmentMode` | `src/domain/recommendations/types.ts`; `src/domain/recommendations/scoring.ts` | High | Current |
| `DEV-DATA-003` | `RestaurantBrand` | type | shipped | Brand identity for local recommendation candidates. | `id`, `name`, `normalizedName`, `type` | `src/domain/recommendations/types.ts`; `mockRecommendations.ts` | High | Current |
| `DEV-DATA-004` | `RestaurantOutlet` | type | shipped | Physical outlet data used by local scoring. | `id`, `brandId`, `name`, `address`, `city`, `distanceKm`, `rating`, `isOpenNow` | `src/domain/recommendations/types.ts`; `mockRecommendations.ts` | High | Current |
| `DEV-DATA-005` | `MenuItemPrice` | type | shipped | Internal price metadata for scoring and reliability. | `amount`, `currency`, `source`, `sourceUrl`, `lastVerifiedAt`, `confidence` | `src/domain/recommendations/types.ts`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| `DEV-DATA-006` | `MenuItem` | type | shipped | Recommendable item used by local candidates. | `id`, `brandId`, `name`, `category`, `tags`, `portionSize`, `basePrice`, `fulfillmentModes`, `active` | `src/domain/recommendations/types.ts`; `mockRecommendations.ts` | High | Current |
| `DEV-DATA-007` | `RecommendationCandidate` | type | shipped | Joined brand/outlet/menu item candidate for scoring. | `id`, `brand`, `outlet`, `menuItem` | `src/domain/recommendations/types.ts`; `mockRecommendations.ts` | High | Current |
| `DEV-DATA-008` | `RecommendationResult` | type | shipped | Scored candidate returned by recommendation functions. | candidate fields, `estimatedTotalPrice`, `score`, `scoreBreakdown`, `reasons`, `reasonChips`, `displayTags`, `confidence` | `src/domain/recommendations/types.ts`; `scoring.ts` | High | Current |
| `DEV-DATA-009` | `RecommendationResponse` | type | shipped | Result container with fallback for no matches. | `results`, `fallback` | `src/domain/recommendations/types.ts`; `scoring.ts` | High | Current |
| `DEV-DATA-010` | `RecommendationCardView` and `RecommendationDetailsView` | view-model types | shipped | UI-safe view models that hide internal reliability/scoring fields. | `restaurantName`, `itemName`, `estimatedPrice`, `displayTags`, `reasonChips`, `priceNote` | `src/domain/recommendations/types.ts`; `scoring.ts`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |
| `DEV-DATA-011` | `BudgetValidationResult` | type | shipped | Discriminated result for screen-level budget validation. | valid result: `amount`, `normalizedInput`; invalid result: `message` | `src/screens/budgetValidation.ts` | High | Current |
| `DEV-DATA-012` | `mockRecommendations` seed data | local data | shipped | Controlled Rzeszow candidate data bundled into the app. | brands, outlets, menu items, prices, source, lastVerifiedAt, confidence | `src/domain/recommendations/mockRecommendations.ts`; `docs/data/MENU_SEED_FORMAT.md` | High | Current |

## Planned/Future Persistence Models

| Model ID | Name | Kind | Status | Purpose | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `DEV-DATA-101` | `User` | conceptual database entity | `TBD` planned | Future authenticated user identity. | `docs/data/DATABASE_MODEL.md` | Medium | Review soon |
| `DEV-DATA-102` | `UserPreference` | conceptual database entity and shipped local type | partial | Shipped TypeScript type exists; persistence/auth is not shipped. | `src/domain/recommendations/types.ts`; `docs/data/DATABASE_MODEL.md` | High | Current |
| `DEV-DATA-103` | `PriceObservation` | conceptual database entity | `TBD` planned | Future user/operator/partner price observation. | `docs/data/DATABASE_MODEL.md`; `docs/data/PRICE_VERIFICATION_PROCESS.md` | Medium | Review soon |
| `DEV-DATA-104` | `RecommendationRequest` | conceptual database entity | `TBD` planned | Future persisted search request. | `docs/data/DATABASE_MODEL.md` | Medium | Review soon |
| `DEV-DATA-105` | `RecommendationResult` persistence | conceptual database entity | `TBD` planned | Future persisted result history for feedback/analytics. | `docs/data/DATABASE_MODEL.md` | Medium | Review soon |
| `DEV-DATA-106` | `UserFeedback` | conceptual database entity | `TBD` planned | Future feedback on recommendations. | `docs/data/DATABASE_MODEL.md` | Medium | Review soon |

## Data Model Gap Report

| Gap ID | Gap | Impact | Recommendation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| `DEV-DATA-GAP-001` | No database migration/schema files exist. | Persistence/API work cannot claim implementation readiness. | Keep persistence models `TBD` until migrations and contracts are added. | repo inspection; `docs/data/DATABASE_MODEL.md` | High | Current |
| `DEV-DATA-GAP-002` | Conceptual data docs include broader enum values than shipped TypeScript types. | Future implementation could mismatch current app tags/portion modes. | Map enum changes explicitly before backend or seed import work. | `docs/data/DATABASE_MODEL.md`; `src/domain/recommendations/types.ts` | High | Current |
| `DEV-DATA-GAP-003` | Local seed data freshness is manual. | Recommendations can become stale if used beyond MVP prototype. | Add data freshness process before production data claims. | `mockRecommendations.ts`; `docs/data/MENU_SEED_FORMAT.md` | High | Current |
| `DEV-DATA-GAP-004` | UI-safe view models hide internal fields, but this is enforced by convention, not a central serializer policy. | Future screen changes could expose confidence/source/scoring fields. | Keep adapter tests or review gates when UI display changes. | `scoring.ts`; `docs/IMPLEMENTATION_BASELINE.md` | High | Current |

## Data Model Source Rules

- Use `src/domain/recommendations/types.ts` as source of truth for shipped TypeScript data shapes.
- Use `src/domain/recommendations/mockRecommendations.ts` as source of truth for current bundled seed records.
- Use `docs/data/DATABASE_MODEL.md` only for planned persistence unless matching source/migration files exist.
- Do not introduce backend, database, provider, or analytics data retention without Architecture, Product, Testing, Operations, and security/privacy review.
