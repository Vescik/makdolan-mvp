# Architecture Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-rules` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Defines Architecture source rules, implementation boundaries, and stop conditions. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Rule ID | Rule | Enforcement | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `ARCH-RULE-001` | Prefer ADRs for architecture decision rationale, but prefer `package.json`, `app.json`, `app/`, and `src/` for current shipped behavior. | required | `source_map.json`; `docs/architecture/ADR-*.md`; source/config inspection | High | Current |
| `ARCH-RULE-002` | Separate current local MVP architecture from future backend/API/database/provider/auth architecture. | required | `index.md`; `system_boundary_map.md`; `data_flow_map.md` | High | Current |
| `ARCH-RULE-003` | Do not infer services, APIs, databases, queues, auth providers, monitoring, or production hosting from planning docs alone. | required | `architecture_risk_report.md`; repo inspection | High | Current |
| `ARCH-RULE-004` | Do not move MVP ranking into AI/model/network dependency without approved ADR update and validation plan. | required | `docs/architecture/ADR-0003-recommendation-engine.md` | High | Current |
| `ARCH-RULE-005` | Treat route params and future API inputs as untrusted and keep validation/failure handling explicit. | required | `data_flow_map.md`; `src/screens/budgetValidation.ts` | High | Current |
| `ARCH-RULE-006` | Do not expose internal reliability/scoring fields in MVP UI without Product approval. | required | `docs/IMPLEMENTATION_BASELINE.md`; `src/screens/`; `src/domain/recommendations/types.ts` | High | Current |
| `ARCH-RULE-007` | Backend, database, provider, auth, user-observation, monitoring, or release-architecture work requires explicit scope, security preflight, rollback notes, and broader validation. | blocker | `AGENTS.md`; `project-context/SECURITY_PRIVACY.md`; `architecture_risk_report.md` | High | Current |
| `ARCH-RULE-008` | Production scraping is not an approved primary MVP data source. | blocker | `docs/data/SCRAPING_POLICY.md`; `docs/architecture/ADR-0002-data-sources.md` | High | Current |

## Stop Conditions

- Stop before implementing backend/API/database/auth/provider/queue/monitoring/deployment work from future architecture docs without a new implementation prompt and approval.
- Stop before treating `docs/architecture/ARCHITECTURE.md` service descriptions as shipped services.
- Stop before claiming mobile release readiness from Expo start scripts alone.
- Stop before adding or using provider API keys, precise-location storage, or user-submitted observation persistence without security/privacy review.
