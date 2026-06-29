# Testing Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-rules` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Defines Testing rules and stop conditions. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Rule | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| No task is done without validation evidence. | `AGENTS.md`, `.ai/brain/governance/validation-profiles.md` | High | Current |
| Use the smallest profile that fully covers the change, then escalate when triggers apply. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Do not skip app checks when app behavior changed. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| For docs-only skips, state why app behavior did not change. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Do not mark accessibility readiness unless the relevant `A11Y-TEST-*` requirements from the UX accessibility audit have recorded evidence or an explicit unavailable-tooling note. | `.ai/brain/domains/ux/accessibility_audit.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Accessibility-impacting UI changes require Testing coverage for labels, roles, states, keyboard/focus, screen-reader behavior, contrast, touch targets, and native smoke where applicable. | `.ai/brain/domains/ux/accessibility_audit.md`, `.ai/brain/governance/validation-profiles.md` | High | Current |
