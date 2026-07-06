# Operations Risk Report

Metadata:

| Field | Value |
| --- | --- |
| id | `operations-operational-risk-report` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Lists operational risks, severity, source evidence, and mitigation routing. |
| domain | Operations |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable report: `.ai/brain/domains/operations/operational_risk_report.json`.

| ID | Risk | Severity | Status | Impact | Mitigation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OPS-RISK-001 | Production hosting/deployment path is missing. | High | Open | Production deployment, rollback, environment variables, and health checks cannot be considered ready. | Choose and document a deployment provider, environment model, rollback path, and validation gate before production deployment. | Repository inspection; `environment_map.md` | High | Current |
| OPS-RISK-002 | Production runtime observability is missing. | High | Open | Operational incidents, runtime defects, uptime issues, performance regressions, and dashboard/SLO status may go undetected; release readiness cannot claim production observability. | Add runtime logging, metrics, traces, dashboards, alerts, health checks, uptime checks, error tracking, performance monitoring, owners, thresholds, destinations, and incident response runbook before production launch. | Repository inspection; `observability_map.md` | High | Current |
| OPS-RISK-003 | Native production release path is missing. | High | Open | iOS and Android store release readiness cannot be claimed. | Define Expo/EAS or native release path, signing/secrets model, validation gates, and rollback/recovery steps before mobile release. | `.github/workflows/verify-mobile-web.yml`, AGENTS.md | High | Current |
| OPS-RISK-004 | Provider-specific production rollback is missing. | Medium | Open | Production recovery cannot be executed from current docs if a hosted deployment fails. | Add provider-specific rollback runbook when deployment provider is chosen. | Repository inspection; `deployment_runbook.md` | High | Current |
| OPS-RISK-005 | Remote branch protection settings are not proven by local files. | Medium | Open | Policy names required checks, but local repository evidence cannot prove GitHub settings are enabled. | Verify branch protection in GitHub before relying on remote settings as operational evidence. | `docs/epic-branch-policy.md` | High | Current |
| OPS-RISK-006 | Workflow secrets must be configured only for remaining OpenAI-backed gates. | Medium | Open | Final certification and optional discovery cannot run when `OPENAI_API_KEY` is absent; normal PR checks no longer depend on OpenAI. | Do not require `OPENAI_API_KEY` for PR checks. Maintain the secret only if remaining OpenAI-backed workflows stay enabled, without exposing values. | `.github/workflows/final-epic-certification.yml`, `.github/workflows/codex-nightly-discovery.yml` | High | Current |
| OPS-RISK-007 | Backups and restore policy are undefined for future persistent data. | Low | Open | Current local-only MVP data does not require production backup, but future backend/persistent data would have recovery gaps. | Define backup and restore policy before adding backend persistence or production data storage. | Architecture domain current local-only evidence; repository inspection | Medium | Current |
| OPS-RISK-008 | Production access-control and secrets-management configuration is missing. | Medium | Open | Production access and credential handling cannot be claimed ready. | Define production roles, secret storage, rotation expectations, and access review before production deployment or production credential use. | Repository inspection; workflow secret references | High | Current |

## Risk Rules

- High risks block production readiness claims until mitigated or explicitly accepted by the accountable owner.
- Medium risks require release notes, rollback notes, or operational follow-up before public launch.
- Low risks remain tracked as future readiness work and must be revisited when related architecture changes land.
