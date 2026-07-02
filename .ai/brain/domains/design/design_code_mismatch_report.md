# Design-Code Consistency And Mismatch Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-code-mismatch-report` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Records neutral Design/code consistency checks, mismatches, owner-domain routing, downstream impact, and required validation evidence. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Consistency Scope

This report compares Design-domain knowledge against current Development implementation evidence. It does not assume Design is always correct and does not assume code is always correct. Missing formal Design authority is recorded as a mismatch or open question when future agents would otherwise over-trust implementation values as approved design intent.

Sources compared:

| Source group | Files | Usage | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Design token map | `.ai/brain/domains/design/token_map.md`; `.ai/brain/domains/design/token_map.json` | Expected token categories, implemented token candidates, hardcoded value groups, token conflict report. | High | Current |
| Design component map | `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/design/component_map.json` | Expected component identities, props, variants, state coverage, accessibility gaps, Testing implications. | High | Current |
| UX evidence | `.ai/brain/domains/ux/screen_state_map.md`; `.ai/brain/domains/ux/accessibility_audit.md` | Behavioral state ownership, accessibility expectations, Testing requirements. | High | Current |
| UI implementation | `src/ui/AppShell.tsx`; `src/ui/Button.tsx`; `src/ui/ScreenText.tsx`; `src/screens/`; `app/_layout.tsx` | Current shared primitives, screen-local visual patterns, route shell, props, variants, hardcoded style values. | High | Current |
| Release asset implementation | `app.json`; `assets/` | Current launcher icon, Android adaptive icon, monochrome icon, favicon paths, adaptive icon background color. | High | Current |
| Testing guidance | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Required smoke/visual/accessibility evidence; not completed validation evidence. | High | Current |

## Mismatch Report

