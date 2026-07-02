# Design Glossary

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-glossary` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Defines Design-domain terms for agents. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Shared UI primitive | Reusable UI component under `src/ui/`; currently `AppShell`, `Button`, `Title`, `Subtitle`, `BodyText`, and `Label`. | `src/ui/` | High | Current |
| Screen-level visual pattern | StyleSheet-backed UI pattern colocated with a screen rather than exposed as a shared component. | `src/screens/` | High | Current |
| Implemented token candidate | A hardcoded value found in code that may later become a formal token, but is not currently approved as a design token. | `src/ui/`, `src/screens/` | High | Current |
| Formal design token | Approved, named source-of-truth value for color, typography, spacing, radius, shadow, border, motion, breakpoint, z-index, opacity, or iconography. | Formal token source not found. | TBD | TBD |
| Component state | Visual state for a component or pattern, such as default, pressed, selected, invalid, hover, focus, disabled, loading, error, success, or empty. | `src/ui/Button.tsx`, `src/screens/`, `.ai/brain/domains/ux/screen_state_map.md` | High | Current |
| Visual accessibility gap | Missing evidence or specification for contrast, focus visibility, touch target, typography, spacing, semantic grouping, or native visual accessibility. | `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| Screenshot baseline | Approved captured UI reference used for visual comparison across viewport/platform changes. | Screenshot baseline not found. | TBD | TBD |
| Design-code mismatch | Neutral record where formal design evidence is missing, code lacks expected visual states, or Design and implementation cannot be compared safely. | `.ai/brain/domains/design/design_code_mismatch_report.md` | High | Current |
| Brand rule | Approved visual identity rule for Makdolan colors, tone, logo, imagery, iconography, or UI expression. | Formal brand source not found; implementation evidence exists in code. | TBD | TBD |
| Responsive visual rule | Source-backed visual rule for layout behavior across viewport/platform sizes. | `src/ui/AppShell.tsx`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Current |
