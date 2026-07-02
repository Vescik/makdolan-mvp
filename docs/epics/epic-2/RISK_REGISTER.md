# Epic 2 Risk Register

Track active Epic 2 risks here. Keep resolved risks for traceability.

## Risk Matrix

| Risk | Severity | Impact | Mitigation | Status |
| --- | --- | --- | --- | --- |
| Domain summaries could drift from canonical source docs or source code. | Medium | Future agents may plan from stale knowledge. | Keep source maps, confidence, freshness, and `review_after` metadata; source docs still win. | `open` |
| Design and Business domains have weaker source coverage than Product/Architecture/Development/Testing. | Medium | Agents may infer missing design or business facts. | Keep weak evidence explicit with `TBD` open questions; Design artifacts can be active while formal design-system authority remains missing. | `open` |
| Missing Codex prompt convention guidance remains a prompt-governance gap. | Low | Future prompt references may fail source checks. | Track as Operations/Development open question; do not invent contents. | `open` |
| Broad AI Brain domain docs require full validation and memory/index updates. | Medium | Incomplete validation could reduce trust in the domain layer. | Run AI Brain Governance checks, full local gate, index refresh, and memory update. | `open` |
| Production hosting, monitoring, alerting, health checks, incident ownership, and native release path remain undefined. | High | Future agents may overstate release readiness or assume deployment/incident capabilities that do not exist. | Keep Operations `environment_map`, `observability_map`, `operational_risk_report`, and `open_questions` explicit; block production readiness claims until sourced. | `open` |
| Remote development, hosted preview, staging, and environment access rules are missing. | Medium | Future agents may route debugging, PR review, or release rehearsal to environments that do not exist. | Keep MIP-E2-OPS-002 environment map gaps explicit; require source-backed provider, URL/access method, secrets, monitoring, logging, and access rules before using these environments as evidence. | `open` |
| Deployment runbook lacks executable hosted deployment, migration safety, smoke-test, and production access steps because supporting configs are missing. | High | Future agents may treat local web export or GitHub Release as production deployment readiness. | Keep MIP-E2-OPS-003 deployment runbook gaps explicit; require provider config, rollback, migration safety, smoke tests, monitoring, access authorization, and incident escalation before production readiness claims. | `open` |
| Observability map lacks runtime monitoring implementation because supporting providers/configs are missing. | High | Future agents may treat CI logs or local validation output as production monitoring, alerting, dashboard, health-check, uptime, error-tracking, or performance evidence. | Keep MIP-E2-OPS-004 observability gaps explicit; require runtime logging, metrics, traces, dashboards, alerts, health checks, uptime checks, error tracking, performance monitoring, owners, thresholds, destinations, and incident linkage before production readiness claims. | `open` |
| Business domain lacks completed user-test results, numeric KPI thresholds, named stakeholders, monetization approval, cost model, go-to-market approval, compliance review, and support model. | High | Future agents may overstate demand validation, public readiness, revenue potential, partnership readiness, or operating readiness. | Keep MIP-E2-BIZ-001 Business gaps explicit in KPI, stakeholder, risk, Product alignment, open-question, and validation artifacts; require sourced owner review before Business-driven scope or launch claims. | `open` |

## Risk Status Values

| Status | Meaning |
| --- | --- |
| `open` | Risk is active and needs monitoring. |
| `mitigated` | Mitigation is in place, but the risk remains worth tracking. |
| `accepted` | Risk is understood and accepted by the owner. |
| `resolved` | Risk no longer applies. |
| `transferred` | Risk is tracked elsewhere with an owner. |

## Review Cadence

| Field | Value |
| --- | --- |
| Review cadence | `Every phase certification` |
| Last reviewed | `2026-07-02` |
| Next review | `Before push or PR update after phase-01 certificate` |
| Owner | `Makdolan maintainers` |

## Notes

- Add security, release, data, migration, and operational risks early.
- Update this register before local phase certification.
- Link mitigations to source files, docs, tests, or owner decisions when possible.