| Mismatch ID | Affected component | Design expectation | Code implementation | Severity | Design source | Code source | Recommended resolution | Owner domain | Downstream impact | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `DESIGN-MISMATCH-001` | Design tokens and hardcoded style values | A formal token authority should define reusable token names, semantic purposes, categories, and governance before agents treat values as approved tokens. | Colors, typography, spacing, radius, border width, pressed opacity, content max width, and release asset paths/background color are hardcoded in `StyleSheet`, route options, and Expo app config. | High | `.ai/brain/domains/design/token_map.md`; formal token source `TBD` | `src/ui/`; `src/screens/`; `app/_layout.tsx`; `app.json`; `assets/` | Keep extracted values as `active-code-value` token candidates; create or approve a token authority before token refactors. | Design | Future Development changes could convert implementation evidence into false design decisions or drift across duplicated values. | High | Current |
| `DESIGN-MISMATCH-002` | Component library and screen-level patterns | A formal component spec should define shared components, props, variants, states, accessibility requirements, responsive behavior, token dependencies, and ownership. | Shared primitives exist for `AppShell`, `Button`, and `ScreenText`; budget input, panels, preference chips, result cards, empty-state panels, reason chips, and tag chips are screen-local patterns. | High | `.ai/brain/domains/design/component_map.md`; component specification `TBD` | `src/ui/`; `src/screens/` | Decide which repeated screen-level patterns should stay local versus become shared components before broad UI reuse or polish. | Design; Development | Reuse, state coverage, accessibility expectations, and Testing coverage can drift across screens. | High | Current |
| `DESIGN-MISMATCH-003` | Component props and extension points | Shared or promoted components should have documented prop contracts for behavior, visual states, accessibility labels, and testing hooks. | `Button` exposes `label`, `onPress`, optional `variant`, and optional `accessibilityLabel` only; text primitives pass through `TextProps`; screen-level chips/cards/inputs have no reusable prop contract. | Medium | `.ai/brain/domains/design/component_map.md`; prop contract source `TBD` | `src/ui/Button.tsx`; `src/ui/ScreenText.tsx`; `src/screens/HomeBudgetScreen.tsx`; `src/screens/PreferencesScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx` | Document existing props before adding disabled/loading/icon/testID behavior or promoting screen-local patterns. | Design; Development; Testing | Future agents could add ad hoc props or state behavior without testable visual/accessibility rules. | High | Current |
| `DESIGN-MISMATCH-004` | Interactive states for buttons, chips, cards, input, and route shell | Interactive components should explicitly define default, hover, visible focus, active/pressed, disabled, loading, error, success, and empty states where relevant or mark them not applicable. | `Button` has default primary/secondary and pressed opacity; preference chips have selected/unselected; budget input has invalid border; result card links and route stack lack visible hover/focus/active/error/loading state specs. | High | `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/ux/accessibility_audit.md` | `src/ui/Button.tsx`; `src/screens/HomeBudgetScreen.tsx`; `src/screens/PreferencesScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx`; `app/_layout.tsx` | Define missing visual states before claiming web/native accessibility readiness or adding async/disabled/loading behavior. | Design; UX; Testing | Keyboard/focus, web hover, touch target, disabled/loading, and visual QA readiness remain blocked. | High | Current |
| `DESIGN-MISMATCH-005` | Color usage and contrast evidence | Text, buttons, chips, panels, selected states, route shell, error states, and icon asset colors should have recorded contrast or visual accessibility evidence before readiness claims. | Hardcoded colors are mapped as token candidates, but no completed contrast audit or visual accessibility report was found. | High | `.ai/brain/domains/design/token_map.md`; `.ai/brain/domains/ux/accessibility_audit.md`; contrast report `TBD` | `src/ui/`; `src/screens/`; `app/_layout.tsx`; `app.json` | Run and record contrast validation for current colors before accessibility, visual-readiness, or release-readiness claims. | Design; Testing | Accessibility validation, release readiness, and future token approval remain limited. | High | Current |
| `DESIGN-MISMATCH-006` | Spacing, radius, borders, and duplicated screen-local styles | Repeated visual values should be governed by approved tokens or documented shared style primitives if reuse expands. | `borderRadius: 8`, `borderWidth: 1`, panel/card/chip padding/gaps, reason/tag chip styles, and panel styles are duplicated across shared and screen-local styles. | Medium | `.ai/brain/domains/design/token_map.md`; `.ai/brain/domains/design/component_map.md` | `src/ui/Button.tsx`; `src/screens/HomeBudgetScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx`; `src/screens/RecommendationDetailsScreen.tsx`; `src/screens/ProfilePreferencesScreen.tsx` | Keep current values as code evidence; introduce tokens or shared primitives only after Design/Development review. | Design; Development | Future edits can update one screen but miss another, creating visual drift. | High | Current |
| `DESIGN-MISMATCH-007` | Typography and semantic text structure | Typography should have a formal type scale, semantic heading rules, truncation guidance, and accessibility semantics before being treated as a design system. | Shared text primitives hardcode title/subtitle/body/label styles and pass through `TextProps`; screen-local values add result-card, price, chip, and detail typography without a formal type scale or semantic heading policy. | Medium | `.ai/brain/domains/design/token_map.md`; `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/ux/accessibility_audit.md` | `src/ui/ScreenText.tsx`; `src/screens/RecommendationResultsScreen.tsx`; `src/screens/RecommendationDetailsScreen.tsx`; `src/screens/PreferencesScreen.tsx` | Define typography hierarchy and semantic usage before broad text-system changes or accessibility readiness claims. | Design; UX; Development | Text changes may harm readability, heading semantics, or assistive-technology structure without clear rules. | High | Current |
| `DESIGN-MISMATCH-008` | Responsive behavior and viewport evidence | Responsive visual behavior should have recorded viewport/platform evidence across desktop, tablet, mobile web, iOS, and Android before broad readiness claims. | AppShell constrains content with `maxWidth: 720`, full width, scroll padding, and wrapping chip/card rows, but no completed responsive screenshot or smoke evidence is recorded. | Medium | `.ai/brain/domains/design/component_map.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `src/ui/AppShell.tsx`; `src/screens/PreferencesScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx`; `src/screens/RecommendationDetailsScreen.tsx` | Record responsive manual smoke evidence before claiming visual readiness or starting visual regression-sensitive work. | Design; Testing | Web/mobile layout regressions may be missed, especially text fit, chip wrapping, and card readability. | High | Current |
| `DESIGN-MISMATCH-009` | Screenshot/visual regression baseline | Visual-regression-sensitive work should have screenshot baselines or an explicit manual visual QA process with evidence storage. | No screenshot baseline, visual-regression test, or completed visual QA evidence was found; only manual checklist requirements exist. | Medium | Screenshot baseline source `TBD`; `.ai/brain/domains/design/open_questions.md` | Repo inspection; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Decide whether to add screenshot baselines before visual polish; otherwise record manual visual QA evidence per change. | Design; Testing; Operations | Future visual diffs will be harder to compare and certify. | High | Current |
| `DESIGN-MISMATCH-010` | Release asset rendering and brand approval | Launcher icon, Android adaptive icon, monochrome icon, favicon, and adaptive background color should have brand approval plus native/web rendering evidence before release-readiness claims. | `app.json` references checked-in asset files and Android background color, but no formal brand approval, native launcher rendering evidence, adaptive icon evidence, or web favicon smoke record was found. | Medium | `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/design/token_map.md`; brand approval source `TBD` | `app.json`; `assets/icon.png`; `assets/android-icon-foreground.png`; `assets/android-icon-background.png`; `assets/android-icon-monochrome.png`; `assets/favicon.png` | Validate release asset rendering during native/web smoke and record formal brand approval or keep it `TBD`. | Design; Operations; Testing | Release identity assets could be treated as ready without visual/native evidence. | High | Current |
| `DESIGN-MISMATCH-011` | Iconography and motion systems | In-app iconography, motion timing/easing, reduced-motion expectations, z-index/layering, and shadow/elevation should be specified before they are introduced. | No reusable in-app icon component, custom animation, motion timing/easing, z-index, shadow, or elevation values were found; only button pressed opacity and release icon assets exist. | Low | `.ai/brain/domains/design/token_map.md`; icon/motion policy `TBD` | `src/ui/Button.tsx`; `src/screens/`; `app.json`; `assets/` | Keep missing categories explicit as `TBD`; define policy before adding icons, custom animation, overlays, shadows, or layered UI. | Design; UX; Development | Low current implementation risk, but future additions need governance and validation routing. | Medium | Current |

## Recommended Fixes

| Recommendation ID | Recommendation | Priority | Owner domain | Related mismatch | Source |
| --- | --- | --- | --- | --- | --- |
| `DESIGN-REC-001` | Create or explicitly approve a formal design-system/token source before tokenizing hardcoded values. | High | Design | `DESIGN-MISMATCH-001` | `.ai/brain/domains/design/token_map.md` |
| `DESIGN-REC-002` | Decide which screen-level patterns should become shared components and document prop/state contracts before reuse expands. | High | Design; Development | `DESIGN-MISMATCH-002`; `DESIGN-MISMATCH-003` | `.ai/brain/domains/design/component_map.md`; `src/screens/` |
| `DESIGN-REC-003` | Define visible focus, hover, disabled, loading, error, success, and empty visual states before claiming accessibility or web/native readiness. | High | Design; UX; Testing | `DESIGN-MISMATCH-004` | `.ai/brain/domains/ux/accessibility_audit.md`; `src/ui/`; `src/screens/` |
| `DESIGN-REC-004` | Run and record contrast validation for text, actions, chips, panels, route shell, selected states, and error states. | High | Design; Testing | `DESIGN-MISMATCH-005` | `.ai/brain/domains/design/token_map.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` |
| `DESIGN-REC-005` | Record responsive smoke evidence for desktop, tablet, mobile web, iOS, and Android before broad visual readiness claims. | Medium | Testing; Design | `DESIGN-MISMATCH-008` | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `src/ui/AppShell.tsx` |
| `DESIGN-REC-006` | Decide whether screenshot baselines or manual visual QA records are required for visual-regression-sensitive work. | Medium | Design; Testing; Operations | `DESIGN-MISMATCH-009` | `.ai/brain/domains/design/open_questions.md` |
| `DESIGN-REC-007` | Validate launcher/favicon/adaptive icon rendering and record brand approval or keep release asset readiness as `TBD`. | Medium | Design; Operations; Testing | `DESIGN-MISMATCH-010` | `app.json`; `assets/`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` |
| `DESIGN-REC-008` | Keep iconography, motion, z-index, shadow, and layering categories as explicit `TBD` until a sourced implementation need exists. | Low | Design; UX; Development | `DESIGN-MISMATCH-011` | `.ai/brain/domains/design/token_map.md`; `src/ui/`; `src/screens/` |

