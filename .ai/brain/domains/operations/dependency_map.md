# Operations Dependency Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-dependency-map` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Maps Operations dependencies and downstream impacts. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Dependencies

| Direction | Domain | Dependency | Impact | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| Upstream | Development | Package scripts, app config, scripts, and workflow-adjacent source files define what Operations can run or release. | Changes can alter CI commands, web export, app identity, or release checks. | `package.json`, `app.json`, `scripts/`, `.github/workflows/` | High | Current |
| Upstream | Testing | Testing defines validation strategy, coverage gaps, and release-blocking checks. | Test gaps can block release readiness or require operational risk notes. | `.ai/brain/domains/testing/`, `.ai/brain/governance/validation-profiles.md` | High | Current |
| Upstream | Architecture | Architecture defines shipped system boundaries and future backend/API/provider/auth/deployment constraints. | New backend, API, persistence, auth, provider, monitoring, or deployment architecture requires Operations updates. | `.ai/brain/domains/architecture/`, `docs/architecture/` | Medium | Current |
| Upstream | Product | Product defines MVP scope and release expectations. | Scope changes may add operational support, monitoring, or rollback requirements. | `README.md`, `.ai/brain/domains/product/` | High | Current |
| Downstream | Business | Business consumes release readiness, operational risk, launch constraints, and market readiness gates. | Missing hosting, monitoring, alerts, or native release path can block public launch readiness. | `.ai/brain/domains/business/`, `.ai/brain/domains/operations/operational_risk_report.md` | Medium | Current |
| Downstream | UX | UX launch/readiness claims can depend on deployed environment behavior and operational smoke evidence. | Missing deployment or monitoring evidence limits production UX readiness claims. | `.ai/brain/domains/ux/`, `.ai/brain/domains/operations/environment_map.md` | Medium | Current |
| Downstream | Design | Design release asset and visual readiness claims depend on build/export and native release evidence. | Missing native/web visual release validation remains a Design and Operations gap. | `app.json`, `.ai/brain/domains/design/` | Medium | Current |

## Cross-Domain Operational Triggers

| Trigger | Required Operations action | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `package.json` scripts change | Refresh environment map, runbook, rules, and validation evidence. | `package.json` | High | Current |
| `.github/workflows/*.yml` changes | Refresh CI/CD and release sections; run workflow lint where applicable. | `.github/workflows/`, `scripts/lint-workflows.mjs` | High | Current |
| Deployment provider added | Add production environment, rollback, monitoring, secrets, and access-control entries. | Repository inspection | High | Current |
| Monitoring/alerting added | Update observability map, incident owner, runbook, and risk report. | Repository inspection | High | Current |
| Native release path added | Update native environment, build/release runbook, quality gates, and risks. | Repository inspection | High | Current |
| Epic phase certificate created | Update epic workspace status and certificate validation notes. | `docs/local-phase-certification.md` | High | Current |
