# Epic

## Epic Identity

| Field | Value |
| --- | --- |
| Epic ID | `ui-foundation` |
| Epic title | `MVP UI/UX foundation` |
| Owner | `Design system owner` |
| Target release version | `v0.2.0` |
| Target branch | `main` |
| Epic branch name | `epic/ui-foundation-mvp-design` |

## Business Goal

Establish a maintainable, accessible, cross-platform UI foundation for the Makdolan MVP so current and future screens start from aligned design principles instead of scattered screen-local styling.

## Scope

List the product, technical, documentation, governance, or operational work that is in scope.

| Item | Description | Owner | Status |
| --- | --- | --- | --- |
| `Design foundation` | Document the MVP-safe Appetite visual direction, component rules, accessibility expectations, and deferred future concepts. | `Design system owner` | `complete` |
| `Shared UI primitives` | Add role tokens plus reusable panels, chips, budget input, and recommendation cards. | `Codex` | `complete` |
| `MVP screen polish` | Restyle the existing budget, preference, results, details, and local preferences screens without changing product scope. | `Codex` | `complete` |
| `Local certification` | Validate, review, and certify phase 01 before any push or PR update. | `Codex` | `complete` |

## Non-Goals

List work that must not be included in this epic unless a later approved decision changes scope.

| Non-goal | Reason |
| --- | --- |
| Delivery fee calculation or provider ordering | Not approved for the current Rzeszow MVP. |
| Manual location, distance display, or provider-backed discovery | Canonical product docs defer these beyond the current MVP. |
| Sponsored placements, payments, auth, production scraping, or external integrations | Outside current MVP and requires separate product/security approval. |
| Custom font loading, dark mode, Storybook, or visual regression infrastructure | Useful later, but not required for the first UI foundation branch. |

## Success Measures

| Measure | Target | Evidence |
| --- | --- | --- |
| MVP-safe UI foundation exists | Design source, tokens, components, and deferred concepts are documented | `docs/design/MVP_UI_FOUNDATION.md` |
| Existing MVP flow remains intact | Budget to preferences to results to details works | `npm run build:web`, web smoke |
| Local quality gate passes | Typecheck, lint, tests, web build, diff hygiene, and diff gate pass | `docs/epics/ui-foundation/certificates/phase-01-certificate.json` |

## Source Links

| Source | Purpose |
| --- | --- |
| `AGENTS.md` | Repository rules and Codex workflow. |
| `.ai/brain/governance/validation-profiles.md` | Validation profile selection. |
| `docs/epic-branch-policy.md` | Epic branch, certificate, PR, and release policy. |
| `docs/design/MVP_UI_FOUNDATION.md` | Active UI foundation for this epic. |
| `docs/product/PRODUCT_DECISIONS.md` | Product-scope boundary for MVP-safe design adaptation. |

## Current Status

| Field | Value |
| --- | --- |
| Status | `phase-01-locally-certified-pr-open` |
| Current phase | `phase-01-mvp-design` |
| Last updated | `2026-07-06` |
| Last reviewed by | `codex review --uncommitted`; remote PR checks pending in `https://github.com/Vescik/makdolan-mvp/pull/22` |

## Notes

- Keep this file concise.
- Put phase details in `PHASES.md`.
- Put release content in `RELEASE_NOTES.md`.
- Put rollback content in `ROLLBACK.md`.
- Put active risks in `RISK_REGISTER.md`.