## Open Questions

| Question ID | Question | Related mismatch | Owner domain | Status |
| --- | --- | --- | --- | --- |
| `DESIGN-Q001` | What source should become the formal design-system and token authority? | `DESIGN-MISMATCH-001` | Design | `TBD` |
| `DESIGN-Q002` | Should current code values become formal tokens, and what naming convention should be used? | `DESIGN-MISMATCH-001`; `DESIGN-MISMATCH-006` | Design; Development | `TBD` |
| `DESIGN-Q003` | Which screen-level patterns should become shared components? | `DESIGN-MISMATCH-002`; `DESIGN-MISMATCH-003` | Design; Development | `TBD` |
| `DESIGN-Q004` | Do current colors pass contrast expectations across normal, selected, secondary, chip, panel, route, icon-background, and error states? | `DESIGN-MISMATCH-005` | Design; Testing | `TBD` |
| `DESIGN-Q005` | What visible focus and hover treatments should web interactions use? | `DESIGN-MISMATCH-004` | Design; UX; Development | `TBD` |
| `DESIGN-Q006` | Are chip, card, and button touch targets visually sufficient across web mobile, iOS, and Android? | `DESIGN-MISMATCH-004`; `DESIGN-MISMATCH-008` | Design; Testing | `TBD` |
| `DESIGN-Q007` | Should screenshot baselines or visual regression checks be added? | `DESIGN-MISMATCH-009` | Design; Testing; Operations | `TBD` |
| `DESIGN-Q008` | Should Makdolan define iconography and motion policies now or defer them? | `DESIGN-MISMATCH-011` | Design; UX; Development | `TBD` |
| `DESIGN-Q009` | Are route headers, Polish titles, and app background part of a formal layout system or only route-shell implementation? | `DESIGN-MISMATCH-004`; `DESIGN-MISMATCH-008` | Design; Development | `TBD` |
| `DESIGN-Q010` | Who approves launcher icon, adaptive icon, monochrome icon, and favicon brand readiness, and where should rendering evidence live? | `DESIGN-MISMATCH-010` | Design; Operations; Testing | `TBD` |

