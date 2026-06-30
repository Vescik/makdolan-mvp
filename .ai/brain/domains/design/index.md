# Design Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Routes visual rules, component knowledge, implemented token candidates, design-system gaps, accessibility visual gaps, and Design validation requirements. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Ownership

Owns visual design principles, brand-rule gaps, implemented style values, design tokens or token candidates, component visual definitions, layout rules, typography, colors, spacing, icon and motion policy, responsive visual expectations, component visual states, design decisions, design governance, visual accessibility follow-up, and Design-domain dependencies.

Does not own product scope, route behavior, recommendation logic, user journey behavior, source code architecture, testing execution, release policy, business metrics, or accessibility compliance claims.

## Source Hierarchy

| Rank | Source | Design usage | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| 1 | `src/ui/AppShell.tsx`, `src/ui/Button.tsx`, `src/ui/ScreenText.tsx` | Current shared primitive implementation. | High | Current |
| 2 | `src/screens/` | Current screen-level visual patterns and state styling. | High | Current |
| 3 | `app/_layout.tsx` | Current route-shell header/background/status-bar visual styling. | High | Current |
| 4 | `app.json`, `assets/` | Current release/brand asset configuration for launcher icons, Android adaptive icon assets, and web favicon. | High | Current |
| 5 | `.ai/brain/domains/ux/screen_state_map.md`, `.ai/brain/domains/ux/accessibility_audit.md` | UX-owned behavior, component references, and accessibility gaps routed to Design. | High | Current |
| 6 | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Required visual, responsive, release asset, and accessibility smoke evidence. | High | Current |
| 7 | `docs/product/MVP_SCOPE.md` | Product scope constraints for visible cards/details/copy. | High | Current |
| 8 | Formal design-system, token, mockup, brand-approval, and screenshot-baseline sources | Missing; keep as `TBD`. | TBD | TBD |

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| The current app uses shared primitives for shell, button, and text only. | `src/ui/AppShell.tsx`, `src/ui/Button.tsx`, `src/ui/ScreenText.tsx` | High | Current |
| Current visual language is implemented as muted green/white UI, dark green text, green primary actions, light green-gray secondary surfaces/borders, white cards/panels, and red error accents. | `src/ui/`, `src/screens/`, `app/_layout.tsx` | High | Current |
| AppShell constrains content to a centered max width of 720 with horizontal padding 20, vertical padding 24, and inner gap 16. | `src/ui/AppShell.tsx` | High | Current |
| Button supports only `primary` and `secondary` variants, a pressed opacity state, minimum height 48, border radius 8, and label text weight 700. | `src/ui/Button.tsx` | High | Current |
| Title, Subtitle, BodyText, and Label have shared code styles, but no formal typography scale source was found. | `src/ui/ScreenText.tsx`; repo inspection | High | Current |
| Inputs, preference chips, result cards, empty-state panels, detail panels, reason chips, and tag chips are screen-level patterns rather than shared components. | `src/screens/` | High | Current |
| Launcher, Android adaptive icon, monochrome icon, and web favicon assets are configured, but native/web rendering evidence and formal brand approval are missing. | `app.json`; `assets/`; `.ai/brain/domains/design/source_map.json` | High | Current |
| No formal design-system source, approved token source, component spec, Storybook-equivalent source, reusable in-app icon system, mockups, screenshot baseline, contrast report, or visual regression baseline was found. | Repo inspection; `.ai/brain/domains/design/source_map.json` | High | Current |
| Accessibility visual follow-up is required for contrast, visible focus, touch targets, typography, spacing, and native smoke evidence before readiness claims. | `.ai/brain/domains/ux/accessibility_audit.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |

## Domain Artifacts

| Artifact | Purpose | Status |
| --- | --- | --- |
| `domain.yaml` | Machine-readable Design metadata, policies, entities, decisions, dependencies, quality gates, and open questions. | active |
| `source_map.json` | Machine-readable source inventory with authority, confidence, freshness, risks, and missing sources. | active |
| `token_map.md` / `token_map.json` | Implemented code values grouped as token candidates and formal-token gaps. | active |
| `component_map.md` / `component_map.json` | Shared, screen-level, route-shell, and release asset pattern map with props, dependencies, known/missing/not-applicable states, and validation gaps. | active |
| `design_code_mismatch_report.md` / `design_code_mismatch_report.json` | Neutral DESIGN-004 consistency report comparing Design token/component knowledge with current UI implementation, source pairs, severity, downstream impact, Testing requirements, and owner-domain routing. | active |
| `glossary.md` | Design terms for future agents. | active |
| `decisions.md` | Design decision log with active/deferred statuses. | active |
| `rules.md` | Design operating rules and stop conditions. | active |
| `dependency_map.md` | Cross-domain ownership and validation dependencies. | active |
| `open_questions.md` | Design-system, token, component, visual QA, accessibility, and responsive TBDs. | active |
| `validation_report.md` | Structural and validation evidence for this Design build. | active |

## Design Principles

| Principle | Current evidence | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Budget-first clarity | Screens prioritize budget entry, simple preferences, safe recommendation cards, and detail panels. | `src/screens/`, `docs/product/MVP_SCOPE.md` | High | Current |
| Plain MVP presentation | Visual structure uses simple text, panels, cards, chips, and buttons without decorative media or complex animation. | `src/screens/`, `src/ui/` | High | Current |
| Reuse before expansion | Shared shell/button/text primitives exist and should be inspected before introducing new visual abstractions. | `src/ui/` | High | Current |
| Source-aware visual claims | Hardcoded implementation values can be documented, but formal tokens and brand rules remain TBD until sourced. | `.ai/brain/domains/design/source_map.json` | High | Current |
| Validation before readiness | Contrast, focus, responsive, touch-target, screenshot, and native readiness require Testing evidence. | `.ai/brain/domains/ux/accessibility_audit.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |

## Design-Code Mismatch Summary

| Mismatch or gap | Impact | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Formal token authority is missing while hardcoded in-app and release-asset values exist in code/config. | Agents may overstate code values as approved design decisions. | `src/ui/`, `src/screens/`, `app/_layout.tsx`, `app.json`, `assets/` | High | Current |
| Screen-level patterns are not fully shared or specified. | Reuse, prop contracts, state coverage, accessibility expectations, and Testing coverage are harder to validate across screens. | `src/ui/`, `src/screens/`, `.ai/brain/domains/design/component_map.md` | High | Current |
| Component states are incomplete for hover, visible focus, disabled, loading, error, success, and empty variants where relevant. | Web/mobile accessibility and visual QA claims remain blocked. | `src/ui/Button.tsx`, `src/screens/`, `app/_layout.tsx`, `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| Contrast, responsive, screenshot, native, and release-asset rendering evidence are missing. | Design, accessibility, visual QA, native, and release-readiness claims cannot be made. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `app.json`, repo inspection | High | Current |

## Stop Conditions

- Stop before inventing design tokens, component variants, mockups, brand rules, icon sets, or screenshot baselines.
- Stop before claiming accessibility compliance, contrast readiness, visual QA readiness, or native visual readiness without Testing evidence.
- Stop before changing product-visible content, hidden recommendation fields, or flow behavior from Design artifacts alone.
- Stop before using generated summaries as source of truth without checking primary code/docs.
