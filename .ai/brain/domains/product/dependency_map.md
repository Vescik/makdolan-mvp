# Product Dependency Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-dependency-map` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Maps Product dependencies to other Knowledge Domains and downstream validation needs. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Product impact | Validation requirement | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Downstream | UX | UX implements budget-first flow, Rzeszow-only copy, preference labels, empty states, reason-chip comprehension, and details usefulness. | Product scope or acceptance changes can require UX copy/flow updates. | Inspect UX domain and run UI/screens validation when behavior changes. | `docs/product/USER_STORIES.md`, `src/screens/`, `docs/testing/USER_TESTING_PLAN.md` | High | Current |
| Downstream | Design | Design must preserve the simple MVP card surface and hidden-field restrictions. | Visual changes can accidentally imply non-MVP behavior or expose internal fields. | Inspect Design domain and keep design-system gaps as `TBD`. | `docs/product/MVP_SCOPE.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/screens/` | High | Current |
| Downstream | Architecture | Architecture must preserve local deterministic MVP behavior unless approved decisions expand provider/backend/API scope. | Provider, database, AI, scraping, or backend changes can expand product scope. | Inspect ADRs and Architecture domain before implementation. | `docs/architecture/ADR-0002-data-sources.md`, `docs/architecture/ADR-0003-recommendation-engine.md`, `docs/data/SCORING_MODEL.md` | High | Current |
| Downstream | Development | Development implements the product surface in `app/`, `src/screens/`, and `src/domain/recommendations/`. | Product acceptance criteria must map to implementation and tests. | Run affected code/test profile when product behavior changes. | `src/screens/`, `src/domain/recommendations/`, `src/**/*.test.ts` | High | Current |
| Downstream | Testing | Testing verifies budget-first flow, hidden fields, result cards, details, empty states, seed data, and controlled-test readiness. | Acceptance gaps become testing requirements. | Update unit/manual smoke evidence for changed product behavior. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `docs/product/USER_STORIES.md`, `src/**/*.test.ts` | High | Current |
| Downstream | Operations | Operations controls epic publication, release readiness, public testing, security, and certification gates. | Product readiness claims must not bypass certification or release gates. | Do not push/PR/release without required local certificate and operational gates. | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| Upstream | Business | Business metrics and monetization hypotheses inform product direction but do not override MVP exclusions. | Monetization or success-metric claims remain TBD until validated. | Require business evidence and Product decision before scope expansion. | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRD.md`, `docs/product/PRODUCT_DECISIONS.md` | Medium | Review soon |

## Cross-Domain Impact Rule

Any Product-domain change that affects visible behavior, product scope, readiness, monetization, data-source stance, or release/public-test claims must inspect the affected domains and use the strictest applicable validation profile.
