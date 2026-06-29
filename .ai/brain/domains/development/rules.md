# Development Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-rules` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Defines Development rules and stop conditions. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Rule | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Use existing project patterns and keep edits scoped. | `AGENTS.md` | High | Current |
| Use `rg` for search when available. | `AGENTS.md` | High | Current |
| Use `apply_patch` for manual file edits. | `AGENTS.md` | High | Current |
| Do not commit generated build artifacts. | `AGENTS.md`, `.gitignore` | High | Current |
| Do not add dependencies without explicit plan and justification. | `AGENTS.md`, `.ai/brain/governance/security-preflight.md` | High | Current |
