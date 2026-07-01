# Operations Domain

Canonical Operations domain entrypoint: `.ai/brain/domains/operations/index.md`.

Use these source-backed artifacts for MIP-E2-OPS-001 and MIP-E2-OPS-002:

- `domain.yaml`
- `index.md`
- `source_map.json`
- `environment_map.md`
- `environment_map.json`
- `deployment_runbook.md`
- `observability_map.md`
- `observability_map.json`
- `operational_risk_report.md`
- `operational_risk_report.json`
- `glossary.md`
- `decisions.md`
- `rules.md`
- `dependency_map.md`
- `open_questions.md`
- `validation_report.md`

Do not infer production hosting, monitoring, alerting, health checks, incident ownership, backups, access control, secrets management, branch protection state, or native release readiness beyond the sourced evidence in those files.

For environment-specific work, start with `environment_map.md` and `environment_map.json`. They map local, development, test, CI, preview, staging, production, release, and automation environments or explicitly mark them missing.

For deployment, rollback, migration, smoke-test, production access, and incident-escalation work, start with `deployment_runbook.md`. It marks unavailable hosted deployment, rollback, smoke-test, migration, monitoring, and production access steps as `TBD`.

For monitoring, logging, metrics, tracing, dashboards, alerts, health checks, uptime checks, error tracking, performance monitoring, alert ownership, and incident linkage work, start with `observability_map.md`. It separates local/CI/AI Brain signals from missing production runtime observability.
