# Operations Environment Map

Metadata:

| Field | Value |
| --- | --- |
| id | `operations-environment-map` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Maps known, missing, and undocumented Makdolan environments with source, confidence, freshness, access, secrets, storage, integration, logging, and monitoring evidence. |
| domain | Operations |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/operations/environment_map.json`.

## Environment Table

| Environment | Type | Status | Purpose | Owner | URL / access method | Deployment trigger | Configuration source | Secrets source | Database/storage dependencies | External integrations | Monitoring | Logging | Access rules | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Local developer environment | local, development | Active | Run the Expo React Native app locally across web and optional native targets. | Local developer | Local machine; Expo dev server via `npm run web`, `npm run ios`, `npm run android`, or `npm run start`. | Manual npm command. | `README.md`, `package.json`, `app.json`. | Local `.env` files are repository-ignored; no runtime secret is documented as required for the local MVP. | Local mock/seed data only; no database configured. | npm/Expo toolchain. | Command output only; no runtime monitor configured. | Console/terminal output only. | Local machine access; no shared environment access rules documented. | `README.md`, `package.json`, `app.json`, `.ai/brain/governance/security-preflight.md`, `.gitignore`. | High | Current |
| Local validation/test environment | test | Active | Run typecheck, tests, lint, web export, AI Brain index, AI Brain health, and full diff gate. | Local developer, Quality lead | Local shell. | Manual validation commands. | `package.json`, `scripts/diff-gate.sh`, `scripts/verify-local.sh`, `.ai/brain/governance/validation-profiles.md`. | No validation secret required by package scripts; `brain:health` must not read `.env.local`. | Test fixtures and source files only; no database configured. | TypeScript, ESLint, Vitest, Expo export, AI Brain scripts. | Command output only. | Command output and generated health/index output. | Local machine access; no shared environment access rules documented. | `package.json`, `scripts/diff-gate.sh`, `scripts/verify-local.sh`, `.ai/brain/governance/validation-profiles.md`, `.ai/brain/governance/health-checks.md`. | High | Current |
| Local web export artifact | preview | Active local artifact | Produce static Expo web export output for local verification. | Local developer, Operations owner | Local `dist/` output after `npm run build:web`; no hosted URL documented. | Manual `npm run build:web`; also run by CI. | `package.json`, AGENTS.md. | Build output may name `.env.local` and `OPENAI_API_KEY` without exposing values; no production secret source documented. | Static web export files; no database configured. | Expo Metro web export. | Build command output only. | Build command output. | Local filesystem access; no deployed preview access rules documented. | `package.json`, AGENTS.md, validation evidence from OPS-001/OPS-002. | High | Current |
| GitHub Actions CI | CI | Active | Verify pull requests and pushes to `main`. | Repository owner, Quality lead | GitHub Actions workflow UI. | `pull_request`; `push` to `main`. | `.github/workflows/verify-mobile-web.yml`. | None for verify workflow. | Source checkout and npm dependency cache; no database configured. | GitHub Actions, actions/checkout, actions/setup-node, npm registry during `npm ci`. | GitHub Actions job status. | GitHub Actions logs. | GitHub repository workflow permissions; branch protection state remains unproven locally. | `.github/workflows/verify-mobile-web.yml`, `docs/GITHUB_SETUP.md`, `docs/epic-branch-policy.md`. | High | Current |
| Epic PR Codex gate | CI | Active for `epic/*` PRs | Run epic PR CI and remote Codex review for epic branches targeting `main`. | Repository owner, Operations owner | GitHub Actions workflow UI on qualifying PRs. | `pull_request` targeting `main` when source branch starts with `epic/`. | `.github/workflows/epic-pr-review.yml`, `docs/epic-branch-policy.md`. | `OPENAI_API_KEY` repository secret. | Source checkout and npm dependency cache; no database configured. | GitHub Actions, OpenAI Codex Action, npm registry during `npm ci`. | GitHub Actions job status and Codex review verdict output. | GitHub Actions logs and Codex JSON output artifact. | GitHub workflow permissions; remote branch protection and required-check settings are not proven by local files. | `.github/workflows/epic-pr-review.yml`, `docs/epic-branch-policy.md`, `docs/GITHUB_SETUP.md`. | High | Current |
| General Codex PR review | CI | Active when repository secret exists | Run general Codex PR review for pull requests. | Repository owner, Operations owner | GitHub Actions workflow UI on PRs. | `pull_request` opened, synchronized, or reopened. | `.github/workflows/codex-pr-review.yml`. | `OPENAI_API_KEY` repository secret; workflow skips review when absent. | Source checkout only; no database configured. | GitHub Actions, OpenAI Codex Action. | GitHub Actions job status. | GitHub Actions logs. | GitHub workflow permissions; no merge gate claim is made by this file. | `.github/workflows/codex-pr-review.yml`. | High | Current |
| Codex nightly discovery | other, scheduled automation | Active workflow; gated by secret | Run read-only architecture drift discovery on schedule or manual dispatch when enabled by secret. | Operations owner, AI Brain maintainers | GitHub Actions workflow UI. | Weekly cron and `workflow_dispatch`. | `.github/workflows/codex-nightly-discovery.yml`, `.codex/automations/README.md`, `.ai/brain/governance/automation-activation-validation.md`. | `OPENAI_API_KEY` repository secret; workflow skips when absent. | Source checkout only; no database configured. | GitHub Actions, OpenAI Codex Action. | GitHub Actions job status. | GitHub Actions logs and read-only Codex report output. | Workflow permissions are read-only; ownership/activation expectations remain `TBD`. | `.github/workflows/codex-nightly-discovery.yml`, `.codex/automations/README.md`, `.ai/brain/governance/automation-activation-validation.md`. | High | Current |
| Final epic certification workflow | CI, release gate | Manual | Validate final epic readiness after merge to `main`. | Operations owner, Makdolan maintainers | GitHub Actions workflow dispatch. | Manual `workflow_dispatch`. | `.github/workflows/final-epic-certification.yml`, `docs/epic-branch-policy.md`. | `OPENAI_API_KEY` repository secret. | Source checkout and epic certificate files; no database configured. | GitHub Actions, OpenAI Codex Action, npm registry during validation. | GitHub Actions job status and final certificate verdict. | GitHub Actions logs and certificate JSON. | Manual workflow dispatch; repository permissions read content only. | `.github/workflows/final-epic-certification.yml`, `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`. | High | Current |
| GitHub Release workflow | other, release | Manual after final certification | Create tag and GitHub Release from `main` after final certificate validation. | Operations owner, Repository owner | GitHub Actions workflow dispatch; GitHub Release page after success. | Manual `workflow_dispatch`. | `.github/workflows/create-github-release.yml`, `docs/epic-branch-policy.md`. | `GITHUB_TOKEN` provided by GitHub Actions. | Source checkout and final certificate/release-note files; no application database configured. | GitHub Actions and GitHub REST API through `actions/github-script`. | GitHub Actions job status and GitHub Release page. | GitHub Actions logs and release asset upload result. | Manual workflow dispatch; `contents: write`; releases only from `main`; refuses existing tags. | `.github/workflows/create-github-release.yml`, `docs/epic-branch-policy.md`. | High | Current |
| Remote development deployment | development | Missing/TBD | A shared remote development deployment is not documented. | TBD | TBD | TBD | No deployment config found. | TBD | TBD | TBD | TBD | TBD | Missing. | Repository inspection for hosting/deployment config. | High | Current |
| Preview deployment | preview | Missing/TBD | A hosted preview deployment for PRs or branches is not documented. | TBD | TBD | TBD | No Vercel, Netlify, Render, EAS Update, or equivalent preview config found. | TBD | TBD | TBD | TBD | TBD | Missing. | Repository inspection for hosting/deployment config. | High | Current |
| Staging environment | staging | Missing/TBD | A staging environment is not documented. | TBD | TBD | TBD | No staging config found. | TBD | TBD | TBD | TBD | TBD | Missing. | Repository inspection for staging/deployment config. | High | Current |
| Production web hosting | production | Missing/TBD | Production web hosting is not documented. | TBD | TBD | TBD | No production hosting config found. | TBD | TBD | TBD | Missing/TBD. | Missing/TBD. | Missing. | Repository inspection for production hosting/deployment config. | High | Current |
| Native production release | production, mobile release | Missing/TBD | iOS/Android production build and release path is not approved or configured. | TBD | TBD | TBD | Disabled iOS placeholder exists; no native `ios/` or `android/` project folder is present. | TBD | TBD | App stores/EAS/native tooling are TBD. | Missing/TBD. | Missing/TBD. | Missing. | `.github/workflows/verify-mobile-web.yml`, AGENTS.md, repository inspection. | High | Current |

## Undocumented Environment Report

| Environment | Status | Evidence | Impact | Recommendation |
| --- | --- | --- | --- | --- |
| Remote development deployment | Missing/TBD | No remote dev deployment config, URL, or runbook found. | Future agents cannot assume shared dev deployment behavior. | Document provider, URL/access method, deployment trigger, secrets, access rules, and rollback before use. |
| Hosted preview deployment | Missing/TBD | No PR preview hosting config found. | PR review must rely on local web export and CI until preview exists. | Add preview environment map only after hosting config exists. |
| Staging | Missing/TBD | No staging config, URL, secrets, or access policy found. | Release rehearsal and incident drills cannot be sourced. | Add staging runbook before using staging as release evidence. |
| Production web hosting | Missing/TBD | No production hosting provider or deployment workflow found. | Production deployment, monitoring, rollback, and access readiness cannot be claimed. | Choose provider and document environment model before production deployment. |
| Native production release | Missing/TBD | CI contains disabled iOS placeholder and no native release configuration. | iOS/Android store readiness cannot be claimed. | Define Expo/EAS or native release path, credentials model, access rules, and rollback path. |

## Environment Drift Report

| Drift item | Evidence | Risk | Status |
| --- | --- | --- | --- |
| README says CI should run core checks, and workflow currently does. | `README.md`, `.github/workflows/verify-mobile-web.yml`. | Low if workflow stays aligned; future script/workflow changes could drift. | No current drift found. |
| `docs/GITHUB_SETUP.md` branch protection guidance names `verify`, while epic policy names newer epic gates. | `docs/GITHUB_SETUP.md`, `docs/epic-branch-policy.md`. | Remote required-check configuration cannot be proven locally and may differ from current policy. | Open/TBD; verify in GitHub before relying on branch protection as evidence. |
| Local `npm run build:web` produces a web export, but no hosted preview/production environment consumes it. | `package.json`, repository inspection. | Agents may overstate web deployment readiness from build success alone. | Open/TBD; keep hosted environment missing until deployment config exists. |
| Local `.env` files are ignored, but no safe source documents required local runtime secret values for the MVP. | `.gitignore`, `README.md`, `.ai/brain/governance/security-preflight.md`. | Agents may infer local secret requirements from ignored local file patterns or local machine state. | Open/TBD; do not read local secret files; document required env vars only from safe sources. |

## Missing Access Rules Report

| Environment | Missing access detail | Evidence | Severity |
| --- | --- | --- | --- |
| Local developer environment | Shared operator access rules are not applicable/documented; local machine ownership is assumed. | `README.md`, package scripts. | Low |
| GitHub Actions CI | Repository collaborator/branch protection settings are not proven locally. | `docs/GITHUB_SETUP.md`, `docs/epic-branch-policy.md`. | Medium |
| Epic PR Codex gate | Required-check enforcement and repository secret access are not proven locally. | `.github/workflows/epic-pr-review.yml`, `docs/epic-branch-policy.md`. | Medium |
| Codex nightly discovery | Human owner and activation expectations need review despite workflow existing. | `.github/workflows/codex-nightly-discovery.yml`, `.codex/automations/README.md`. | Medium |
| Remote development, preview, staging, production web, native production release | Owner, access method, role model, secret access, deployment permissions, and rollback authority are missing. | Repository inspection. | High |

## Secrets Risk Report

| Secret or source | Environment | Risk | Current handling | Recommendation |
| --- | --- | --- | --- | --- |
| `.env.local` | Local developer, local validation, local web export | Local secret values could be exposed if read or copied into generated docs. | Ignored local secret file pattern noted from `.gitignore` only; contents and local presence were not read or persisted. | Continue following security preflight; document variable names only from safe config/output. |
| `OPENAI_API_KEY` | Epic PR gate, general Codex PR review, Codex nightly discovery, final epic certification | Remote Codex workflows require repository secret configuration; absence skips or fails depending on workflow. | Referenced by workflow YAML only; no value present. | Keep in GitHub repository/org secrets; never commit value. |
| `GITHUB_TOKEN` | GitHub Release workflow | Token has `contents: write` during release workflow. | GitHub-provided token; workflow validates final certificate, main branch, tag uniqueness, and release files. | Keep release workflow manual and certificate-gated. |
| Production deployment secrets | Production web, native production release, staging, preview | Secret store and rotation rules are undefined. | Marked `TBD`. | Define secret manager, access roles, rotation, and audit requirements before deployment. |

## Monitoring Gap Report

| Environment | Monitoring status | Gap | Impact |
| --- | --- | --- | --- |
| Local developer/test/web export | Command output only. | No persistent runtime monitoring. | Acceptable for local workflows; not production evidence. |
| GitHub Actions CI and remote gates | GitHub Actions job status/logs. | CI logs do not prove app runtime observability. | Release readiness must separate CI visibility from production monitoring. |
| Codex workflows | GitHub Actions job status/logs and Codex output. | No alert owner or escalation policy is documented for workflow failures. | Failed automation/gate follow-up depends on human review. |
| Remote development, preview, staging, production web, native production release | Missing/TBD. | No monitoring provider, health check, uptime check, alert destination, escalation policy, or owner. | Production and staged release readiness cannot be claimed. |
