# Operations Observability Map

Metadata:

| Field | Value |
| --- | --- |
| id | `operations-observability-map` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Maps logs, metrics, traces, dashboards, alerts, health checks, uptime checks, error tracking, performance monitoring, ownership, incident linkage, and observability gaps for MIP-E2-OPS-004. |
| domain | Operations |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/operations/observability_map.json`.

## Observability Table

| Item ID | Type | Status | Service or feature monitored | Signal captured | Threshold if known | Owner | Alert destination | Related incident process | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OPS-OBS-001 | logs | present | GitHub Actions mobile/web verification | Job logs for dependency install, typecheck, tests, lint, and web export. | Workflow step failure exits non-zero. | Repository owner, Operations owner | GitHub Actions UI; no separate alert destination found. | Failed CI blocks PR/main validation through workflow status. | `.github/workflows/verify-mobile-web.yml` | High | Current |
| OPS-OBS-002 | logs | present | Epic PR Codex gate | CI job logs, Codex review JSON artifact, gate job result, and concise PR comment. | CI result must be `success`; Codex verdict must be `PASS`; `merge_allowed` must be `true`; blocking count must be `0`. | Repository owner, Operations owner | GitHub Actions UI and PR comment; no separate alert destination found. | Epic PR gate failure blocks merge readiness for `epic/*` PRs. | `.github/workflows/epic-pr-review.yml` | High | Current |
| OPS-OBS-003 | logs | present | General Codex PR review | Workflow job logs and Codex review execution when `OPENAI_API_KEY` exists; notice when secret is absent. | No release or merge threshold defined by this workflow. | Repository owner | GitHub Actions UI; no separate alert destination found. | No sourced incident process; review findings are PR feedback. | `.github/workflows/codex-pr-review.yml` | High | Current |
| OPS-OBS-004 | logs | present | Codex nightly discovery | Scheduled/manual workflow job logs and read-only drift report output when `OPENAI_API_KEY` exists. | No production threshold defined. | Operations owner, Architecture owner | GitHub Actions UI; no separate alert destination found. | No sourced incident process; output is advisory discovery. | `.github/workflows/codex-nightly-discovery.yml` | High | Current |
| OPS-OBS-005 | logs | present | Final epic certification | Workflow logs, final certificate JSON artifact, final verdict, release allowed flag, and blocking finding count. | Final certificate must be `PASS`, `release_allowed` true, and blocking count `0`. | Operations owner, Release owner | GitHub Actions UI; no separate alert destination found. | Failed certification blocks GitHub Release eligibility. | `.github/workflows/final-epic-certification.yml` | High | Current |
| OPS-OBS-006 | logs | present | GitHub Release workflow | Workflow logs, release validation result, release creation result, and release asset upload result. | Final certificate must be `PASS`; target branch must be `main`; target SHA must match checked-out HEAD; tag must not already exist. | Release owner, Repository owner | GitHub Actions UI; no separate alert destination found. | Failed release workflow blocks GitHub Release creation. | `.github/workflows/create-github-release.yml` | High | Current |
| OPS-OBS-007 | logs | present | Local validation and web export | Terminal output from `npm run typecheck`, `npm test`, `npm run lint`, `npm run build:web`, `npm run brain:index`, `npm run brain:health`, and `bash scripts/diff-gate.sh`. | Command failure exits non-zero where configured. | Local developer, Quality lead | Local terminal only. | Local validation failure stops completion until fixed or documented. | `package.json`, `scripts/diff-gate.sh`, `scripts/verify-local.sh` | High | Current |
| OPS-OBS-008 | health_check | present | AI Brain generated artifacts | Metadata, template metadata, review finding registry, memory integrity, generated artifact freshness, local references, and generated text secret scan. | `npm run brain:health` must report `RESULT: PASS` for generated AI Brain changes. | AI Brain maintainers | Local terminal only; no remote alert destination found. | Health failure blocks AI Brain artifact completion until fixed or documented. | `package.json`, `.ai/brain/governance/health-checks.md` | High | Current |
| OPS-OBS-009 | logs | missing | Application runtime | Runtime application logs, log levels, retention, redaction, and aggregation. | TBD | TBD | TBD | Missing. | Repository inspection, `src/`, `app/`, `package.json` | High | Current |
| OPS-OBS-010 | metrics | missing | Application runtime and production web | Request, screen, recommendation, latency, error-rate, availability, or business reliability metrics. | TBD | TBD | TBD | Missing. | Repository inspection, `package.json`, `.github/workflows/`, `app/`, `src/` | High | Current |
| OPS-OBS-011 | traces | missing | Application runtime | Distributed traces or span telemetry for frontend/backend flows. | TBD | TBD | TBD | Missing. | Repository inspection, `package.json`, `app/`, `src/` | High | Current |
| OPS-OBS-012 | dashboards | missing | Production operations and release readiness | Dashboards for CI, production uptime, errors, performance, usage, or release health. | TBD | TBD | TBD | Missing. | Repository inspection, `.github/workflows/`, docs inspection | High | Current |
| OPS-OBS-013 | alerts | missing | Production operations | Alert rules, thresholds, destinations, escalation path, and owner. | TBD | TBD | TBD | Missing. | Repository inspection, `.ai/brain/domains/operations/open_questions.md` | High | Current |
| OPS-OBS-014 | health_check | missing | Production web/app runtime | Application health endpoint, provider health check, readiness check, or liveness check. | TBD | TBD | TBD | Missing. | Repository inspection, `app/`, `src/`, `.github/workflows/` | High | Current |
| OPS-OBS-015 | uptime_check | missing | Production web hosting | External uptime probe, synthetic check, or hosted smoke check. | TBD | TBD | TBD | Missing. | Repository inspection, `.ai/brain/domains/operations/deployment_runbook.md` | High | Current |
| OPS-OBS-016 | error_tracking | missing | Application runtime | Error capture, crash reporting, source-map upload, issue grouping, and release association. | TBD | TBD | TBD | Missing. | Repository inspection, `package.json`, `app/`, `src/` | High | Current |
| OPS-OBS-017 | performance_monitoring | missing | Web, iOS, and Android runtime | Real-user monitoring, web vitals, native performance telemetry, or performance budget alerts. | TBD | TBD | TBD | Missing. | Repository inspection, `package.json`, `app.json`, `app/`, `src/` | High | Current |

## Critical Monitoring Gap Report

| Gap ID | Affected service or feature | Severity | Evidence | Impact | Required follow-up | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OPS-OBS-GAP-001 | Production web/app runtime | High | No production hosting, health endpoint, metrics, uptime check, alerting, error tracking, or performance monitoring config found. | Production readiness and runtime incident detection cannot be claimed. | Choose deployment provider and observability stack before production release readiness. | High | Current |
| OPS-OBS-GAP-002 | Application runtime diagnostics | High | No runtime logging policy, log aggregation, redaction policy, or retention policy found. | Future production issues may lack diagnosable evidence. | Define logging rules, sinks, retention, redaction, ownership, and validation method. | High | Current |
| OPS-OBS-GAP-003 | Native production release path | High | Disabled iOS placeholder and no native release config; no native crash/performance monitoring found. | iOS/Android release readiness cannot include operational telemetry. | Define Expo/EAS or native release path with crash/error/performance monitoring. | High | Current |
| OPS-OBS-GAP-004 | Workflow failure response | Medium | GitHub workflows expose logs/status but no alert owner or escalation destination is documented. | Failed CI, certification, release, or scheduled discovery may depend on manual observation. | Assign owners and decide whether workflow failure notifications or escalation are required. | High | Current |

## Alert Ownership Report

| Alert area | Current status | Owner | Alert destination | Evidence | Confidence | Freshness | Required follow-up |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Production runtime alerts | Missing | TBD | TBD | No monitoring or alert config found. | High | Current | Define alert owner, destination, thresholds, severity policy, and escalation path. |
| Health/uptime alerts | Missing | TBD | TBD | No health endpoint or uptime check found. | High | Current | Define health endpoint, uptime probe, alert threshold, and responder. |
| Error tracking alerts | Missing | TBD | TBD | No error tracking provider or dependency found. | High | Current | Select provider or document why not required for MVP production. |
| Performance alerts | Missing | TBD | TBD | No performance monitoring provider or budget found. | High | Current | Define web/native performance thresholds if public launch requires them. |
| GitHub Actions workflow failures | Partially visible, no alert owner | Repository owner TBD | GitHub Actions UI only | Workflow logs/status exist, but no separate alert route or owner is sourced. | High | Current | Decide whether repository notifications are sufficient or add explicit owner/escalation. |

## Dashboard Gap Report

| Dashboard area | Status | Evidence | Impact | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Production uptime dashboard | Missing/TBD | No uptime provider or production URL found. | Production availability cannot be observed centrally. | High | Current |
| Error dashboard | Missing/TBD | No error tracking provider found. | Runtime defects may not be grouped or triaged. | High | Current |
| Performance dashboard | Missing/TBD | No RUM, web vitals, native performance, or provider config found. | Performance regressions cannot be monitored after release. | High | Current |
| Release health dashboard | Missing/TBD | GitHub Release workflow exists, but no dashboard beyond workflow logs/release page is documented. | Release readiness relies on workflow status and manual document review. | High | Current |
| Business/reliability dashboard | Missing/TBD | No analytics or business telemetry provider found. | Business reliability goals cannot be tied to production observability yet. | High | Current |

## Health Check Gap Report

| Health check area | Status | Evidence | Impact | Required follow-up | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- |
| Local validation health | Present | `bash scripts/diff-gate.sh`, `npm run brain:health`. | Validates source/diff/AI Brain health locally. | Keep current with package scripts and AI Brain policies. | High | Current |
| CI health | Present for build/test checks | `.github/workflows/verify-mobile-web.yml`. | Verifies build/test/lint/export in GitHub Actions. | Does not replace runtime health checks. | High | Current |
| AI Brain artifact health | Present | `.ai/brain/governance/health-checks.md`, `npm run brain:health`. | Catches metadata, stale generated artifact, local reference, and generated text secret issues. | Run after generated AI Brain artifact changes. | High | Current |
| Application runtime health endpoint | Missing/TBD | No route, endpoint, provider check, or hosted app config found. | Production health cannot be checked by machines. | Define health endpoint/check after deployment architecture exists. | High | Current |
| Hosted smoke or uptime check | Missing/TBD | No production URL, preview URL, staging URL, or uptime provider found. | Hosted release verification cannot be automated. | Add hosted smoke tests after preview/staging/production environment exists. | High | Current |

## Incident Linkage Report

| Signal | Incident linkage | Evidence | Gap | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Local validation failure | Developer fixes or documents failure before completion. | `AGENTS.md`, `scripts/diff-gate.sh`. | No separate incident process required for local docs/app validation. | High | Current |
| GitHub Actions CI failure | Workflow status blocks PR/main validation; no separate incident owner is sourced. | `.github/workflows/verify-mobile-web.yml`. | Owner/escalation for repeated CI failures is TBD. | High | Current |
| Epic PR Codex gate failure | Gate blocks merge readiness for epic PRs. | `.github/workflows/epic-pr-review.yml`. | Human responder/owner for gate failures is TBD. | High | Current |
| Final certification failure | Blocks release eligibility. | `.github/workflows/final-epic-certification.yml`, `docs/epic-branch-policy.md`. | Release incident escalation owner is TBD. | High | Current |
| GitHub Release workflow failure | Blocks release creation. | `.github/workflows/create-github-release.yml`. | Release failure response owner is TBD. | High | Current |
| Production runtime alert | Missing. | No monitoring/alerting configuration found. | No production incident detection or escalation can be claimed. | High | Current |

## Observability Gap Rules

- Do not claim production monitoring readiness until a monitoring source exists.
- Do not claim alerting readiness until alert owner, destination, thresholds, and escalation path exist.
- Do not claim production health-check readiness until health endpoint and hosting/provider checks exist.
- Do not treat CI logs, local terminal output, or AI Brain health checks as runtime production observability.
- Mark dashboards, metrics, traces, uptime checks, error tracking, and performance monitoring as `TBD` unless an explicit provider, config, code path, or documented dashboard exists.
