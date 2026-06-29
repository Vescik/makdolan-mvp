# Design-Code Consistency And Mismatch Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-code-mismatch-report` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Records neutral Design/code mismatches, missing design evidence, downstream impact, and recommended resolution. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Mismatch Report

| Mismatch ID | Affected component | Design expectation | Code implementation | Severity | Design source | Code source | Recommended resolution | Owner domain | Downstream impact | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `DESIGN-MISMATCH-001` | Tokens | Formal source should define reusable token names, purposes, and governance before agents treat values as approved tokens. | Colors, spacing, type, radius, borders, motion, and max width are hardcoded in code. | High | Formal design-token source `TBD` | `src/ui/`; `src/screens/`; `app/_layout.tsx` | Keep values as implemented token candidates; create token authority before token refactor. | Design | Development refactors and visual QA could drift without approved tokens. | High | Current |
| `DESIGN-MISMATCH-002` | Component library | Formal component spec should define props, variants, states, accessibility requirements, and responsive behavior. | Shared components exist only for shell, button, and text; chips/cards/panels/inputs are screen-local patterns. | Medium | Component spec `TBD` | `src/ui/`; `src/screens/` | Decide which screen-level patterns should become shared components before broad UI polish. | Design; Development | Reuse, state coverage, and test planning are harder. | High | Current |
| `DESIGN-MISMATCH-003` | Button, chip, result card, input | Interactive components should have visible focus/hover/disabled/loading/error/success states where relevant. | Button has pressed state only; chip has selected/unselected; result card and input lack complete visual-state spec. | High | UX accessibility audit; formal component spec `TBD` | `src/ui/Button.tsx`; `src/screens/` | Define missing states before claiming web/native accessibility or visual readiness. | Design; UX; Testing | Keyboard/focus and accessibility readiness claims remain blocked. | High | Current |
| `DESIGN-MISMATCH-004` | Color system | Contrast should be validated for text, actions, chips, panels, selected state, and error state. | Colors are hardcoded; no contrast audit evidence found. | High | `.ai/brain/domains/ux/accessibility_audit.md`; contrast report `TBD` | `src/ui/`; `src/screens/` | Run contrast audit and record evidence before accessibility readiness claims. | Design; Testing | Accessibility validation and release-readiness claims remain limited. | High | Current |
| `DESIGN-MISMATCH-005` | Responsive visual QA | Responsive behavior should have recorded viewport/platform evidence for visual claims. | AppShell has maxWidth 720 and wrapping layouts, but no completed responsive screenshot/smoke evidence found. | Medium | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `src/ui/AppShell.tsx`; `src/screens/` | Record responsive smoke evidence before broad UI readiness claims. | Testing; Design | Web/mobile layout regressions may be missed. | High | Current |
| `DESIGN-MISMATCH-006` | Screenshot baseline | Visual regression-sensitive work should have screenshot baselines or explicit manual visual QA process. | No screenshot baseline or visual-regression process found. | Medium | Screenshot baseline `TBD` | Repo inspection | Decide whether visual baselines are required before visual polish. | Design; Testing; Operations | Future visual changes are harder to compare. | High | Current |
| `DESIGN-MISMATCH-007` | Iconography and motion | Icon and motion systems should be specified before use. | No icon system or custom animation found; only pressed opacity exists. | Low | Icon/motion policy `TBD` | `src/ui/Button.tsx`; `src/screens/` | Keep as TBD; define policy before adding icons or custom motion. | Design; UX | Low current risk, but future additions need governance. | Medium | Current |

## Recommended Fixes

| Recommendation ID | Recommendation | Priority | Owner | Source |
| --- | --- | --- | --- | --- |
| `DESIGN-REC-001` | Create or identify a formal design-system/token source before tokenizing hardcoded values. | High | Design system owner | `DESIGN-MISMATCH-001` |
| `DESIGN-REC-002` | Decide whether chips, cards, panels, and inputs should become shared components. | Medium | Design system owner; Engineering lead | `DESIGN-MISMATCH-002` |
| `DESIGN-REC-003` | Define visible focus, hover, disabled, loading, error, and success visual states for interactive patterns when relevant. | High | Design system owner; UX researcher | `DESIGN-MISMATCH-003` |
| `DESIGN-REC-004` | Run and record contrast validation for current color usage. | High | Design system owner; Testing lead | `DESIGN-MISMATCH-004` |
| `DESIGN-REC-005` | Record responsive smoke evidence and decide whether screenshot baselines are required. | Medium | Testing lead; Design system owner | `DESIGN-MISMATCH-005`; `DESIGN-MISMATCH-006` |

## Open Questions

| Question ID | Question | Related mismatch |
| --- | --- | --- |
| `DESIGN-Q001` | What is the formal design-system source of truth? | `DESIGN-MISMATCH-001` |
| `DESIGN-Q003` | Which screen-level patterns should become shared components? | `DESIGN-MISMATCH-002` |
| `DESIGN-Q004` | Do current colors pass contrast expectations? | `DESIGN-MISMATCH-004` |
| `DESIGN-Q007` | Should screenshot baselines or visual regression checks be added? | `DESIGN-MISMATCH-006` |

## Testing Requirements

| Requirement ID | Requirement | Related mismatch | Owner domain |
| --- | --- | --- | --- |
| `DESIGN-TEST-001` | Responsive layout and text-fit smoke across desktop, tablet, mobile web, iOS, and Android when visual code changes. | `DESIGN-MISMATCH-005` | Testing |
| `DESIGN-TEST-002` | Contrast audit for text, buttons, chips, panels, selected states, and error states. | `DESIGN-MISMATCH-004` | Design; Testing |
| `DESIGN-TEST-003` | Keyboard/focus/hover visual smoke for buttons, chips, and result cards. | `DESIGN-MISMATCH-003` | UX; Testing |
| `DESIGN-TEST-004` | Screenshot or manual visual baseline before visual-regression-sensitive work. | `DESIGN-MISMATCH-006` | Design; Testing; Operations |
