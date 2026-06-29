# Architecture Dependencies

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-dependencies` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Maps Architecture dependencies and downstream impacts. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Upstream | Product | Architecture must preserve MVP boundaries and data scope. | `docs/product/MVP_SCOPE.md` | High | Current |
| Downstream | Development | Module structure and implementation must follow stack and ADR constraints. | `docs/architecture/ADR-0001-cross-platform-stack.md`, `src/` | High | Current |
| Downstream | Testing | Architecture changes select validation profile and build/test scope. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Downstream | Operations | Release, CI, security, and automation depend on architecture boundaries. | `.github/workflows/`, `.ai/brain/governance/security-preflight.md` | High | Current |
