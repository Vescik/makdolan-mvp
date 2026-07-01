# Operations Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-validation-report` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Records Operations validation status, required checks, and MIP-E2-OPS-001/MIP-E2-OPS-002/MIP-E2-OPS-003/MIP-E2-OPS-004 acceptance evidence. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## MIP-E2-OPS-001 Build Status

| Acceptance area | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Environments mapped or marked missing | PASS | `environment_map.md`, `environment_map.json` include local, validation, CI, epic PR gate, final certification, GitHub Release, and TBD production/native environments. | High | Current |
| Deployment process documented or marked missing | PASS | `deployment_runbook.md` documents local start, validation, web export, epic publication, remote PR checks, final certification, GitHub Release, and missing production deployment. | High | Current |
| Rollback documented or flagged missing | PASS | `deployment_runbook.md`, `operational_risk_report.md`, and `open_questions.md` flag provider-specific production rollback as TBD. | High | Current |
| Monitoring documented or flagged missing | PASS | `observability_map.md`, `observability_map.json`, and risk report mark runtime monitoring/alerting/health checks as missing/TBD. | High | Current |
| Critical operational risks listed | PASS | `operational_risk_report.md`, `operational_risk_report.json` list hosting, monitoring, native release, rollback, secret, access-control, and incident owner risks. | High | Current |
| Source-aware claims | PASS | `source_map.json`, `source-map.md`, and domain files include source, confidence, and freshness. | High | Current |

## MIP-E2-OPS-002 Environment Map Status

| Acceptance area | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Every environment has source | PASS | `environment_map.md` and `environment_map.json` list source evidence for local, development, test, CI, preview, staging, production, release, mobile release, and automation environments or missing-environment entries. | High | Current |
| Purpose is listed or marked unknown | PASS | Active environments have sourced purposes; missing remote development, hosted preview, staging, production web, and native production release environments are marked `TBD`. | High | Current |
| Secrets handling reviewed | PASS | Secrets source fields and the secrets risk report cover repository-ignored local `.env` file patterns, `OPENAI_API_KEY`, `GITHUB_TOKEN`, and missing production deployment secrets. | High | Current |
| Access rules listed or marked missing | PASS | Access rules are listed for local, CI, Codex, final certification, and release workflows; missing access rules are reported for remote development, preview, staging, production web, and native production release. | High | Current |
| Undocumented environments reported | PASS | `undocumented_environment_report` lists remote development, hosted preview, staging, production web, and native production release gaps. | High | Current |
| Environment drift reported | PASS | `environment_drift_report` records branch-protection guidance drift risk, web export without hosted deployment, and local `.env` inference risk. | High | Current |
| Monitoring gaps reported | PASS | `monitoring_gap_report` separates local/CI command visibility from missing hosted and production runtime monitoring. | High | Current |

## MIP-E2-OPS-003 Deployment Runbook Status

| Acceptance area | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Deployment steps evidence-backed or marked TBD | PASS | `deployment_runbook.md` lists local setup, build, validation, local run, epic publication, final certification, GitHub Release, and remote CI steps with sources; hosted preview, staging, production web, and native production deployment steps remain `TBD`. | High | Current |
| Rollback documented or flagged missing | PASS | `deployment_runbook.md` documents local docs rollback, validation failure rollback, certificate/PR/release-gate rollback, and flags hosted production/native/database rollback as `TBD`. | High | Current |
| Verification steps included | PASS | `deployment_runbook.md` includes typecheck, tests, lint, web export, AI Brain index/health, full diff gate, remote PR gate, hosted smoke gaps, native smoke gaps, and monitoring health gaps. | High | Current |
| Missing steps reported | PASS | `deployment_runbook.md` includes missing step report for hosted preview, staging, production web, native production, hosted smoke tests, monitoring checks, and production access rules. | High | Current |
| Migration safety reported | PASS | `deployment_runbook.md` includes migration safety report for missing database migrations, data backfills/repairs, local seed/mock data applicability, and production credential migrations. | High | Current |
| Smoke test gaps reported | PASS | `deployment_runbook.md` includes local web, hosted preview, production web, iOS, Android, and accessibility smoke-test gaps. | High | Current |
| Production access risks reported | PASS | `deployment_runbook.md` includes branch protection, production deployment permission, production secrets, incident escalation, and GitHub Release permission risks. | High | Current |
| Release-blocking gaps listed | PASS | `deployment_runbook.md` lists release-blocking gaps for hosting, preview/staging, rollback, migration safety, smoke tests, observability/incident ownership, and native release path. | High | Current |

## MIP-E2-OPS-004 Observability Map Status

| Acceptance area | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Observability items are sourced | PASS | `observability_map.md` and `observability_map.json` list 17 observability items with item ID, type, status, monitored service/feature, signal, threshold, owner, alert destination, incident process, source, confidence, and freshness. | High | Current |
| Critical gaps are flagged | PASS | Critical monitoring gap report covers production runtime observability, runtime diagnostics, native release telemetry, and workflow failure response gaps. | High | Current |
| Ownership listed or marked missing | PASS | Present local/CI/AI Brain signals list owners; missing runtime logging, metrics, traces, dashboards, alerts, health checks, uptime, error tracking, and performance monitoring are marked `TBD`. | High | Current |
| Incident links represented or marked missing | PASS | Incident linkage report maps local validation failure, CI failure, epic gate failure, final certification failure, release workflow failure, and missing production runtime alerts. | High | Current |
| Required reports included | PASS | `observability_map.md` includes observability table, critical monitoring gap report, alert ownership report, dashboard gap report, health check gap report, and incident linkage report. | High | Current |

