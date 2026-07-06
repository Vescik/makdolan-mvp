# Operations Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Routes environments, deployment/release process, CI/CD, monitoring/logging evidence, incident response, rollback, secrets handling, access control, runbooks, health checks, maintenance, and operational dependencies. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Ownership

Operations owns:

| Area | Ownership rule | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Environments | Maps local developer, local validation/test, local web export, GitHub Actions CI, deterministic epic PR gates, final certification, GitHub Release, scheduled discovery, and missing remote development, hosted preview, staging, production web, and native production environments. | `README.md`, `package.json`, `app.json`, `.github/workflows/*.yml`, `docs/GITHUB_SETUP.md`, `.codex/automations/README.md` | High | Current |
| Deployment runbook | Maps source-backed local setup, validation, local web export, epic publication gates, final certification, GitHub Release, rollback procedures, missing deployment steps, migration safety gaps, smoke-test gaps, production access risks, and release-blocking gaps. | `deployment_runbook.md` | High | Current |
| CI/CD | Maps GitHub Actions CI, deterministic epic PR remote gate, remaining optional Codex workflows, and local validation helpers. | `.github/workflows/*.yml`, `scripts/verify-local.sh`, `scripts/diff-gate.sh` | High | Current |
| Release process | Owns release gate routing from local phase certificates through final epic certification and manual GitHub Release creation. | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`, `.github/workflows/final-epic-certification.yml`, `.github/workflows/create-github-release.yml` | High | Current |
| Monitoring and logging | Records observed monitoring/logging evidence and gaps. | Repository inspection, `.github/workflows/`, `package.json` | High | Current |
| Incident response and rollback | Records available rollback/recovery paths and flags missing production incident runbooks. | `docs/epics/epic-2/ROLLBACK.md`, `docs/epic-branch-policy.md`, `.ai/brain/governance/security-preflight.md` | High | Current |
| Secrets and access control | Records safe handling rules and workflow secret usage without exposing values. | `.ai/brain/governance/security-preflight.md`, `.github/workflows/*.yml` | High | Current |

Operations does not own feature implementation, product scope approval, UX behavior, design decisions, test coverage truth, architecture decisions, or business launch approval. It depends on those domains for source facts and readiness thresholds.

## Environment Map

Detailed map: `.ai/brain/domains/operations/environment_map.md` and `.ai/brain/domains/operations/environment_map.json`.

## Deployment Runbook

Deployment and rollback map: `.ai/brain/domains/operations/deployment_runbook.md`.

Use the runbook for local setup, build/test verification, local web export, epic publication gates, final certification, GitHub Release routing, rollback steps, missing hosted deployment steps, migration safety gaps, smoke-test gaps, production access risks, and release-blocking operational gaps. Do not infer preview, staging, production, migration, monitoring, incident, or native release readiness beyond the sourced evidence in that file.

| Environment | Status | Evidence | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Local developer environment | Active | `README.md` documents `npm install`, `npm run web`, optional `npm run ios`, `npm run android`; `package.json` defines those scripts; `app.json` defines Expo app identity. | High | Current | Local `.env` files are repository-ignored; no local runtime secret requirement is sourced. |
| Local validation/test environment | Active | `package.json` defines typecheck/test/lint/build and AI Brain scripts; `scripts/diff-gate.sh` and `scripts/verify-local.sh` define validation behavior. | High | Current | Full local gate is available through `bash scripts/diff-gate.sh`. |
| Local web export artifact | Active local artifact | `npm run build:web` runs `expo export --platform web`. | High | Current | This is local artifact evidence, not hosted preview or production deployment evidence. |
| GitHub Actions CI | Active | `.github/workflows/verify-mobile-web.yml` runs npm CI, typecheck, tests, lint, and web build on PRs and pushes to `main`. | High | Current | Branch protection state remains unproven locally. |
| Epic PR gate | Active for `epic/*` PRs | `.github/workflows/epic-pr-review.yml` runs CI and deterministic phase certificate validation for epic branches targeting `main`; the required check name remains `epic_pr_codex_gate` for branch-protection continuity. | High | Current | Does not require `OPENAI_API_KEY` or OpenAI Codex PR review. |
| General Codex PR review | Removed | Standalone paid OpenAI Codex PR review workflow was removed. | High | Current | Normal PR checks rely on CI, deterministic epic gates when applicable, branch protection, and human review. |
| Codex nightly discovery | Active workflow, gated by secret | `.github/workflows/codex-nightly-discovery.yml` defines scheduled/manual read-only discovery when `OPENAI_API_KEY` exists. | High | Current | Ownership and activation expectations remain `TBD`. |
| Final epic certification | Manual release gate | `.github/workflows/final-epic-certification.yml` validates final epic readiness. | High | Current | Requires `OPENAI_API_KEY`. |
| GitHub Release workflow | Manual after final certification | `.github/workflows/create-github-release.yml` creates tag/release only from `main` after final certificate validation. | High | Current | Uses GitHub-provided `GITHUB_TOKEN` with `contents: write`. |
| Remote development deployment | Missing/TBD | No remote dev deployment config, URL, or runbook found. | High | Current | Local development remains the only sourced development environment. |
| Hosted preview deployment | Missing/TBD | No Vercel, Netlify, Render, EAS Update, or equivalent preview config found. | High | Current | PR review must rely on local export and CI until preview exists. |
| Staging environment | Missing/TBD | No staging config, URL, secrets, access rules, or monitoring found. | High | Current | Release rehearsal cannot be claimed. |
| Production web hosting | Missing/TBD | No hosting provider config such as Vercel, Render, Netlify, EAS Update, or equivalent was found. | High | Current | Deployment provider and environment variables are TBD. |
| Native production build/release | Missing/TBD | `.github/workflows/verify-mobile-web.yml` contains disabled iOS build placeholder; no native `ios/` or `android/` project folders are documented in AGENTS.md. | High | Current | Native production path requires future Expo/EAS or native build decision. |

## Deployment And Release Runbook

Detailed runbook: `.ai/brain/domains/operations/deployment_runbook.md`.

| Step | Current source-backed state | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Local development start | Use npm scripts: `npm run web`, `npm run ios`, `npm run android`, or `npm run start`. | `README.md`, `package.json` | High | Current |
| Local validation | Use package scripts and full local gate when scope requires it. | `package.json`, `scripts/diff-gate.sh`, `.ai/brain/governance/validation-profiles.md` | High | Current |
| Web export | `npm run build:web` runs `expo export --platform web`. | `package.json` | High | Current |
| Epic publication | Do not push/update PR until local phase certificate exists, returns PASS, and `scripts/check-phase-certificate.sh` passes. | `docs/local-phase-certification.md`, `scripts/check-phase-certificate.sh` | High | Current |
| Remote PR checks | GitHub Actions runs mobile/web verification and epic PR Codex gate. | `.github/workflows/verify-mobile-web.yml`, `.github/workflows/epic-pr-review.yml` | High | Current |
| Final certification | Manual workflow validates epic docs, phase certificates, and release readiness. | `.github/workflows/final-epic-certification.yml` | High | Current |
| GitHub Release | Manual workflow creates tag/release only from `main` after final release certificate passes. | `.github/workflows/create-github-release.yml` | High | Current |
| Production deployment | Missing/TBD. No production hosting or deploy workflow found. | Repository inspection | High | Current |

## Observability Map

Detailed map: `.ai/brain/domains/operations/observability_map.md` and `.ai/brain/domains/operations/observability_map.json`.

| Capability | Status | Evidence | Confidence | Freshness | Operational impact |
| --- | --- | --- | --- | --- | --- |
| CI and workflow logs | Present | GitHub Actions workflows provide job output for verification, deterministic epic PR gates, final certification, release creation, and scheduled discovery. | High | Current | CI/release-gate failures are visible in workflow logs, but no separate alert destination is sourced. |
| Local validation and AI Brain health signals | Present | `package.json`, `scripts/diff-gate.sh`, `scripts/verify-local.sh`, and `npm run brain:health` define local checks and generated-artifact health. | High | Current | Supports local completion evidence; does not prove runtime production observability. |
| App runtime logging policy | Missing/TBD | No runtime logging policy, log aggregation config, log retention policy, or redaction policy found. | High | Current | Future incident diagnosis has no sourced operational path. |
| Metrics and traces | Missing/TBD | No metrics provider, tracing provider, telemetry code, or runtime signal config found. | High | Current | Runtime behavior and reliability cannot be measured after deployment. |
| Dashboards | Missing/TBD | No uptime, error, performance, release-health, or business/reliability dashboard source found. | High | Current | Operators have no sourced central view beyond workflow logs. |
| Alerting and ownership | Missing/TBD | No alert owner, alert destination, threshold config, or escalation policy found. | High | Current | Incidents may go undetected without future implementation. |
| Runtime health and uptime checks | Missing/TBD for production | No application health endpoint, provider health check, production URL, or uptime workflow found. | High | Current | Release readiness must keep this gap explicit. |
| Error tracking and performance monitoring | Missing/TBD | No error tracking, crash reporting, source-map upload, web vitals, native performance telemetry, or performance budget config found. | High | Current | Runtime defects and performance regressions cannot be monitored. |

## Operational Risks

Detailed risk report: `.ai/brain/domains/operations/operational_risk_report.md` and `.ai/brain/domains/operations/operational_risk_report.json`.

| Risk | Severity | Evidence | Confidence | Freshness | Mitigation |
| --- | --- | --- | --- | --- | --- |
| Production hosting/deployment path is missing. | High | No production hosting config found. | High | Current | Keep production deployment as TBD until provider, env, rollback, and validation are approved. |
| Production monitoring and alerting are missing. | High | No monitoring/alert config found. | High | Current | Add monitoring, health checks, owners, and alert routing before production launch. |
| Native production release path is missing. | High | Disabled iOS placeholder and no native release config. | High | Current | Decide Expo/EAS or native release process before mobile release. |
| Rollback is documented for epic/release gates but not for production hosting. | Medium | Epic rollback docs exist; no hosting/deploy rollback config. | High | Current | Add provider-specific rollback runbook when deployment provider exists. |
| Workflow secrets depend on repository secret configuration for remaining OpenAI-backed workflows. | Medium | Final certification and optional discovery still reference `OPENAI_API_KEY`; PR checks do not. | High | Current | Do not require `OPENAI_API_KEY` for normal PR checks; never persist secret values. |
| Alert owner and incident roles are TBD. | Medium | No incident/runbook owner source found. | High | Current | Assign accountable roles before production monitoring. |

## Dependencies

Detailed map: `.ai/brain/domains/operations/dependency_map.md`.

| Related domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Development | Provides package scripts, app config, source structure, and operational scripts. | `package.json`, `app.json`, `scripts/` | High | Current |
| Testing | Provides validation strategy, gate evidence, coverage gaps, and release readiness checks. | `.ai/brain/domains/testing/`, `.ai/brain/governance/validation-profiles.md` | High | Current |
| Architecture | Provides current system boundaries and future backend/API/deployment constraints. | `.ai/brain/domains/architecture/`, `docs/architecture/` | Medium | Current |
| Product | Defines MVP scope and release expectations that Operations must not expand. | `README.md`, `.ai/brain/domains/product/` | High | Current |
| Business | Defines future launch, monetization, and market readiness constraints when available. | `.ai/brain/domains/business/` | Medium | Current |

## Agent Usage Notes

- Before operational changes, read `source_map.json`, this index, and the specific map/runbook relevant to the task.
- Do not infer production deployment, monitoring, alerting, backup, hosting, or native release readiness without explicit implementation/config evidence.
- Do not read or persist `.env.local` or secret values. Refer only to environment variable names already present in safe config.
- Do not push, create/update PRs, create releases, deploy, or activate automation without the required policy gates and explicit approval.
- Suggested operational improvements in this domain are backlog/risk evidence, not authorization to change CI, release, infrastructure, or app behavior.
