# UX Accessibility Knowledge Audit

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux-accessibility-audit` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Records sourced accessibility knowledge, gaps, severity, Design/Development/Testing implications, and required follow-up for Makdolan UX. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Accessibility Knowledge Summary

Makdolan has implementation evidence for selected accessibility behaviors, including a labeled budget input, polite live-region error copy, button roles, preference chip checkbox roles/states, and accessible result-card labels. This audit does not claim accessibility compliance because no completed keyboard, focus, screen-reader, color-contrast, touch-target, semantic-structure, responsive accessibility, or native assistive-technology validation evidence was found.

| Area reviewed | Current knowledge | Gap status | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Keyboard navigation | Interactive controls are built with React Native `Pressable`, `TextInput`, and Expo Router `Link`. | No recorded web keyboard traversal evidence. | `src/screens/`, `src/ui/Button.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon |
| Focus behavior | Route stack and interactive controls exist. | No recorded focus order, visible focus, focus return, or post-navigation focus evidence. | `app/_layout.tsx`, `src/ui/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon |
| Screen reader expectations | Labels/roles/states exist for budget input, buttons, preference chips, and result links. | No screen-reader smoke evidence for web, iOS, or Android. | `src/screens/`, `src/ui/Button.tsx` | High | Current |
| Color contrast concerns | Colors are hardcoded in screen and UI styles. | No contrast audit or token-backed contrast evidence found. | `src/screens/`, `src/ui/`, `.ai/brain/domains/design/` | Medium | Review soon |
| Form labeling | Budget input has an accessibility label and visible label. | Label association and screen-reader announcement order are not validated. | `src/screens/HomeBudgetScreen.tsx` | High | Current |
| Error messages | Budget errors are visible and use polite live region on Home; invalid results route shows error copy and recovery action. | Error announcement behavior is not validated; preferences has no malformed-budget warning. | `src/screens/HomeBudgetScreen.tsx`, `src/screens/RecommendationResultsScreen.tsx`, `src/screens/PreferencesScreen.tsx` | High | Current |
| Motion/animation | No custom animation or motion behavior was found in inspected screens. | Motion risk appears low, but no reduced-motion policy exists. | `src/screens/`, `src/ui/` | Medium | Current |
| Accessible names | Buttons use labels; result links have explicit open-detail labels; preference chips have labels. | Details panels, reason chips, and tag chips have no explicit semantic grouping guidance. | `src/screens/RecommendationResultsScreen.tsx`, `src/screens/RecommendationDetailsScreen.tsx`, `src/ui/Button.tsx` | High | Current |
| Touch targets | Shared button min height is 48; chips have padding but no measured target evidence. | Touch target validation is unrecorded for chips, cards, and native targets. | `src/ui/Button.tsx`, `src/screens/PreferencesScreen.tsx`, `src/screens/RecommendationResultsScreen.tsx` | Medium | Review soon |
| Semantic structure | Screen content uses text, labels, panels, links, and controls. | Heading/landmark/role structure has not been validated on web or native accessibility trees. | `src/screens/`, `src/ui/` | Medium | Review soon |

## Accessibility Gap Report

| Issue ID | Affected screen or flow | Severity | Expected behavior | Source | Confidence | Related Design component | Related test requirement | Recommendation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `UX-A11Y-AUDIT-001` | All screens; `UX-FLOW-001`; `UX-SCREEN-001` through `UX-SCREEN-006` | High | Keyboard users can traverse interactive controls in a logical order and activate the core budget-to-detail flow. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/screens/`, `src/ui/Button.tsx` | Medium | `Button`, result card link, preference chip, route stack | `A11Y-TEST-001` keyboard traversal smoke | Add a manual keyboard traversal requirement before broader testing; do not claim keyboard readiness until evidence exists. |
| `UX-A11Y-AUDIT-002` | All screens; route transitions | High | Focus behavior is predictable after route changes, error states, empty states, and details/not-found states. | `app/_layout.tsx`, `src/screens/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | `Stack`, `AppShell`, `Button`, `Link` | `A11Y-TEST-002` focus order and focus recovery smoke | Record focus order and post-action focus behavior on web; define follow-up before adding async or modal states. |
| `UX-A11Y-AUDIT-003` | `UX-SCREEN-001`; invalid budget flow | Medium | Budget input name, value, error text, and recovery state are announced clearly by assistive technology. | `src/screens/HomeBudgetScreen.tsx`, `src/screens/budgetValidation.test.ts` | High | `TextInput`, `Label`, `BodyText` error copy | `A11Y-TEST-003` form label and error announcement smoke | Validate screen-reader announcement of the budget field and live-region error; keep unit tests as copy evidence only. |
| `UX-A11Y-AUDIT-004` | `UX-SCREEN-002`; preference flow | Medium | Preference chips expose clear names, checkbox role, and checked state across supported platforms. | `src/screens/PreferencesScreen.tsx`, `src/domain/recommendations/tagLabels.test.ts` | High | Preference chip `Pressable` | `A11Y-TEST-004` chip role/state screen-reader smoke | Verify chip toggling with screen reader and keyboard/focus; keep label comprehension as user-test question. |
| `UX-A11Y-AUDIT-005` | `UX-SCREEN-003`; results cards; `UX-FLOW-005` | Medium | Recommendation cards expose meaningful accessible names and navigable semantics without hiding key visible information. | `src/screens/RecommendationResultsScreen.tsx`, `src/domain/recommendations/reasonChips.test.ts` | Medium | Result card `Link`, reason chips, tag chips | `A11Y-TEST-005` card semantics and navigation smoke | Validate how cards, nested text, reason chips, and tags are announced on web and native. |
| `UX-A11Y-AUDIT-006` | `UX-SCREEN-004`; details and not-found state | Medium | Details panels and not-found state provide understandable structure and recovery path for assistive-technology users. | `src/screens/RecommendationDetailsScreen.tsx`, `.ai/brain/domains/ux/screen_state_map.md` | Medium | Detail panel, reason chips, tag chips | `A11Y-TEST-006` details/not-found screen-reader smoke | Add smoke coverage for existing details and missing-ID state; consider in-screen recovery only if testing shows need. |
| `UX-A11Y-AUDIT-007` | All styled screens and components | Medium | Text, buttons, chips, panels, and status colors meet contrast expectations for normal and selected/error states. | `src/screens/`, `src/ui/`, `.ai/brain/domains/design/` | Medium | Button, chips, panels, text styles, color usage | `A11Y-TEST-007` contrast audit | Design must audit hardcoded colors and future tokens before accessibility readiness is claimed. |
| `UX-A11Y-AUDIT-008` | Preference chips, result cards, buttons, native targets | Medium | Interactive targets are large enough and usable on mobile and web. | `src/ui/Button.tsx`, `src/screens/PreferencesScreen.tsx`, `src/screens/RecommendationResultsScreen.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Button, chip, result card link | `A11Y-TEST-008` touch-target and responsive smoke | Validate touch target size and spacing during responsive/native smoke; button has min height evidence, chips/cards need observation. |
| `UX-A11Y-AUDIT-009` | All screens | Low | Motion does not block or disorient users and respects future reduced-motion needs. | `src/screens/`, `src/ui/` | Medium | Route stack, pressed states | `A11Y-TEST-009` motion/reduced-motion review | No custom animation found; add a motion rule before introducing animated transitions or loading states. |
| `UX-A11Y-AUDIT-010` | `UX-SCREEN-006`; native app shell | High | iOS and Android assistive-technology behavior is verified before mobile readiness claims. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `package.json`, `app/_layout.tsx` | High | `Stack`, `StatusBar`, `AppShell`, native controls | `A11Y-TEST-010` native accessibility smoke | Run and record iOS/Android accessibility smoke when simulator/emulator tooling is available. |

