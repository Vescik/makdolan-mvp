# Design Open Questions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-open-questions` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Tracks unresolved Design questions and required owner review. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Question ID | Question | Why it matters | Owner role | Source | Status | Review timing |
| --- | --- | --- | --- | --- | --- | --- |
| `DESIGN-Q001` | What should become the formal design-system source of truth for Makdolan? | Future agents need an approved source for tokens, component specs, and visual governance. | Design system owner | Repo inspection; `src/ui/`; `src/screens/` | `TBD` | Before broad UI polish or token refactor. |
| `DESIGN-Q002` | Should implemented code values be converted into named tokens, and what naming convention should be used? | Current values are hardcoded and duplicated across shared primitives and screens. | Design system owner; Engineering lead | `src/ui/`; `src/screens/`; `token_map.md` | `TBD` | Before design-system implementation. |
| `DESIGN-Q003` | Which screen-level patterns should become shared components? | Cards, panels, chips, and inputs are repeated but not formally shared. | Design system owner; Engineering lead | `src/screens/`; `component_map.md` | `TBD` | Before component-library expansion. |
| `DESIGN-Q004` | Do current colors pass contrast expectations across normal, selected, secondary, chip, panel, and error states? | UX accessibility audit blocks readiness claims without contrast evidence. | Design system owner; Testing lead | `.ai/brain/domains/ux/accessibility_audit.md`; `src/ui/`; `src/screens/` | `TBD` | Before accessibility readiness claims. |
| `DESIGN-Q005` | What visible focus and hover treatments should web interactions use? | Pressable and Link controls exist, but visible web focus/hover design evidence is not recorded. | Design system owner; UX researcher; Engineering lead | `src/ui/Button.tsx`; `src/screens/`; `.ai/brain/domains/ux/accessibility_audit.md` | `TBD` | Before web accessibility readiness claims. |
| `DESIGN-Q006` | Are chip, card, and button touch targets visually sufficient across web mobile, iOS, and Android? | Shared Button has minHeight 48, but chips/cards need responsive/native evidence. | Design system owner; Testing lead | `src/ui/Button.tsx`; `src/screens/PreferencesScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx` | `TBD` | During responsive/native smoke. |
| `DESIGN-Q007` | Should Makdolan add screenshot baselines or visual regression checks? | Visual QA currently depends on source inspection and manual smoke guidance. | Design system owner; Testing lead | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; repo inspection | `TBD` | Before visual regression-sensitive work. |
| `DESIGN-Q008` | Should Makdolan define iconography and motion policies now or defer them? | No icon system or custom motion was found; future additions need governance. | Design system owner; UX researcher | `src/ui/`; `src/screens/`; `component_map.md` | `TBD` | Before adding icons or custom animation. |
| `DESIGN-Q009` | Are route headers, Polish titles, and app background part of a formal layout system or only route-shell implementation? | Route-shell styling exists in `app/_layout.tsx`, but formal app-shell design governance is missing. | Design system owner; Engineering lead | `app/_layout.tsx`; `src/ui/AppShell.tsx` | `TBD` | Before app-shell redesign. |
| `DESIGN-Q010` | Who approves launcher icon, adaptive icon, monochrome icon, and favicon brand readiness, and where should rendering evidence live? | Release assets are configured in `app.json` and `assets/`, but formal brand approval and native/web rendering evidence are missing. | Design system owner; Operations owner; Testing lead | `app.json`; `assets/`; `design_code_mismatch_report.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `TBD` | Before release-readiness claims. |
