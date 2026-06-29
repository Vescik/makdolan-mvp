# UX Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Defines sourced UX journeys, flows, interaction behavior, screen states, accessibility expectations, usability risks, and validation implications for Makdolan. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns:

- User journeys, task flows, navigation behavior, interaction patterns, screen-state expectations, accessibility expectations, controlled user-test questions, and UX validation implications.

Does not own:

- Product scope approval, visual design tokens, styling system decisions, application code ownership, data accuracy, release gates, business metrics, or test infrastructure ownership.

## UX Source-Of-Truth Rule

Use shipped implementation in `app/` and `src/screens/` for current screen behavior. Use `docs/product/MVP_SCOPE.md`, `docs/product/USER_STORIES.md`, and Product checkpoint docs for intended UX scope. Use `docs/testing/MANUAL_SMOKE_CHECKLIST.md` and `docs/testing/USER_TESTING_PLAN.md` for validation and research expectations. If product intent and implementation disagree, mark the UX behavior as `TBD` or disputed instead of resolving it silently.

## Personas And User Needs

| Persona or user | UX need | Current support | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Budget-constrained undecided eater | Enter a budget first and quickly receive food suggestions that fit. | Home screen starts with budget input and routes to preferences, then results. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/USER_STORIES.md`, `src/screens/HomeBudgetScreen.tsx` | High | Current |
| Student or young working person | Make a quick food decision without complex filters. | Preference step uses eight simple optional chips and can be skipped. | `docs/product/USER_STORIES.md`, `src/screens/PreferencesScreen.tsx` | High | Current |
| Controlled web tester | Understand Rzeszow-only mock data and estimated prices during first tests. | Copy states Rzeszow test market and estimated prices; testing plan requires facilitator briefing. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md`, `src/screens/HomeBudgetScreen.tsx` | High | Current |

## Flow Map

The full extracted flow inventory is maintained in `.ai/brain/domains/ux/flow_inventory.md` and `.ai/brain/domains/ux/flow_inventory.json`.

| Flow ID | Flow | Entry point | Steps | Exit state | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `UX-FLOW-001` | Budget-first recommendation flow | `/` | Enter valid budget -> continue to `/preferences` -> optionally select chips -> continue to `/results` -> open `/recommendations/[id]`. | User sees recommendation details for a selected item. | `app/index.tsx`, `app/preferences.tsx`, `app/results.tsx`, `app/recommendations/[id].tsx`, `src/screens/` | High | Current |
| `UX-FLOW-002` | Invalid budget recovery | `/` or `/results` with invalid budget param | Empty, zero, negative, or non-numeric budget shows Polish validation copy; user returns to budget entry when invalid params reach results. | User can enter a valid budget and continue. | `src/screens/HomeBudgetScreen.tsx`, `src/screens/RecommendationResultsScreen.tsx`, `src/screens/budgetValidation.ts`, `src/screens/budgetValidation.test.ts` | High | Current |
| `UX-FLOW-003` | No-results recovery | `/results` | Results screen shows empty state, explains no matching Rzeszow test data, and offers budget/preference adjustment actions. | User can change budget or preferences. | `src/screens/RecommendationResultsScreen.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `UX-FLOW-004` | Missing recommendation recovery | `/recommendations/[id]` | Unknown recommendation ID shows "not found" copy for local Rzeszow test data. | User sees an error state; no explicit recovery action is implemented. | `src/screens/RecommendationDetailsScreen.tsx` | High | Current |
| `UX-FLOW-005` | Local profile preferences placeholder | `/profile/preferences` | Screen explains local preferences are hidden from the main flow until useful. | No active preference persistence behavior. | `app/profile/preferences.tsx`, `src/screens/ProfilePreferencesScreen.tsx`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| `UX-FLOW-006` | Controlled user-testing flow | Web test build | Facilitator briefs tester, tester completes budget/preferences/results/details tasks, facilitator captures manual observations. | Manual feedback summary should feed Sprint 3 candidates. | `docs/testing/USER_TESTING_PLAN.md`, `docs/testing/USER_TEST_FEEDBACK_TEMPLATE.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | High | Current |

## Screen-State Map

The full extracted screen-state map is maintained in `.ai/brain/domains/ux/screen_state_map.md` and `.ai/brain/domains/ux/screen_state_map.json`.

