# UX Dependencies

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux-dependencies` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Maps UX dependencies and downstream impacts. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product defines allowed user journeys and exclusions. | `docs/product/MVP_SCOPE.md` | High | Current |
| Upstream | Design | Design should define visual/accessibility conventions. | `src/ui/`, `CONTRADICTIONS_AND_GAPS.md` | Medium | Review soon |
| Downstream | Testing | UX changes require smoke and accessibility-oriented validation. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Downstream | Development | Screen implementation must preserve route flow and accessibility metadata. | `src/screens/` | High | Current |