## Testing Requirements

| Requirement ID | Requirement | Related mismatch | Owner domain | Evidence needed | Source |
| --- | --- | --- | --- | --- | --- |
| `DESIGN-TEST-001` | Run responsive layout and text-fit smoke across desktop, tablet, mobile web, iOS, and Android when visual code changes. | `DESIGN-MISMATCH-008` | Testing; Design | Manual smoke notes, screenshots, or documented tooling-unavailable reason. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `src/ui/AppShell.tsx` |
| `DESIGN-TEST-002` | Run contrast audit for text, buttons, chips, panels, selected states, route shell, release asset background color, and error states. | `DESIGN-MISMATCH-005`; `DESIGN-MISMATCH-010` | Design; Testing | Contrast report or visual QA record. | `.ai/brain/domains/ux/accessibility_audit.md`; `.ai/brain/domains/design/token_map.md` |
| `DESIGN-TEST-003` | Validate keyboard traversal, visible focus, hover, pressed/active, and route-focus behavior for buttons, chips, result cards, and route navigation. | `DESIGN-MISMATCH-004` | UX; Testing; Development | Keyboard/focus smoke evidence or automated UI test evidence. | `.ai/brain/domains/ux/accessibility_audit.md`; `src/ui/`; `src/screens/` |
| `DESIGN-TEST-004` | Preserve domain tests for visible labels, hidden internal fields, reason chips, tag labels, and budget validation when UI presentation changes. | `DESIGN-MISMATCH-002`; `DESIGN-MISMATCH-003` | Development; Testing | Existing unit tests plus affected UI smoke for presentation changes. | `src/screens/budgetValidation.test.ts`; `src/domain/recommendations/*.test.ts` |
| `DESIGN-TEST-005` | Establish screenshot baseline or manual visual QA evidence before visual-regression-sensitive work. | `DESIGN-MISMATCH-009` | Design; Testing; Operations | Baseline artifacts, manual visual QA notes, or explicit decision to defer. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` |
| `DESIGN-TEST-006` | Validate launcher icon, Android adaptive icon, monochrome icon, and web favicon rendering before release-readiness claims. | `DESIGN-MISMATCH-010` | Testing; Operations; Design | Standalone/dev-client/EAS/prebuild native evidence and web export favicon evidence. | `app.json`; `assets/`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` |
| `DESIGN-TEST-007` | Re-check motion/reduced-motion, z-index/layering, shadow/elevation, and in-app icon accessibility before introducing those categories. | `DESIGN-MISMATCH-011` | UX; Design; Development; Testing | Implementation plan review plus affected smoke evidence. | `.ai/brain/domains/design/token_map.md`; `.ai/brain/domains/ux/accessibility_audit.md` |

