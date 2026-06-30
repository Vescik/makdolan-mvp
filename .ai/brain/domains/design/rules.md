# Design Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-rules` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Defines Design rules, source requirements, validation expectations, and stop conditions. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Operating Rules

| Rule ID | Rule | Enforcement | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `DESIGN-RULE-001` | Do not invent formal design tokens, component variants, mockups, icons, brand rules, or visual QA evidence. | required | MIP-E2-DESIGN-001; `.ai/brain/domains/design/source_map.json` | High | Current |
| `DESIGN-RULE-002` | Treat hardcoded code/config values as implemented token candidates, not approved formal tokens or approved brand rules. | required | `src/ui/`; `src/screens/`; `app/_layout.tsx`; `app.json`; `assets/` | High | Current |
| `DESIGN-RULE-003` | Inspect `src/ui/`, affected screen StyleSheet values, route-shell styling, release asset config/files, UX screen-state map, UX accessibility audit, and manual smoke checklist before planning visual or release asset changes. | required | `src/ui/`; `src/screens/`; `app/_layout.tsx`; `app.json`; `assets/`; `.ai/brain/domains/ux/`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `DESIGN-RULE-004` | Preserve Product-approved visible recommendation boundaries unless Product explicitly approves scope expansion. | required | `docs/product/MVP_SCOPE.md`; `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| `DESIGN-RULE-005` | Keep UX behavior and accessibility expectations in UX; route visual-system concerns to Design and validation evidence to Testing. | required | `.ai/brain/domains/ux/screen_state_map.md`; `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| `DESIGN-RULE-006` | Do not claim contrast, visible-focus, touch-target, screenshot, responsive, native, launcher icon, favicon, or accessibility readiness without recorded validation evidence. | required | `.ai/brain/domains/ux/accessibility_audit.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `app.json`; `assets/` | High | Current |
| `DESIGN-RULE-007` | Shared component changes require Development and Testing review because `src/ui` primitives are reused across screens. | required | `src/ui/`; `.ai/brain/domains/design/component_map.md` | High | Current |
| `DESIGN-RULE-008` | New visual states must be listed as default, hover, focus, active/pressed, disabled, loading, error, success, and empty where relevant. | required | MIP-E2-DESIGN-001; `.ai/brain/domains/design/component_map.md` | High | Current |

## Source-Of-Truth Rules

| Rule ID | Rule | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `DESIGN-SOT-001` | Use source code and app configuration as source of truth for shipped visual implementation and configured release asset paths. | `src/ui/`; `src/screens/`; `app/_layout.tsx`; `app.json`; `assets/` | High | Current |
| `DESIGN-SOT-002` | Use UX artifacts for behavior, screen states, and accessibility expectations, not visual token approval. | `.ai/brain/domains/ux/screen_state_map.md`; `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| `DESIGN-SOT-003` | Use Product artifacts for MVP content scope and hidden-field boundaries. | `docs/product/MVP_SCOPE.md`; `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| `DESIGN-SOT-004` | Use Testing artifacts for evidence requirements and completed validation status. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `.ai/brain/domains/testing/` | High | Current |
| `DESIGN-SOT-005` | If formal design-system artifacts appear later, review this domain before agents use them as higher authority. | `.ai/brain/domains/design/open_questions.md` | High | Current |

## Stop Conditions

- Stop when a visual claim has no source, confidence, or freshness.
- Stop when an implementation plan requires a formal token, mockup, screenshot baseline, or component spec that is not present.
- Stop when a Design artifact would change Product scope or UX behavior.
- Stop before publication/release readiness claims if contrast, focus, responsive, touch-target, screenshot, native, launcher icon, adaptive icon, or favicon evidence is missing.