## Accessibility Rules.md Content

Add or preserve these rules in `.ai/brain/domains/ux/rules.md`:

| Rule ID | Rule | Enforcement | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `UX-A11Y-RULE-001` | Do not claim accessibility compliance or readiness without recorded assistive-technology, keyboard/focus, contrast, touch-target, and native evidence appropriate to the claim. | required | `.ai/brain/domains/ux/accessibility_audit.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `UX-A11Y-RULE-002` | Keep existing accessible names, roles, states, and live-region behavior when changing budget input, buttons, preference chips, result links, or errors. | required | `src/screens/`, `src/ui/Button.tsx` | High | Current |
| `UX-A11Y-RULE-003` | New loading, empty, error, disabled, feedback, onboarding, persistence, or remote-data states must include accessibility expectations and Testing requirements before implementation is marked done. | required | `.ai/brain/domains/ux/screen_state_map.md`, `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| `UX-A11Y-RULE-004` | Visual accessibility concerns such as color contrast, visible focus, spacing, touch targets, and typography must route to Design as well as UX and Testing. | required | `src/ui/`, `.ai/brain/domains/design/` | Medium | Review soon |
| `UX-A11Y-RULE-005` | Accessibility test plans must distinguish implementation evidence from completed validation evidence. | required | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `.ai/brain/domains/testing/` | High | Current |

## Accessibility Open Questions

