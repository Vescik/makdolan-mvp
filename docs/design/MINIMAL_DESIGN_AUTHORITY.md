# Minimal Design Authority

Status: Superseded by MVP UI Foundation for `ui-foundation` and later branches
Date: 2026-07-06
Owner role: Design system owner

This document records the legacy minimal design authority and points to the current MVP UI foundation. The current implementation authority for the `ui-foundation` epic is `docs/design/MVP_UI_FOUNDATION.md`.

## Current Authority

For the MVP UI foundation, these checked-in sources define implemented visual behavior:

| Area | Current authority | Scope |
| --- | --- | --- |
| Design foundation | `docs/design/MVP_UI_FOUNDATION.md` | Appetite direction adaptation, MVP-safe design principles, component rules, token policy, accessibility expectations, and deferred concepts. |
| Role tokens | `src/ui/tokens.ts` | Current color, spacing, radius, typography, shadow, and layout token values. |
| App shell and responsive content width | `src/ui/AppShell.tsx` | Scroll shell, page padding, vertical rhythm, max content width, and web/mobile content constraint. |
| Buttons | `src/ui/Button.tsx` | Current primary, secondary, ghost, disabled, minimum height, radius, pressed state, text styling, and accessibility role defaults. |
| Text primitives | `src/ui/ScreenText.tsx` | Current title, subtitle, body, and label typography styles. |
| Shared panels, chips, budget input, and recommendation cards | `src/ui/Panel.tsx`, `src/ui/Chip.tsx`, `src/ui/BudgetInput.tsx`, `src/ui/RecommendationCard.tsx` | Current reusable MVP components promoted from screen-local patterns. |
| Screen-local composition | `src/screens/` | Current arrangement of shared components, empty states, and route-specific copy. |
| Route shell | `app/_layout.tsx` | Current navigation header colors, title styling, background, and status bar style. |
| Release assets | `app.json` and `assets/` | Current app icon, Android adaptive icon, monochrome icon, and web favicon paths. |

## Token Policy

Current color, spacing, radius, typography, shadow, and layout values are role-named implementation tokens in `src/ui/tokens.ts`.

Agents may use these tokens to preserve existing UI behavior. Agents must not claim that a Storybook-style component library, final brand system, custom font system, dark mode system, or visual regression baseline exists.

## Component Policy

Current shared primitives are:

- `AppShell`
- `Button`
- `Title`
- `Subtitle`
- `BodyText`
- `Label`
- `Panel`
- `Chip`
- `BudgetInput`
- `RecommendationCard`

Future components should reuse tokens and existing primitives before introducing new style values. Promoting additional screen-local patterns into shared components requires a clear reuse need and UI validation.

## Accessibility And Visual Evidence Policy

The implementation includes accessibility labels and basic touch target sizing in several places, but compliance is not claimed from this document alone.

Clean accessibility or visual-readiness claims require separate Testing or Design evidence for:

- Keyboard navigation.
- Visible focus behavior.
- Screen reader behavior.
- Contrast.
- Touch target measurements.
- Responsive visual smoke.
- Native iOS and Android visual smoke.
- Screenshot or visual regression baseline, when required for release confidence.

## Non-Goals

- This document does not approve a full brand system or custom font loading.
- This document does not approve delivery/location/provider UI beyond the current MVP scope.
- This document does not prove visual regression coverage.
- This document does not prove WCAG compliance.
- This document does not approve native store release assets beyond documenting the current checked-in files.

## Review Rule

Update this document when a formal design system, token file, component library, mockup source, visual QA baseline, or brand/release-asset approval source is added.
