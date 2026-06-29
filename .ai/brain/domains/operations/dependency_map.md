# Operations Dependencies

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-dependencies` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Maps Operations dependencies and downstream impacts. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Upstream | Testing | Validation evidence is required before certification/publication. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Upstream | Development | Source/tooling changes affect CI and release gates. | `package.json`, `scripts/`, `.github/workflows/` | High | Current |
| Upstream | Architecture | Architecture choices affect deployment/release paths. | `docs/architecture/ARCHITECTURE.md` | Medium | Current |
| Downstream | Business | Release readiness and data operations affect business testing. | `docs/product/PRD.md`, `docs/epic-branch-policy.md` | Medium | Current |
