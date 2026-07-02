# Minimal Design Authority

Status: Approved for current MVP baseline
Date: 2026-07-02
Owner role: Design system owner

This document defines the current minimal Design authority for the Makdolan MVP. It does not create a full design system. It tells future agents which checked-in implementation sources are authoritative for current visual behavior until a formal design system, tokens, component specs, and visual QA baseline are approved.

## Current Authority

For the current MVP, these checked-in sources define implemented visual behavior:

| Area | Current authority | Scope |
| --- | --- | --- |
| App shell and responsive content width | `src/ui/AppShell.tsx` | Scroll shell, page padding, vertical rhythm, max content width, and web/mobile content constraint. |
| Buttons | `src/ui/Button.tsx` | Current primary/secondary button variants, minimum height, radius, pressed state, text styling, and accessibility role defaults. |
| Text primitives | `src/ui/ScreenText.tsx` | Current title, subtitle, body, and label typography styles. |
| Screen-local patterns | `src/screens/` | Current cards, panels, chips, inputs, empty states, error states, result cards, and detail panels. |
| Route shell | `app/_layout.tsx` | Current navigation header colors, title styling, background, and status bar style. |
| Release assets | `app.json` and `assets/` | Current app icon, Android adaptive icon, monochrome icon, and web favicon paths. |

## Token Policy

Current color, spacing, radius, typography, and state values are implementation values. They may be documented as token candidates, but they are not a formal reusable token system until a later design-system decision approves names, semantic purpose, and migration rules.

Agents may use the current implementation values to preserve existing UI behavior. Agents must not claim that a complete token system, Storybook-style component library, brand system, or visual regression baseline exists.

## Component Policy

Current shared primitives are:

- `AppShell`
- `Button`
- `Title`
- `Subtitle`
- `BodyText`
- `Label`

Screen-local card, chip, panel, and input styles are current implementation patterns only. They may be reused conservatively inside existing screens, but promoting them into shared components requires a separate design/development decision and tests.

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

- This document does not approve a full brand system.
- This document does not approve a complete design-token taxonomy.
- This document does not prove visual regression coverage.
- This document does not prove WCAG compliance.
- This document does not approve native store release assets beyond documenting the current checked-in files.

## Review Rule

Update this document when a formal design system, token file, component library, mockup source, visual QA baseline, or brand/release-asset approval source is added.