| Question ID | Question | Why it matters | Owner role | Source | Status | Review timing |
| --- | --- | --- | --- | --- | --- | --- |
| `UX-A11Y-Q001` | Can keyboard-only users complete budget -> preferences -> results -> details on web? | Core web flow readiness is unproven without keyboard traversal evidence. | UX researcher, Testing lead | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/screens/` | `TBD` | Before broader testing. |
| `UX-A11Y-Q002` | How do screen readers announce budget errors, preference chips, result cards, details panels, and not-found states? | Implementation props exist, but assistive-technology behavior is unvalidated. | UX researcher, Testing lead | `src/screens/`, `src/ui/` | `TBD` | Before accessibility readiness claims. |
| `UX-A11Y-Q003` | Do hardcoded colors meet contrast expectations in normal, selected, secondary, error, chip, and panel states? | Design/code contrast is not validated. | Design system owner, UX researcher | `src/screens/`, `src/ui/` | `TBD` | During Design domain/token audit. |
| `UX-A11Y-Q004` | Are chip, card, and button touch targets acceptable on web mobile, iOS, and Android? | Mobile readiness cannot be claimed from web/source inspection alone. | UX researcher, Testing lead | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `package.json` | `TBD` | During responsive and native smoke. |
| `UX-A11Y-Q005` | Does route navigation preserve or restore focus in a usable way? | Navigation may be disorienting without focus evidence. | Development owner, UX researcher | `app/_layout.tsx`, `src/ui/AppShell.tsx` | `TBD` | Before route or app-shell changes. |

## Testing Requirements For Testing Domain

| Requirement ID | Requirement | Related issues | Owner domain | Evidence needed | Source | Confidence | Severity |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `A11Y-TEST-001` | Run web keyboard traversal for budget -> preferences -> results -> details, including empty and invalid states. | `UX-A11Y-AUDIT-001`, `UX-A11Y-AUDIT-002` | Testing | Manual smoke notes or automated UI evidence. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | High |
| `A11Y-TEST-002` | Record focus order and focus recovery after navigation, invalid budget, empty results, and not-found details. | `UX-A11Y-AUDIT-002`, `UX-A11Y-AUDIT-006` | Testing, Development | Focus smoke notes with follow-up issues for failures. | `app/_layout.tsx`, `src/screens/` | Medium | High |
| `A11Y-TEST-003` | Validate screen-reader announcements for budget label, value, validation errors, and results invalid-budget recovery. | `UX-A11Y-AUDIT-003` | Testing | Screen-reader smoke notes for web and native when available. | `src/screens/HomeBudgetScreen.tsx`, `src/screens/RecommendationResultsScreen.tsx` | High | Medium |
| `A11Y-TEST-004` | Validate preference chip accessible names, checkbox role/state, and toggle behavior. | `UX-A11Y-AUDIT-004` | Testing | Screen-reader and keyboard/focus notes. | `src/screens/PreferencesScreen.tsx` | High | Medium |
| `A11Y-TEST-005` | Validate result-card accessible names, card navigation, reason-chip/tag announcement, and hidden-field absence. | `UX-A11Y-AUDIT-005` | Testing | Manual or automated UI evidence plus existing unit tests. | `src/screens/RecommendationResultsScreen.tsx`, `src/domain/recommendations/reasonChips.test.ts` | Medium | Medium |
| `A11Y-TEST-006` | Validate details screen structure and missing-ID not-found state with assistive technology. | `UX-A11Y-AUDIT-006` | Testing | Screen-reader smoke notes and recovery recommendation if needed. | `src/screens/RecommendationDetailsScreen.tsx` | Medium | Medium |
| `A11Y-TEST-007` | Audit color contrast for text, buttons, chips, panels, selected states, and error states. | `UX-A11Y-AUDIT-007` | Design, Testing | Contrast report or visual QA record. | `src/screens/`, `src/ui/` | Medium | Medium |
| `A11Y-TEST-008` | Validate touch targets and spacing for buttons, chips, and cards across web mobile, iOS, and Android. | `UX-A11Y-AUDIT-008`, `UX-A11Y-AUDIT-010` | Design, Testing | Responsive/native smoke notes. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/ui/Button.tsx` | Medium | Medium |
| `A11Y-TEST-009` | Re-check motion/reduced-motion expectations before adding custom animations, loading indicators, skeletons, or transitions. | `UX-A11Y-AUDIT-009` | UX, Design, Development, Testing | Motion review in the related implementation plan. | `src/screens/`, `src/ui/` | Medium | Low |
| `A11Y-TEST-010` | Run iOS and Android accessibility smoke before mobile readiness claims. | `UX-A11Y-AUDIT-010` | Testing, Operations | Native smoke notes or tooling-unavailable record. | `package.json`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | High |

## Related Domain Mapping

| Domain | Responsibility from this audit | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| UX | Own accessibility expectations, gaps, open questions, and user-facing impact. | This audit; `.ai/brain/domains/ux/screen_state_map.md` | High | Current |
| Design | Own contrast, visible focus, touch-target, spacing, typography, and visual-state follow-up. | `src/ui/`, `.ai/brain/domains/design/` | Medium | Review soon |
| Development | Preserve and implement accessible names, roles, states, live regions, focus behavior, route semantics, and semantic structure when code changes. | `src/screens/`, `src/ui/`, `app/_layout.tsx` | High | Current |
| Testing | Own keyboard, focus, screen-reader, contrast, responsive, touch-target, and native accessibility evidence routing. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `.ai/brain/domains/testing/` | High | Current |
| Operations | Require explicit evidence before broader testing, PR publication, certification, or release-readiness claims. | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md` | High | Current |

## Agent Usage Notes

- Treat every issue in this audit as a knowledge gap or testing requirement, not as proof of a shipped defect.
- Do not implement visual or component changes from this audit without routing through Product/Design/Development and the applicable validation profile.
- Do not claim accessibility compliance, accessibility readiness, or mobile readiness until the relevant Testing requirements have recorded evidence.
