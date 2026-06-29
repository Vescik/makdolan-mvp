# Design Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design` |
| class | `canonical` |
| owner | Design system owner |
| status | `needs-review` |
| authority | Routes design source knowledge, component guidance, accessibility gaps, and design open decisions. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns visual design principles, component usage guidance, accessibility design expectations, design-system gaps, and screenshot baseline questions.

Does not own product scope, route behavior, business metrics, release policy, or app architecture.

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Current design implementation uses shared primitives in `src/ui/`. | `src/ui/AppShell.tsx`, `src/ui/Button.tsx`, `src/ui/ScreenText.tsx` | High | Current |
| Screens use React Native styles directly and share a subdued green/white visual language. | `src/screens/`, `src/ui/` | High | Current |
| No dedicated design-system source, tokens document, or screenshot baseline was found. | Repo inspection, `CONTRADICTIONS_AND_GAPS.md` | High | Current |
| Design domain needs owner review before broad UI polish. | `EPIC2_KNOWLEDGE_DISCOVERY_REPORT.md`, repo inspection | Medium | Current |

## Validation And Freshness

Design docs use AI Brain Governance validation. Design implementation changes use UI/Screens validation and should include responsive web smoke evidence.

## Stop Conditions

Stop before inventing design tokens, brand rules, or visual system policy without a design decision.
