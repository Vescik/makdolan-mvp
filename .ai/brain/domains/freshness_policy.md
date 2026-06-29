# Knowledge Domain Freshness Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-domain-freshness-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines freshness labels and review cadence for Knowledge Domain files and claims. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Freshness Labels

| Label | Meaning |
| --- | --- |
| `Current` | Source was inspected for this domain build or is an active canonical/source file. |
| `Review soon` | Source is useful but future-oriented, advisory, or needs confirmation before implementation. |
| `Stale` | Source is older than its review window or contradicted by newer canonical/source evidence. |
| `TBD` | Freshness cannot be determined from available sources. |

## Review Cadence

| Artifact | Review cadence |
| --- | --- |
| Domain root contracts | Monthly or before Epic 3 implementation. |
| Domain README/source-map/rules/dependencies | Before each meaningful domain change. |
| Domain validation reports | Before local phase certification and after validation profile changes. |
| Open questions | Before phase planning and before promoting backlog work. |
| Generated index/search/context outputs | Regenerate after meaningful AI Brain/domain/docs/source changes. |

## Freshness Rules

- Domain files use `review_after` metadata to make staleness visible.
- If source code and docs conflict, mark the contradiction and inspect current implementation before changing behavior.
- Advisory/generated artifacts are fresh only for their stated task or review window.
