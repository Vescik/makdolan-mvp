# Operations Open Questions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-open-questions` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Tracks unresolved Operations questions that agents must not infer. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

| ID | Question | Owner | Source | Status | Review timing | Impact |
| --- | --- | --- | --- | --- | --- | --- |
| OPS-Q001 | What production hosting/deployment provider is approved for web? | Operations owner, Architecture review board | Repository inspection | TBD | Before production deployment. | Blocks production deploy runbook, rollback, env var handling, health checks, and monitoring claims. |
| OPS-Q002 | What is the approved native iOS/Android production build and release path? | Operations owner, Quality lead | `.github/workflows/verify-mobile-web.yml`, AGENTS.md | TBD | Before mobile release/public testing. | Blocks mobile store release readiness and native production validation. |
| OPS-Q003 | Who owns production alerts and incident response? | Operations owner | Repository inspection | TBD | Before enabling production monitoring. | Blocks alert routing and incident response readiness. |
| OPS-Q004 | What monitoring, logging, health-check, and alerting provider should be used? | Operations owner, Architecture review board | Repository inspection | TBD | Before production deployment. | Blocks production observability readiness. |
| OPS-Q005 | What backup/restore policy is required once persistent backend data exists? | Operations owner, Architecture review board | Architecture domain current local-only model | TBD | Before adding backend persistence. | Blocks recovery planning for future persistent data. |
| OPS-Q006 | Which GitHub branch protection rules are actually enabled in the remote repository? | Repository owner | Local policy docs and workflow files only | TBD | Before relying on remote protection as evidence. | Local files define intended gates but do not prove remote settings. |
| OPS-Q007 | Should the scheduled Codex nightly discovery workflow remain enabled after automation approval rules are finalized? | Operations owner | `.github/workflows/codex-nightly-discovery.yml`, automation governance | TBD | Before automation hardening. | Scheduled workflow exists, but activation/ownership expectations need review. |
| OPS-Q008 | What production access-control and secrets-management configuration is approved? | Operations owner, Repository owner | Repository inspection, workflow secret references | TBD | Before production deployment or production credential use. | Blocks production access/secrets readiness claims. |
| OPS-Q009 | Should the missing Codex prompt convention document be restored or prompt references removed? | Operations owner, Engineering lead | `docs/epics/epic-2/RISK_REGISTER.md`, `.ai/brain/domains/CONTRADICTIONS_AND_GAPS.md`, `.ai/brain/domains/development/open_questions.md` | TBD | Before future prompt-governance work. | Keeps the prompt-governance gap explicit until the missing policy is restored, replaced, or retired. |
| OPS-Q010 | Should Makdolan add a hosted preview deployment for PRs or branches? | Operations owner, Quality lead | `environment_map.md`, repository inspection | TBD | Before using preview URLs for PR or release evidence. | Hosted preview deployment is missing; web export alone is not hosted preview evidence. |
| OPS-Q011 | Should Makdolan maintain a shared remote development deployment? | Operations owner, Engineering lead | `environment_map.md`, repository inspection | TBD | Before creating shared dev debugging or demo workflows. | Remote development environment is missing; local development remains the only sourced dev environment. |
| OPS-Q012 | What staging environment, if any, is required before production release? | Operations owner, Business owner, Quality lead | `environment_map.md`, repository inspection | TBD | Before production release planning. | Staging URL, deployment trigger, secrets, access, monitoring, and rollback are missing. |
| OPS-Q013 | What hosted smoke tests are required for preview, staging, and production deployments? | Quality lead, Operations owner | `deployment_runbook.md`, repository inspection | TBD | Before hosted preview, staging, or production deployment evidence is used. | No hosted smoke-test command, URL, or checklist is currently sourced. |
| OPS-Q014 | What migration safety process is required before persistent production data exists? | Engineering lead, Operations owner | `deployment_runbook.md`, repository inspection | TBD | Before any persistent backend/data migration work. | No database migration system, rollback process, backup policy, or staging rehearsal path exists. |
| OPS-Q015 | Who is authorized to execute production deploys, rollbacks, and incident escalation? | Operations owner, Repository owner | `deployment_runbook.md`, repository inspection | TBD | Before production deployment readiness claims. | Production deploy permissions, rollback approver, incident owner, and escalation path are undefined. |
| OPS-Q016 | What observability thresholds, SLOs, and dashboard views are required before production readiness? | Operations owner, Business owner, Quality lead | `observability_map.md`, repository inspection | TBD | Before production readiness or launch claims. | Metrics thresholds, dashboards, SLOs, and release-health views are undefined. |
| OPS-Q017 | What error-tracking and performance-monitoring tooling should be used for web, iOS, and Android? | Operations owner, Architecture review board | `observability_map.md`, repository inspection | TBD | Before public web or native release. | Error tracking, crash reporting, source-map upload, web vitals, and native performance monitoring are undefined. |
