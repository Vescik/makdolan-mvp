# UX Open Questions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux-open-questions` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Tracks unresolved UX questions, missing screen states, accessibility gaps, and research dependencies. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| ID | Question or missing requirement | Why it matters | Owner role | Source | Status | Review timing |
| --- | --- | --- | --- | --- | --- | --- |
| `UXQ-001` | What were the first controlled user-test findings? | Flow comprehension, preference-label clarity, reason-chip trust, details usefulness, and backlog promotion cannot be claimed. | UX researcher, Product owner | `docs/testing/USER_TESTING_PLAN.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | `TBD` | After first controlled test summary exists. |
| `UXQ-002` | Do users understand reason chips as helpful labels rather than scoring explanations? | Reason-chip usefulness is ready to validate but not proven. | UX researcher | `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/domain/recommendations/reasonChips.ts` | `TBD` | During controlled user testing. |
| `UXQ-003` | Does the details screen add enough decision value beyond the result card? | Product Checkpoint 3 says details are useful enough for MVP testing, but user expectation is unvalidated. | UX researcher | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | `TBD` | During controlled user testing. |
| `UXQ-004` | Should a dedicated onboarding flow exist, or is first-screen copy plus facilitator briefing enough? | No onboarding artifact exists; adding onboarding could expand scope. | Product owner, UX researcher | `src/screens/HomeBudgetScreen.tsx`, `docs/testing/USER_TESTING_PLAN.md` | `TBD` | After controlled user testing. |
| `UXQ-005` | Should manual location be removed, disabled, copy-only, or implemented with explicit Rzeszow constraints? | Product sources allow manual/default location, but shipped UX is fixed to Rzeszow data. | Product owner, UX researcher | `.ai/brain/domains/product/decisions.md`, `.ai/brain/domains/contradiction_report.md` | `TBD` | Before location UX changes. |
| `UXQ-006` | Are iOS and Android UX smoke outcomes sufficient for mobile testing? | Native smoke evidence is not recorded. | Testing lead, UX researcher | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | `TBD` | Before mobile or broader testing. |
| `UXQ-007` | Are screen-reader, keyboard/focus, and native accessibility behaviors acceptable? | Implementation includes labels/roles/states, but assistive-tech validation is not recorded. | UX researcher, Testing lead | `src/screens/`, `src/ui/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `TBD` | Before broader testing or accessibility-sensitive release claims. |
| `UXQ-008` | Should local preference persistence become UX scope? | Persistence is a candidate only and should be driven by repeated-search evidence. | Product owner, UX researcher | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`, `src/screens/ProfilePreferencesScreen.tsx` | `TBD` | After controlled user testing. |
| `UXQ-009` | Does empty-state recovery work for users without facilitator help? | Current empty state has actions, but comprehension is unvalidated. | UX researcher, Testing lead | `src/screens/RecommendationResultsScreen.tsx`, `docs/testing/USER_TESTING_PLAN.md` | `TBD` | During controlled user testing. |
| `UX-A11Y-Q001` | Can keyboard-only users complete budget -> preferences -> results -> details on web? | Core web flow readiness is unproven without keyboard traversal evidence. | UX researcher, Testing lead | `.ai/brain/domains/ux/accessibility_audit.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `TBD` | Before broader testing. |
| `UX-A11Y-Q002` | How do screen readers announce budget errors, preference chips, result cards, details panels, and not-found states? | Implementation props exist, but assistive-technology behavior is unvalidated. | UX researcher, Testing lead | `.ai/brain/domains/ux/accessibility_audit.md`, `src/screens/`, `src/ui/` | `TBD` | Before accessibility readiness claims. |
| `UX-A11Y-Q003` | Do hardcoded colors meet contrast expectations in normal, selected, secondary, error, chip, and panel states? | Design/code contrast is not validated. | Design system owner, UX researcher | `.ai/brain/domains/ux/accessibility_audit.md`, `src/screens/`, `src/ui/` | `TBD` | During Design domain/token audit. |
| `UX-A11Y-Q004` | Are chip, card, and button touch targets acceptable on web mobile, iOS, and Android? | Mobile readiness cannot be claimed from web/source inspection alone. | UX researcher, Testing lead | `.ai/brain/domains/ux/accessibility_audit.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `TBD` | During responsive and native smoke. |
| `UX-A11Y-Q005` | Does route navigation preserve or restore focus in a usable way? | Navigation may be disorienting without focus evidence. | Development owner, UX researcher | `.ai/brain/domains/ux/accessibility_audit.md`, `app/_layout.tsx`, `src/ui/AppShell.tsx` | `TBD` | Before route or app-shell changes. |

## Open Question Rule

Future agents must treat every `TBD` here as unresolved. Do not answer UX research questions by inference from Product checkpoints, implementation existence, or generated summaries.
