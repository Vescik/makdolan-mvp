# Development Dependency Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-dependency-map` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Maps Development dependencies and downstream impacts. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Direction | Domain | Dependency | Development provides | Impact | Validation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product controls allowed MVP scope, feature approvals, hidden-field visibility, and future API/data behavior. | Implementation feasibility and shipped source evidence. | Development must not add user-facing behavior or data/API scope outside Product approval. | Inspect Product domain, MVP scope, decisions, and feature inventory. | `docs/product/MVP_SCOPE.md`; `.ai/brain/domains/product/` | High | Current |
| Upstream | Architecture | Architecture controls stack decisions, current-vs-future boundaries, data flows, and service boundaries. | Source evidence for current implementation and gaps. | Backend/API/database/provider/auth work requires Architecture review. | Inspect Architecture source, boundary, data-flow, and risk maps. | `.ai/brain/domains/architecture/`; `docs/architecture/` | High | Current |
| Downstream | Design | Design depends on Development source for implemented UI primitives, component states, token candidates, and design-code mismatch evidence. | Actual UI implementation source and component/interface maps. | UI/source changes may require Design component/token/mismatch updates. | Inspect Design component, token, mismatch, and validation reports. | `src/ui/`; `src/screens/`; `.ai/brain/domains/design/` | High | Current |
| Downstream | Testing | Testing depends on Development interfaces, source modules, package scripts, and coverage gaps. | API/interface map, repo map, test locations, and validation gaps. | Interface changes require tests or explicit missing-test documentation. | Use validation profiles, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build:web`, and diff gate. | `package.json`; `vitest.config.ts`; `src/**/*.test.ts`; `.ai/brain/domains/testing/` | High | Current |
| Downstream | Operations | Operations depends on Development scripts, workflows, dependencies, release-impacting config, and local gate behavior. | Script/workflow dependency evidence and stop conditions. | Script/CI/release/dependency changes require Operations review. | Inspect Operations domain, scripts, workflows, and publication policy. | `scripts/`; `.github/workflows/`; `.ai/brain/domains/operations/` | High | Current |
| Downstream | UX | UX depends on route and screen implementation for shipped flow behavior. | Route/screen/API evidence and known test gaps. | Route or screen changes can alter user journeys and state handling. | Inspect UX flow and screen-state maps. | `app/`; `src/screens/`; `.ai/brain/domains/ux/` | High | Current |

## High-Impact Dependency Notes

- Backend/API/database/auth/provider/event/queue work is `TBD` and affects Product, Architecture, Testing, Operations, Security/Privacy, and Development.
- Recommendation module changes affect Product ranking behavior, Architecture data flows, Testing coverage, Business assumptions, UX result behavior, and Design display constraints.
- Script, package, or workflow changes affect Operations and Testing gates even when app behavior is unchanged.
