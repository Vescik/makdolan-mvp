# Architecture Notes

## Cross-Platform Stack

- Proposed MVP client stack: Expo React Native + TypeScript for iOS, Android, and Web.
- Decision record: `docs/architecture/ADR-0001-cross-platform-stack.md`.
- Rationale: fastest single-codebase path for a solo founder, strong location/map ecosystem, good Codex maintainability, and practical future payment support.
- Initial skeleton exists with Expo Router routes under `app/`, screens under `src/screens/`, shared UI under `src/ui/`, and recommendation domain logic under `src/domain/recommendations/`.
- Verification entrypoints: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `bash scripts/verify-local.sh`.

## UI Foundation

- MVP UI direction is documented in `docs/design/MVP_UI_FOUNDATION.md`.
- Shared visual roles live in `src/ui/tokens.ts`; screens should use role tokens instead of hardcoded color, spacing, radius, typography, or layout values.
- Current reusable MVP UI primitives are `AppShell`, `Button`, `ScreenText`, `Panel`, `Chip`, `BudgetInput`, and `RecommendationCard`.
- The UI foundation adapts the uploaded Appetite design direction to the current MVP scope: budget-first Rzeszow seed-data recommendations with estimated item prices only.
- Delivery fees, provider handoff CTAs, manual location, distance display, sponsored cards, custom fonts, and dark mode remain future design/product work unless approved separately.

## Data Strategy

- Production MVP data must prioritize controlled seed data, Google Places restaurant discovery, user-submitted price observations, later restaurant self-service, and official APIs/partnerships.
- Production scraping is not an approved primary data source.
- Scraping is limited to risky research use after legal review and explicit approval.

## Recommendation Engine

- MVP recommendation engine should be deterministic and explainable.
- Initial ranking inputs: budget fit, distance, preference tags, price confidence, freshness, availability channel, open status, and basic quality signals.
- ML ranking should wait until enough search, click, feedback, and correction data exists.