## Required Validation For Operations Changes

| Change type | Required validation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Operations docs/artifacts only | `git diff --check`, `npm run brain:index`, `npm run brain:health`; broad domain builds should run `bash scripts/diff-gate.sh`. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Workflow changes | Add workflow lint where applicable and run affected full gate. | `scripts/lint-workflows.mjs`, `.github/workflows/` | High | Current |
| Release/deployment changes | Full local gate plus explicit approval and release-sensitive review. | `.ai/brain/governance/validation-profiles.md`, `.ai/brain/governance/security-preflight.md` | High | Current |
| Secret/automation changes | Security preflight, automation activation validation when enabling automation, and generated text secret scan. | `.ai/brain/governance/security-preflight.md`, `.ai/brain/governance/automation-activation-validation.md` | High | Current |

## Validation Evidence

| Command or check | Result | Key output | Scope reason |
| --- | --- | --- | --- |
| MIP-E2-OPS-001 structural check | PASS | Verified 9 required files, 6 compatibility files, 7 OPS artifacts, 19 sources, 8 environments, 6 observability capabilities, 8 risks, and 9 YAML-mirrored open questions. | Focused structural validation for Operations domain acceptance. |
| MIP-E2-OPS-001 schema-required field check | PASS after fix | Local review found entity/relationship/decision field mismatches in `operations/domain.yaml`; entities now use `entity_type`/`description`, relationships use `from_entity`/`to_entity`/`relationship_type`/`description`, and decisions include `review_required`. | Shared `DOMAIN_SCHEMA.yaml` compatibility for Epic 3 consumers. |
| `npm run brain:index` | PASS | Indexed 453 files across 86 directories and refreshed `.ai/brain/index/`. | New Operations artifacts must be discoverable by future agents. |
| `npm run brain:health` | PASS | Metadata, template metadata, review finding registry, memory integrity, generated artifact freshness, local references, and generated text secret scan passed with 0 errors and 0 warnings. | AI Brain generated/domain artifacts changed. |
| `bash scripts/diff-gate.sh` | PASS | Diff hygiene, staged diff hygiene, untracked hygiene, typecheck, lint, 28 Vitest tests, and web export passed. | Broad Operations domain build with generated AI Brain artifacts; full local confidence gate used. |
| Local `codex review --uncommitted` for MIP-E2-OPS-001 | PASS after fixes | Review found non-schema `source_class` values, non-schema entity/relationship/decision item fields, prose `open_questions.review_after` values, stale Operations source-of-truth resolver routing, incomplete `domain.yaml` open-question mirroring, dependency/source-routing mismatches, and a dropped prompt-governance open question; all findings were corrected, and the final OPS-001 review found no discrete correctness, security, validation, or release-gating issues. | Local checker review for broad Operations domain update. |
| MIP-E2-OPS-002 environment structural check | PASS | Verified 14 environments, required environment fields, 5 required reports, 23 safe Operations sources with `.gitignore` replacing local secret-file presence as evidence, source/confidence/freshness coverage, secrets handling, access rules, all required environment types, and 12 YAML-mirrored open questions. | Focused structural validation for Environment Map Builder acceptance. |
| Local `codex review --uncommitted` for MIP-E2-OPS-002 | PARTIAL after fixes | Initial OPS-002 review found two P2 issues: `.env.local` was recorded as a source and phase validation rows still referenced OPS-001. Both were corrected. Two follow-up review runs were started, inspected the updated diff, and then stalled without returning a final verdict; the stale review processes were terminated. | Local checker review attempted for OPS-002; deterministic gates remain the authoritative completed local validation evidence for this docs-only update. |
| MIP-E2-OPS-003 deployment runbook structural check | PASS | Verified deployment runbook, rollback runbook, missing step report, migration safety report, smoke test gap report, production access risk report, release-blocking gaps, source/confidence/freshness coverage, and 15 YAML-mirrored open questions. | Focused structural validation for Deployment Runbook Builder acceptance. |
| Local `codex review --uncommitted` for MIP-E2-OPS-003 | PARTIAL | Review was started after deterministic validation but stalled without returning a final verdict; the stale review process was terminated and no repository findings were returned. | Local checker review attempted for OPS-003; deterministic gates remain the completed local validation evidence for this docs-only update. |
| MIP-E2-OPS-004 observability structural check | PASS | Verified 17 observability items, required observability types, required item fields, 4 critical monitoring gaps, 5 alert ownership rows, 5 dashboard gaps, 5 health-check gaps, 6 incident linkage rows, source/confidence/freshness coverage, and 17 YAML-mirrored open questions. | Focused structural validation for Observability Knowledge Map acceptance. |
| Local `codex review --uncommitted` for MIP-E2-OPS-004 | PARTIAL | Review was started with a 120-second bound after deterministic validation; it inspected the diff but timed out without returning a final verdict or repository findings. | Local checker review attempted for OPS-004; deterministic gates remain the completed local validation evidence for this docs-only update. |

Note: `npm run build:web` output named `.env.local` and `OPENAI_API_KEY` without printing secret values. No secret values were read, copied, or persisted in Operations artifacts.
