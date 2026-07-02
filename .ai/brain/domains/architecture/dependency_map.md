# Architecture Dependency Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-dependency-map` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Maps Architecture dependencies and downstream impacts. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Direction | Domain | Dependency | Architecture provides | Impact | Validation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product controls MVP scope, hidden field visibility, and approval for future provider/feedback/persistence work. | Architecture constraints and feasibility/risk routing. | Architecture must not introduce features outside approved Product scope. | Inspect `docs/product/MVP_SCOPE.md`, Product decisions, and Product domain files. | `docs/IMPLEMENTATION_BASELINE.md`; `.ai/brain/domains/product/` | High | Current |
| Downstream | Development | Development implements app routes, screens, recommendation modules, source architecture, and future service boundaries. | ADRs, system boundaries, data flows, and stop conditions. | Architecture changes can require source edits, tests, and broader validation. | Inspect `app/`, `src/`, package/config, and run affected validation. | `app/`; `src/`; `package.json`; `system_boundary_map.md` | High | Current |
| Downstream | Testing | Testing owns automated, smoke, provider, persistence, security, and release validation evidence. | Data-flow validation gaps and test requirements. | Missing validation limits readiness claims. | Use validation profiles, `scripts/diff-gate.sh`, and manual smoke as applicable. | `.ai/brain/domains/testing/`; `data_flow_map.md` | High | Current |
| Downstream | Operations | Operations owns CI, publication gates, secrets, release workflows, monitoring, and production deployment evidence. | Operational boundary/risk routing. | Provider keys, production release, monitoring, and CI/release architecture require Operations review. | Use security preflight and release-sensitive validation before risky operations. | `.github/workflows/`; `docs/epic-branch-policy.md`; `architecture_risk_report.md` | High | Current |
| Downstream | UX | UX owns user-facing flow and accessibility expectations affected by route/data-flow changes. | Route and data-flow boundaries. | Route changes can alter user journeys and accessibility behavior. | Inspect UX flow/screen-state/accessibility maps. | `.ai/brain/domains/ux/`; `app/`; `src/screens/` | High | Current |
| Downstream | Design | Design owns UI primitive and visual-system constraints used by app shell and screens. | App shell/screen boundary context. | Route shell or screen component architecture can affect design-system decisions. | Inspect Design component and mismatch maps. | `.ai/brain/domains/design/`; `src/ui/`; `app/_layout.tsx` | High | Current |
| Downstream | Business | Business depends on architecture constraints for monetization, provider cost, and future analytics feasibility. | Current/future boundary and risk notes. | Business hypotheses cannot assume provider/backend/analytics availability. | Inspect Business domain and Architecture risk report. | `.ai/brain/domains/business/`; `architecture_risk_report.md` | Medium | Review soon |

## High-Impact Dependency Notes

- Backend/API/database/auth/provider dependencies are `TBD` and require Architecture, Product, Operations, Testing, and Security review before implementation.
- Recommendation logic is currently local and deterministic; changing it to remote, AI, ML, or provider-backed ranking affects Product, Development, Testing, Operations, Business, and Architecture.
- CI/release workflow definitions exist locally, but remote branch protection and production hosting evidence remain Operations `TBD`.