## Owner-Domain Assignment

| Owner domain | Owns | Related mismatches | Required action |
| --- | --- | --- | --- |
| Design | Formal design-system authority, token approval, component visual spec, typography, colors, spacing, visual states, release asset brand approval routing. | `DESIGN-MISMATCH-001` through `DESIGN-MISMATCH-011` | Keep implementation evidence separate from approved design intent; define or defer formal sources explicitly. |
| Development | Current code implementation, component props, route shell, screen-local styles, app config, asset references, and future refactors. | `DESIGN-MISMATCH-001`; `DESIGN-MISMATCH-002`; `DESIGN-MISMATCH-003`; `DESIGN-MISMATCH-004`; `DESIGN-MISMATCH-006`; `DESIGN-MISMATCH-007`; `DESIGN-MISMATCH-011` | Preserve current behavior unless Product/UX/Design approve a change; add tests for implementation changes. |
| UX | Behavior expectations, accessible names/roles/states, focus behavior, screen-reader expectations, and user-facing state decisions. | `DESIGN-MISMATCH-004`; `DESIGN-MISMATCH-007`; `DESIGN-MISMATCH-011` | Keep behavior requirements separate from Design visual rules; review accessibility expectations before implementation. |
| Testing | Contrast, responsive, keyboard/focus, touch-target, screenshot, native, release asset, and visual QA evidence. | `DESIGN-MISMATCH-004`; `DESIGN-MISMATCH-005`; `DESIGN-MISMATCH-008`; `DESIGN-MISMATCH-009`; `DESIGN-MISMATCH-010`; `DESIGN-MISMATCH-011` | Record validation evidence before readiness claims. |
| Operations | Phase certification, release-readiness gates, publication evidence, and release asset readiness routing. | `DESIGN-MISMATCH-009`; `DESIGN-MISMATCH-010` | Block release-readiness claims when visual/release asset evidence is missing. |
| Product | Product-visible content boundaries and hidden-field constraints for recommendation cards/details. | `DESIGN-MISMATCH-002`; `DESIGN-MISMATCH-003`; `DESIGN-MISMATCH-007` | Approve content/scope changes before visual work exposes new product behavior. |

## Readiness Decision

| Area | Decision | Reason |
| --- | --- | --- |
| Current implementation mapping | `usable-for-planning` | Code and Design maps align as implementation evidence with source/confidence/freshness. |
| Formal design-system readiness | `not-ready` | Formal token/component/spec authority remains `TBD`. |
| Accessibility readiness | `not-ready` | Contrast, focus, keyboard, screen-reader, touch-target, and native evidence remain missing. |
| Visual regression readiness | `not-ready` | Screenshot baseline and completed manual visual QA evidence are missing. |
| Release asset readiness | `not-ready` | Configured assets exist, but brand approval and native/web rendering evidence are missing. |

## Agent Usage Notes

- Treat each mismatch as a routing and evidence gap unless implementation code contradicts a sourced Product/UX/Design decision.
- Do not implement fixes from this report without a follow-up implementation prompt and affected validation plan.
- Do not claim visual, accessibility, native, or release asset readiness until the linked Testing requirements have recorded evidence.
- Prefer current code for shipped visual behavior, but prefer approved Design sources when they are added and explicitly supersede implementation candidates.
