# Business Dependencies

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-business-dependencies` |
| class | `canonical` |
| owner | Business owner |
| status | `needs-review` |
| authority | Maps Business dependencies and downstream impacts. |
| domain | Business |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product scope constrains business experiments. | `docs/product/MVP_SCOPE.md` | High | Current |
| Upstream | UX | User-test findings should inform demand and backlog. | `docs/testing/USER_TESTING_PLAN.md` | Medium | Review soon |
| Upstream | Operations | Public tests, release, analytics, and partnerships require operational readiness. | `docs/epic-branch-policy.md`, `.ai/brain/governance/security-preflight.md` | Medium | Current |
| Downstream | Architecture | Business scope changes can require backend/data/release architecture. | `docs/architecture/ARCHITECTURE.md` | Medium | Review soon |
