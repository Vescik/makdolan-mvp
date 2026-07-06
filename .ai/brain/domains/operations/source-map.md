# Operations Source Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-source-map` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Maps Operations sources by authority, confidence, freshness, limitations, and missing source-of-truth gaps. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/operations/source_map.json`.

## Sources

| Source | Class | Operational use | Confidence | Freshness | Limitations |
| --- | --- | --- | --- | --- | --- |
| `package.json` | config | Local npm commands for development, validation, web export, and AI Brain checks. | High | Current | Does not prove remote hosting, monitoring, or native release readiness. |
| `README.md` | canonical | Current MVP run and verification instructions. | High | Current | Workflow files remain authority for actual CI behavior. |
| `app.json` | config | Expo app identity and platform configuration. | High | Current | Does not define production deployment or store release process. |
| `.github/workflows/verify-mobile-web.yml` | config | CI config for PR/main npm ci, typecheck, tests, lint, and web export. | High | Current | iOS build job is disabled with `if: false`. |
| `.github/workflows/epic-pr-review.yml` | config | CI config for epic PR CI and deterministic phase certificate validation for `epic/*` branches targeting `main`; required check name remains `epic_pr_codex_gate`. | High | Current | Does not require `OPENAI_API_KEY` or OpenAI Codex PR review. |
| `.github/workflows/final-epic-certification.yml` | config | Release config for manual final epic certification. | High | Current | Does not publish a GitHub Release. |
| `.github/workflows/create-github-release.yml` | config | Release config for manual GitHub Release creation after final certificate validation from `main`. | High | Current | Does not deploy a hosted web app or native store build. |
| Standalone paid PR review workflow | removed | General paid OpenAI Codex PR review workflow removed from normal PR execution. | High | Current | Normal PR checks rely on CI, deterministic epic gates when applicable, branch protection, and human review. |
| `.github/workflows/codex-nightly-discovery.yml` | config | Automation config for scheduled/manual read-only discovery when `OPENAI_API_KEY` exists. | High | Current | Does not edit files. |
| `scripts/verify-local.sh` | config | Tooling config for local verification helper for detected stacks. | High | Current | Does not configure native project-specific build commands. |
| `scripts/diff-gate.sh` | config | Tooling config for full local validation gate for diff hygiene and package-script checks. | High | Current | External hosting/native release checks require future setup. |
| `scripts/check-phase-certificate.sh` | config | Tooling config for local phase certificate publication gate. | High | Current | Does not create certificates, push, create PRs, merge, or release. |
| `scripts/install-hooks.sh`, `scripts/hooks/pre-push` | config | Tooling config for optional local pre-push certificate gate. | High | Current | Optional local hook; remote gates remain authoritative. |
| `docs/epic-branch-policy.md` | canonical | Epic branch lifecycle, merge, certification, and release policy. | High | Current | Does not prove GitHub branch protection is currently enabled. |
| `docs/local-phase-certification.md` | canonical | Certificate schema, PASS/FAIL rules, and checker usage. | High | Current | Local certificates are advisory publication gates. |
| `.ai/brain/governance/security-preflight.md` | canonical | Secret hygiene, shell guardrails, stop conditions, and automation checklist. | High | Current | Does not configure production secret storage. |
| `.ai/brain/governance/automation-activation-validation.md` | canonical | Automation activation validation requirements. | High | Current | Passing a record does not itself enable automation. |
| `.ai/brain/governance/validation-profiles.md` | canonical | Validation profile routing and evidence format. | High | Current | Does not create missing operational capabilities. |
| `AGENTS.md` | canonical | Codex-facing commands, validation expectations, epic delivery policy, AI Brain usage, and native release caveats. | High | Current | Adapts governance for Codex; canonical policy/source files still win for their own detailed facts. |
| `docs/GITHUB_SETUP.md` | canonical | GitHub repository setup, branch protection recommendation, and optional `OPENAI_API_KEY` secret setup guidance for remaining OpenAI-backed workflows. | Medium | Current | Setup guidance only; does not prove remote branch-protection settings are enabled. |
| `.codex/automations/README.md` | adapter | Disabled automation template policy, activation checklist, and ownership expectations. | High | Current | Templates are disabled and do not prove active production automation readiness. |
| `.ai/brain/governance/health-checks.md` | canonical | AI Brain health-check scope, generated text secret scan, and `.env.local` exclusion rules. | High | Current | Does not replace app validation, release readiness checks, or production monitoring. |
| `.gitignore` | config | Documents local environment and secret file ignore patterns, including `.env` and `.env.*` while allowing `.env.example`. | High | Current | Does not prove any ignored local file exists and does not define required runtime environment variables. |

## Missing Sources

| Missing source | Impact | Status | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Production hosting/deployment configuration | Production deployment, rollback, environment variables, and health checks cannot be considered ready. | TBD | High | Current |
| Monitoring, alerting, and incident owner configuration | Production observability and incident response cannot be claimed. | TBD | High | Current |
| Native iOS/Android production release configuration | Mobile store release readiness cannot be claimed. | TBD | High | Current |
| Backup/restore policy | Not currently required for local-only MVP data, but required before backend/persistent production data exists. | TBD | High | Current |
| Production access-control and secrets-management configuration | Production access and credential handling cannot be considered ready. | TBD | High | Current |
| Remote development deployment configuration | A shared remote development environment cannot be assumed. | TBD | High | Current |
| Hosted preview deployment configuration | Pull request preview URLs and hosted preview validation cannot be assumed. | TBD | High | Current |
| Staging environment configuration | Release rehearsal, staging access, staging secrets, and staging monitoring cannot be claimed. | TBD | High | Current |
| Environment-specific URL/access inventory | Agents cannot route debugging or release checks to shared URLs beyond local commands and GitHub workflow pages. | TBD | High | Current |
| Hosted deployment runbook and provider configuration | Preview, staging, and production deployment steps cannot be treated as executable. | TBD | High | Current |
| Migration safety process | Future persistent data changes cannot be released safely without migration, backup, rollback, and validation rules. | TBD | High | Current |
| Hosted smoke-test checklist or automation | Hosted preview, staging, and production releases cannot claim smoke-test readiness. | TBD | High | Current |
| Production deployment access and incident escalation policy | Production deploy, rollback, and incident authority cannot be claimed. | TBD | High | Current |
| Runtime logging and log aggregation policy | Application runtime diagnostics, redaction, retention, and log sink readiness cannot be claimed. | TBD | High | Current |
| Metrics, tracing, and dashboard configuration | Production observability thresholds, SLOs, traces, and dashboards cannot be claimed. | TBD | High | Current |
| Error tracking and performance monitoring configuration | Runtime error, crash, source-map, web vitals, and native performance monitoring cannot be claimed. | TBD | High | Current |

## Conflict Report

No direct Operations source conflicts were found during MIP-E2-OPS-004. A drift risk remains between `docs/GITHUB_SETUP.md` branch-protection setup guidance and newer epic gate policy until live GitHub branch-protection settings are verified. Missing development, preview, staging, production, native release, deployment provider, migration safety, hosted smoke-test, production access, incident escalation, runtime logging, metrics, tracing, dashboards, alerting, health-check, uptime, error-tracking, and performance-monitoring sources remain explicit gaps.
