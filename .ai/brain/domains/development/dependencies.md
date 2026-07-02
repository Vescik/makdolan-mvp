# Development Dependencies

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-dependencies` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Maps Development dependencies and downstream impacts. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product scope defines allowed feature work. | `docs/product/MVP_SCOPE.md` | High | Current |
| Upstream | Architecture | ADRs define stack and scoring constraints. | `docs/architecture/` | High | Current |
| Upstream | Testing | Validation profile determines required checks. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Downstream | Operations | Code/scripts can affect CI and release gates. | `.github/workflows/`, `scripts/` | High | Current |
