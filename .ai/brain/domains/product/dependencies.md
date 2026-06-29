# Product Dependencies

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-dependencies` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Maps Product domain dependencies and downstream impacts. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Upstream | Business | Business metrics and monetization hypotheses must not override MVP scope. | `docs/product/MONETIZATION_PLAN.md` | High | Current |
| Downstream | UX | UX flows must preserve budget-first decision helper behavior. | `docs/product/MVP_SCOPE.md`, `src/screens/` | High | Current |
| Downstream | Development | Implementation must use deterministic controlled data baseline unless approved. | `docs/data/SCORING_MODEL.md`, `src/domain/recommendations/` | High | Current |
| Downstream | Testing | Product acceptance needs tests and smoke checks for budget-first flow. | `docs/product/USER_STORIES.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
