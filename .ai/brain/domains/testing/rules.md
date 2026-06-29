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
