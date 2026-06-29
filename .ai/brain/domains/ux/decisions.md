# UX Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux-decision-log` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Lists UX decisions, status, source evidence, confidence, freshness, and open decision points. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Decision Table

| Decision ID | Decision | Status | Rationale or reason | Affected UX areas | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `UXD-001` | Keep budget entry as the first screen and main interaction. | accepted | Product scope defines budget-first search as the core MVP behavior, and implementation routes from budget to preferences/results. | Home, navigation, results filtering. | `docs/product/MVP_SCOPE.md`, `docs/product/USER_STORIES.md`, `src/screens/HomeBudgetScreen.tsx` | High | Current |
| `UXD-002` | Keep preferences optional and simple. | accepted | Product stories require simple preference selection without too much effort, and current screen allows continuing with no selected tags. | Preferences, results. | `docs/product/USER_STORIES.md`, `src/screens/PreferencesScreen.tsx` | High | Current |
| `UXD-003` | Use Polish user-facing labels for internal preference tags. | accepted | Product Checkpoint 3 marks preference clarity ready enough for controlled testing. | Preferences, result tags, details tags. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/domain/recommendations/tagLabels.ts`, `src/domain/recommendations/tagLabels.test.ts` | High | Current |
| `UXD-004` | Show visible invalid-budget validation instead of silently falling back. | accepted | Sprint 2 readiness requires invalid budget states with recovery paths. | Home, results error state. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/screens/budgetValidation.ts`, `src/screens/budgetValidation.test.ts` | High | Current |
| `UXD-005` | Keep result cards compact and free of internal fields. | accepted | Product scope forbids showing distance, confidence, source, sourceUrl, lastVerifiedAt, scoring breakdown, and price observation details. | Results, details, manual smoke. | `docs/product/MVP_SCOPE.md`, `src/screens/RecommendationResultsScreen.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `UXD-006` | Use safe reason chips as UX labels, not scoring explanations. | accepted-with-review | Checkpoint and implementation support reason chips, but Product Decision Board reconciliation remains open. | Results, details, user testing. | `docs/product/PRODUCT_CHECKPOINT_2.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `.ai/brain/domains/product/decisions.md`, `src/domain/recommendations/reasonChips.ts` | Medium | Current |
| `UXD-007` | Keep local profile preferences outside the main MVP flow. | accepted | Current placeholder states the section is hidden from the main flow until useful; persistence is not implemented. | Profile preferences, future persistence. | `src/screens/ProfilePreferencesScreen.tsx`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | High | Current |
| `UXD-008` | Use manual feedback collection before in-app feedback UI. | deferred | Product Checkpoint 3 recommends manual collection first and no in-app feedback implementation exists. | User testing, feedback, privacy. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md`, `.ai/brain/domains/product/decisions.md` | Medium | Review soon |
| `UXD-009` | Treat onboarding as missing/not implemented. | TBD | No dedicated onboarding flow source or implementation was found; the first screen and facilitator briefing carry current orientation. | Onboarding, first-use comprehension. | `src/screens/HomeBudgetScreen.tsx`, `docs/testing/USER_TESTING_PLAN.md`, repo inspection | High | Current |
| `UXD-010` | Treat native UX readiness as unverified until iOS/Android smoke evidence is recorded. | TBD | Native smoke placeholders exist, but no iOS/Android smoke outcomes were found. | iOS UX, Android UX, release readiness. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |

## Decisions Needing Follow-Up

| Decision ID | Follow-up needed | Owner role | Source | Confidence |
| --- | --- | --- | --- | --- |
| `UXD-006` | Product should reconcile reason chips with Product Decision Board v1 before expanding card explanations. | Product owner, UX researcher | `.ai/brain/domains/product/decisions.md`, `.ai/brain/domains/contradiction_report.md` | Medium |
| `UXD-008` | Decide whether and when feedback becomes in-app UX after manual test patterns are known. | Product owner, UX researcher, Security reviewer | `docs/product/PRODUCT_CHECKPOINT_3.md`, `.ai/brain/domains/product/decisions.md` | Medium |
| `UXD-009` | Decide whether a dedicated onboarding flow is needed after controlled testing. | Product owner, UX researcher | `docs/testing/USER_TESTING_PLAN.md` | Medium |
| `UXD-010` | Run and record native smoke checks before mobile user testing or release-sensitive claims. | Testing lead, UX researcher | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High |

## Decision Rule

Future agents must not treat `TBD`, `deferred`, or `accepted-with-review` UX decisions as approval to expand scope. UX expansion requires Product source approval plus Testing validation evidence.
