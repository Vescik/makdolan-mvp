# UX Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Routes user-flow, usability, research, accessibility, and UX evidence for Makdolan. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns current user flow maps, controlled user-testing evidence, usability risks, accessibility observations, and UX open questions.

Does not own product scope approval, visual design-system decisions, code ownership, or release gates.

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Current core flow is budget entry to preferences to results to details. | `app/`, `src/screens/` | High | Current |
| Manual smoke checklist covers budget-to-detail flow. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Controlled 3-5 user testing is planned, but results are not present. | `docs/testing/USER_TESTING_PLAN.md`, repo inspection | High | Current |
| Accessibility labels/states exist in key budget/preference/results interactions. | `src/screens/HomeBudgetScreen.tsx`, `src/screens/PreferencesScreen.tsx`, `src/screens/RecommendationResultsScreen.tsx` | High | Current |

## Validation And Freshness

UX doc changes use docs-only or AI Brain Governance validation. UX implementation changes use UI/Screens validation and require web build plus appropriate smoke evidence.

## Stop Conditions

Stop before changing user flow scope if Product has not accepted the related behavior.
