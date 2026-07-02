# Product Source Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-source-map` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Maps Product domain sources by authority, confidence, freshness, and allowed use. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

Machine-readable companion: `.ai/brain/domains/product/source_map.json`.

| Source | Class | Authority | Use | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `docs/product/PRODUCT_DECISIONS.md` | canonical | Primary source-of-truth for approved MVP product decisions. | Target users, positioning, fixed/default Rzeszow market, fulfillment, result UX including safe reason chips, hidden data, monetization exclusion, MVP exclusions. | High | Current |
| `docs/product/MVP_SCOPE.md` | canonical | Primary source-of-truth for MVP boundaries and release criteria. | In-scope behavior, fixed/default Rzeszow boundary, out-of-scope items, seed coverage, result card limits, rollback criteria. | High | Current |
| `src/screens/` | source code | Primary shipped-behavior evidence. | Budget input, preferences, results, details, validation, empty states, Rzeszow copy. | High | Current |
| `src/domain/recommendations/` | source code | Primary shipped recommendation evidence. | Controlled seed data, deterministic scoring, preference vocabulary, hidden metadata, reason chips. | High | Current |
| `app/` | source code | Primary route-surface evidence. | Home, preferences, results, details, profile preferences routes. | High | Current |
| `docs/product/PRD.md` | canonical | Secondary requirements source. | Product summary, goals, functional/non-functional requirements, metric signals, acceptance criteria. | High | Current |
| `docs/product/USER_STORIES.md` | canonical | Secondary acceptance source. | User stories and acceptance criteria for search, preferences, recommendations, details, feedback, fixed/default Rzeszow behavior, seed data. | High | Current |
| `docs/data/SCORING_MODEL.md` | canonical | Secondary ranking and hidden-field constraint source. | Deterministic scoring, product-safe explanations, no-results fallback, internal metadata restrictions. | High | Current |
| `docs/product/PRODUCT_CHECKPOINT_3.md` | advisory | Controlled-testing readiness source, not public-launch approval. | Current readiness, known gaps, Sprint 3 recommendations. | Medium | Current |
| `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | advisory | Candidate backlog only. | Future intake after user-test evidence. | Medium | Review soon |
| `project-context/PRODUCT_BRIEF.md` | advisory | Historical/supporting intent. | Use only after checking approved Product docs and source code. | Medium | Review soon |

## Conflicts

| ID | Conflict | Handling | Sources |
| --- | --- | --- | --- |
| `product-conflict-01` | Product brief includes broader location/provider/user-observation scope while approved MVP and shipped behavior are local controlled seed/mock data. | Use `PRODUCT_DECISIONS.md`, `MVP_SCOPE.md`, README, and current source code for current MVP scope. | `project-context/PRODUCT_BRIEF.md`, `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_DECISIONS.md`, `src/domain/recommendations/` |
| `product-conflict-02` | Roadmap and backlog contain future provider, feedback, persistence, analytics, and public-testing items that are not committed scope. | Keep as advisory until promoted by product decision and evidence. | `docs/roadmap/ROADMAP.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` |

## Missing Sources

| Missing source | Impact | Status | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Controlled user-test result summary | Recommendation usefulness, reason-chip comprehension, public-readiness, and Sprint 3 backlog promotion remain unsupported. | `TBD` | High | Current |
| Numeric product success thresholds for public MVP expansion | PRD metric signals cannot be used as pass/fail gates. | `TBD` | High | Current |
