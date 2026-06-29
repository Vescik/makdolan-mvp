# Design Dependencies

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-dependencies` |
| class | `canonical` |
| owner | Design system owner |
| status | `needs-review` |
| authority | Maps Design dependencies and downstream impacts. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product controls what appears on MVP cards. | `docs/product/MVP_SCOPE.md` | High | Current |
| Upstream | UX | UX flow and research should shape visual priorities. | `docs/testing/USER_TESTING_PLAN.md` | Medium | Review soon |
| Downstream | Development | UI primitive changes affect screen implementation. | `src/ui/`, `src/screens/` | High | Current |
| Downstream | Testing | Visual changes require responsive and accessibility smoke evidence. | `.ai/brain/governance/validation-profiles.md` | High | Current |