| Screen | Normal state | Loading state | Empty state | Error state | Undefined or missing states | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home budget | Budget input defaults to `25`, Rzeszow test-market panel, estimated-price copy, continue button. | Not applicable; current flow is local. | Not applicable. | Inline validation for empty, non-numeric, zero, and negative budget. | No explicit loading or async submission state. | `src/screens/HomeBudgetScreen.tsx`, `src/screens/budgetValidation.ts` | High | Current |
| Preferences | Optional chip grid with Polish labels and checkbox accessibility state; user may continue with no chips. | Not applicable; current flow is local. | No empty state required because preferences are static. | No inline error state defined; missing budget param falls back to default budget, while malformed budget is forwarded to results and handled by the results invalid-budget state. | Missing explicit warning on the preferences screen when budget param is absent or malformed before results. | `src/screens/PreferencesScreen.tsx`, `src/screens/RecommendationResultsScreen.tsx`, `src/domain/recommendations/tagLabels.ts` | High | Current |
| Results | Ranked cards show place, item, estimated price, reason chips, and tags. | Not applicable; current data is local. | Empty state explains no matching options and provides budget/preference recovery actions. | Invalid budget param shows error copy and a budget-entry action. | No async loading state; no explicit data-load failure state because no remote data exists. | `src/screens/RecommendationResultsScreen.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Recommendation details | Shows item, restaurant, estimated price note, reason chips, and tags. | Not applicable; current data is local. | Not applicable when candidate exists. | Unknown ID shows a not-found message. | Missing explicit back/retry action inside not-found state; relies on platform/navigation behavior. | `src/screens/RecommendationDetailsScreen.tsx` | High | Current |
| Local preferences placeholder | Explains possible later local settings and that the section is hidden from main flow. | Not applicable. | Not applicable. | Not applicable. | Persistence behavior, save states, and validation states are intentionally not implemented. | `src/screens/ProfilePreferencesScreen.tsx`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |

## Interaction Patterns

| Pattern | Behavior | UX rule | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Budget input | User enters a decimal budget; comma decimals normalize to dot decimals. | Budget remains first and central. | `src/screens/HomeBudgetScreen.tsx`, `src/screens/budgetValidation.ts`, `docs/product/MVP_SCOPE.md` | High | Current |
| Preference chips | Chips are optional, toggleable, and expose checkbox role/state. | Keep choices simple and source-approved. | `src/screens/PreferencesScreen.tsx`, `docs/product/USER_STORIES.md` | High | Current |
| Recommendation cards | Cards are links to details and use compact decision context. | Hide internal scoring/reliability fields. | `src/screens/RecommendationResultsScreen.tsx`, `docs/product/MVP_SCOPE.md`, `src/domain/recommendations/reasonChips.test.ts` | High | Current |
| Reason chips | Chips explain budget fit, preference match, or simple utility without exposing scoring internals. | Treat as safe UX labels, not score explanations. | `docs/product/PRODUCT_CHECKPOINT_2.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/domain/recommendations/reasonChips.ts` | Medium | Current |
| Recovery actions | Empty state lets users change budget or preferences; invalid results state sends users back to budget. | Recovery must stay inside current MVP scope. | `src/screens/RecommendationResultsScreen.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |

## Accessibility Expectations And Gaps

The full accessibility knowledge audit is maintained in `.ai/brain/domains/ux/accessibility_audit.md` and `.ai/brain/domains/ux/accessibility_audit.json`.

| Area | Current evidence | Gap or expectation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Budget input labeling | Text input has `accessibilityLabel="Kwota budżetu"` and error copy uses `accessibilityLiveRegion="polite"`. | No recorded screen-reader smoke evidence. | `src/screens/HomeBudgetScreen.tsx` | High | Current |
| Buttons | Shared button sets `accessibilityRole="button"` and uses label or explicit accessibility label. | No recorded keyboard/focus traversal evidence. | `src/ui/Button.tsx` | High | Current |
| Preference chips | Chips expose `accessibilityRole="checkbox"` and checked state. | No recorded screen-reader verification for chip toggling. | `src/screens/PreferencesScreen.tsx` | High | Current |
| Result cards | Cards have `accessibilityLabel` for opening details. | Link focus/order behavior on web and native has not been manually recorded. | `src/screens/RecommendationResultsScreen.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon |
| Responsive readability | Manual checklist covers desktop, tablet, and mobile widths. | No screenshot baseline or recorded viewport evidence found. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon |
| Native accessibility | Native smoke placeholders exist. | iOS/Android smoke and accessibility observations are unrecorded. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |

## User Feedback

| Feedback artifact | Status | UX implication | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Controlled 3-5 user test plan | Ready to use. | UX should not claim validated user comprehension until results exist. | `docs/testing/USER_TESTING_PLAN.md` | High | Current |
| Feedback template | Available. | Observations should be collected manually before in-app feedback is considered. | `docs/testing/USER_TEST_FEEDBACK_TEMPLATE.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Current |
| Test results | Missing. | Flow usefulness, chip comprehension, and public-readiness UX claims remain `TBD`. | Repo inspection, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |

## UX Risks

| Risk | Impact | Mitigation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Manual/default location language conflicts with fixed Rzeszow implementation. | Users may believe location changes affect results outside Rzeszow. | Keep Rzeszow-only copy explicit; Product must resolve manual location before UX expansion. | `.ai/brain/domains/product/decisions.md`, `.ai/brain/domains/contradiction_report.md` | Medium | Review soon |
| Reason chips may be misunderstood or over-trusted. | Users may infer precise scoring or live data quality. | Validate in controlled testing; keep chips safe and non-technical. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | Medium | Current |
| Missing native smoke evidence. | Mobile UX readiness is not proven despite iOS/Android being first-class targets. | Run and record native smoke checks before mobile or broader testing. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| Accessibility verification is incomplete. | Assistive technology users may hit unrecorded issues. | Add screen-reader, keyboard/focus, and native accessibility checks before broader testing. | `src/screens/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon |

## Agent Usage Notes

- Do not invent onboarding, persistence, maps, ordering, account, analytics, or in-app feedback UX.
- Do not treat controlled testing as completed until a result artifact exists.
- Treat visual styling as Design unless it changes interaction behavior, accessibility, or screen-state recovery.
- For UX implementation changes, update this domain, Product dependencies, Testing implications, and manual smoke evidence.
