# UX Glossary

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux-glossary` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Defines UX-domain terms for future agents. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Budget-first flow | The primary journey where a user enters a food budget before preferences, results, or details. | `docs/product/MVP_SCOPE.md`, `src/screens/HomeBudgetScreen.tsx` | High | Current |
| Controlled user test | A moderated web-first test with 3-5 early users to validate comprehension of the MVP flow, not public readiness. | `docs/testing/USER_TESTING_PLAN.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| Empty state | A recovery state shown when no recommendations match the current budget/preferences. | `src/screens/RecommendationResultsScreen.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Error state | A state that explains invalid input or unavailable local data, such as invalid budget or missing recommendation ID. | `src/screens/budgetValidation.ts`, `src/screens/RecommendationResultsScreen.tsx`, `src/screens/RecommendationDetailsScreen.tsx` | High | Current |
| Estimated price copy | User-facing wording that communicates prices are estimates and may differ by location. | `docs/product/MVP_SCOPE.md`, `src/screens/HomeBudgetScreen.tsx`, `src/screens/RecommendationDetailsScreen.tsx` | High | Current |
| Preference chip | Optional toggle control for approved food preferences such as `Kurczak`, `Burger`, `Pizza`, `Kebab`, `Wegetariańskie`, `Mały posiłek`, `Sycące`, and `Szybka opcja`. | `docs/product/USER_STORIES.md`, `src/screens/PreferencesScreen.tsx`, `src/domain/recommendations/tagLabels.ts` | High | Current |
| Reason chip | Safe UX-only label explaining why a recommendation may fit, without exposing score, confidence, source, distance, or scoring breakdown. | `docs/product/PRODUCT_CHECKPOINT_2.md`, `src/domain/recommendations/reasonChips.ts`, `src/domain/recommendations/reasonChips.test.ts` | Medium | Current |
| Rzeszow test market | Current UX framing that recommendations use local Rzeszow mock/seed data only. | `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/screens/` | High | Current |
| Screen state | A documented normal, loading, empty, error, or undefined state for a screen. | `.ai/brain/domains/ux/index.md`, `src/screens/` | High | Current |
| UX recovery action | A user action that helps recover from invalid or empty states, such as changing budget or preferences. | `src/screens/RecommendationResultsScreen.tsx` | High | Current |
| Accessibility state | React Native accessibility metadata for interactive UI, such as checkbox state, button role, live region, or input label. | `src/screens/HomeBudgetScreen.tsx`, `src/screens/PreferencesScreen.tsx`, `src/ui/Button.tsx` | High | Current |
