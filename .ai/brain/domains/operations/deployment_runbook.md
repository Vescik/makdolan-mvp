# Operations Deployment And Rollback Runbook

Metadata:

| Field | Value |
| --- | --- |
| id | `operations-deployment-runbook` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Describes current source-backed deployment, release, validation, rollback, smoke-test, migration-safety, and incident-escalation procedures for MIP-E2-OPS-003. |
| domain | Operations |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Deployment Runbook

Coverage note: this table covers deployment prerequisites, branch/release requirements, build steps, test steps, migration steps, deployment steps, verification routing, smoke-test routing, monitoring checks, rollback process routing, incident escalation, owner, source, confidence, and freshness.

| Stage | Step | Command or action | Owner | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Prerequisite | Use npm and installed dependencies. | `npm install` for local setup; CI uses `npm ci`. | Local developer, CI owner | `README.md`, `package.json`, `.github/workflows/verify-mobile-web.yml` | High | Current | Lockfile is `package-lock.json`; do not change package manager without a separate approved decision. |
| Prerequisite | Use Node 24 or compatible current LTS locally; GitHub Actions uses Node 24. | Confirm local Node/npm before validation; workflows use `actions/setup-node@v5` with `node-version: '24'`. | Local developer, CI owner | `README.md`, `.github/workflows/verify-mobile-web.yml`, `.github/workflows/epic-pr-review.yml` | High | Current | Source-backed for local and CI validation only. |
| Branch requirement | Work on a local `epic/*` branch and keep phase work local before certification. | Current branch for Epic 2 is `epic/epic-2`; no push before PASS certificate. | Makdolan maintainers | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md` | High | Current | Publication is blocked until local phase certificate is created and checked. |
| Build | Build local web export. | `npm run build:web` | Local developer, Quality lead | `package.json`, `AGENTS.md` | High | Current | Runs `expo export --platform web`; writes local `dist/`; this is not hosted deployment evidence. |
| Test | Run focused package checks. | `npm run typecheck`; `npm test`; `npm run lint`; `npm run build:web` | Local developer, Quality lead | `README.md`, `package.json`, `.github/workflows/verify-mobile-web.yml` | High | Current | CI also runs these checks for PRs and pushes to `main`. |
| Test | Run full local confidence gate for broad AI Brain/Operations changes. | `bash scripts/diff-gate.sh` | Local developer, Quality lead | `scripts/diff-gate.sh`, `.ai/brain/governance/validation-profiles.md`, `AGENTS.md` | High | Current | Includes diff hygiene, staged diff hygiene, untracked hygiene, typecheck, lint, tests, and web export when scripts exist. |
| Migration | Apply database or data migrations. | `TBD` | Operations owner, Engineering lead | Repository inspection | High | Current | No database, migration folder, ORM, schema migration, or persistent production data path was found. |
| Deploy local | Start local web target for manual inspection. | `npm run web` | Local developer | `README.md`, `package.json` | High | Current | Runs `expo start --web`; local-only and not a deployed environment. |
| Deploy local | Start local iOS/Android targets when tooling is available. | `npm run ios`; `npm run android` | Local developer | `README.md`, `package.json`, `AGENTS.md` | High | Current | Requires simulator/device tooling; no native production project folder is present. |
| Deploy remote preview | Deploy PR preview or branch preview. | `TBD` | Operations owner | Repository inspection, `.ai/brain/domains/operations/environment_map.md` | High | Current | No hosted preview provider/config was found. |
| Deploy staging | Deploy to staging. | `TBD` | Operations owner | Repository inspection, `.ai/brain/domains/operations/environment_map.md` | High | Current | No staging environment, URL, secrets source, access policy, or deployment trigger was found. |
| Deploy production web | Deploy hosted web app. | `TBD` | Operations owner | Repository inspection, `.ai/brain/domains/operations/environment_map.md` | High | Current | No Vercel, Netlify, Render, EAS Update, or equivalent production deployment config was found. |
| Deploy native production | Build and release iOS/Android production app. | `TBD` | Operations owner | `.github/workflows/verify-mobile-web.yml`, `AGENTS.md` | High | Current | CI has a disabled iOS placeholder and no native `ios/` or `android/` project folder. |
| Epic publication | Certify phase before push/PR update. | Create the phase certificate using the naming rule in `docs/local-phase-certification.md`, then run `./scripts/check-phase-certificate.sh epic-2 01`. | Makdolan maintainers | `docs/local-phase-certification.md`, `scripts/check-phase-certificate.sh` | High | Current | OPS-003 does not create a certificate; certificate creation is a later publication gate. |
| Remote PR verification | Let GitHub Actions verify PRs. | Open/update PR only after local certificate gate allows publication. | Repository owner, Quality lead | `.github/workflows/verify-mobile-web.yml`, `.github/workflows/epic-pr-review.yml`, `docs/epic-branch-policy.md` | High | Current | Remote checks are authoritative merge gates after publication. |
| Final release certification | Run final epic certification manually after merge to `main`. | `.github/workflows/final-epic-certification.yml` workflow dispatch. | Operations owner, Makdolan maintainers | `.github/workflows/final-epic-certification.yml`, `docs/epic-branch-policy.md` | High | Current | Requires phase certificates and `OPENAI_API_KEY`; not part of OPS-003. |
| GitHub Release | Create GitHub Release manually after final certificate PASS on `main`. | `.github/workflows/create-github-release.yml` workflow dispatch. | Operations owner, Repository owner | `.github/workflows/create-github-release.yml`, `docs/epic-branch-policy.md` | High | Current | Creates GitHub tag/release only; does not deploy hosted web or native app. |

## Verification Steps

| Verification area | Command or evidence | Source | Confidence | Freshness | Release impact |
| --- | --- | --- | --- | --- | --- |
| Type safety | `npm run typecheck` | `package.json`, `.github/workflows/verify-mobile-web.yml` | High | Current | Required local and CI verification. |
| Unit/domain tests | `npm test` or `npm run test` | `package.json`, `.github/workflows/verify-mobile-web.yml`, `.github/workflows/epic-pr-review.yml` | High | Current | Required local and CI verification. |
| Lint | `npm run lint` | `package.json`, `.github/workflows/verify-mobile-web.yml` | High | Current | Required local and CI verification. |
| Web export | `npm run build:web` | `package.json`, `.github/workflows/verify-mobile-web.yml` | High | Current | Required local and CI verification; not hosted deployment proof. |
| AI Brain generated artifacts | `npm run brain:index`; `npm run brain:health` | `package.json`, `AGENTS.md`, `.ai/brain/governance/health-checks.md` | High | Current | Required when AI Brain domain artifacts change. |
| Full local gate | `bash scripts/diff-gate.sh` | `scripts/diff-gate.sh`, `AGENTS.md` | High | Current | Required for broad domain/governance changes and release-sensitive work. |
| Remote PR gate | `epic_pr_codex_gate` after PR publication | `.github/workflows/epic-pr-review.yml`, `docs/epic-branch-policy.md` | High | Current | Required remote merge gate for epic PRs. |
| Hosted smoke test | `TBD` | Repository inspection | High | Current | Release-blocking gap for hosted web/preview/staging/production readiness. |
| Native smoke test | `TBD` | `.github/workflows/verify-mobile-web.yml`, `AGENTS.md` | High | Current | Release-blocking gap for iOS/Android production readiness. |
| Monitoring health check | `TBD` | Repository inspection, `.ai/brain/domains/operations/observability_map.md` | High | Current | Release-blocking gap for production operations readiness. |

## Rollback Runbook

| Scenario | Rollback action | Owner | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Local OPS-003 documentation is wrong. | Revert or amend the local OPS-003 commit before phase certification. | Makdolan maintainers | Git workflow, `docs/epics/epic-2/ROLLBACK.md` | High | Current | Docs/AI Brain artifact only; no runtime source or deployment config changed. |
| Local validation fails. | Do not publish; fix docs/artifacts or revert local commit; rerun validation. | Local developer, Quality lead | `scripts/diff-gate.sh`, `docs/epic-branch-policy.md` | High | Current | Failed local checks block certification/push readiness. |
| Phase certificate fails or is missing. | Do not push/update PR; fix phase work and recertify. | Makdolan maintainers | `docs/local-phase-certification.md`, `scripts/check-phase-certificate.sh` | High | Current | Certificate is not created by OPS-003. |
| Remote PR checks fail. | Do not merge; fix branch locally and republish only after local certificate policy allows it. | Repository owner, Makdolan maintainers | `.github/workflows/epic-pr-review.yml`, `docs/epic-branch-policy.md` | High | Current | GitHub Actions and remote review remain authoritative merge gates. |
| Final GitHub Release workflow rejects release. | Do not force release; correct final certificate, target branch, release notes, rollback notes, or tag conflict. | Operations owner, Repository owner | `.github/workflows/create-github-release.yml` | High | Current | GitHub Release creation is manual and certificate-gated. |
| Hosted preview/staging/production deployment fails. | `TBD` | Operations owner | Repository inspection | High | Current | No hosted deployment provider or rollback mechanism exists. |
| Native store release fails or needs rollback. | `TBD` | Operations owner | `.github/workflows/verify-mobile-web.yml`, `AGENTS.md` | High | Current | No native production release path exists. |
| Database migration fails. | `TBD` | Engineering lead, Operations owner | Repository inspection | High | Current | No database migration system exists; migration rollback must be designed before persistent data is introduced. |

## Missing Step Report

| Missing step | Affected runbook area | Evidence | Severity | Recommendation |
| --- | --- | --- | --- | --- |
| Hosted preview deployment step | Preview deployment, PR review ergonomics | No Vercel, Netlify, Render, EAS Update, or equivalent config found. | Medium | Define provider, URL/access method, deployment trigger, access rules, secrets, verification, monitoring, and rollback before using preview as evidence. |
| Staging deployment step | Release rehearsal | No staging config, URL, secrets, access policy, or monitoring found. | High | Decide whether staging is required; if yes, document provider/config/runbook before production claims. |
| Production web deployment step | Production release | No production hosting/deployment configuration found. | High | Choose hosting provider and define deployment, verification, rollback, monitoring, incident, and access process. |
| Native production release step | iOS/Android release | CI has disabled iOS placeholder; no native project folders. | High | Choose Expo/EAS or native release path and add source-backed build/signing/release runbook. |
| Hosted smoke-test step | Verification | No smoke-test script, manual smoke checklist for deployment, or hosted environment URL found. | High | Add smoke test command/checklist after hosted environment exists. |
| Production monitoring check | Verification/operations | No monitoring, alerting, health-check, or incident owner config found. | High | Define observability provider, health check, alert destinations, escalation owner, and release blocker. |
| Production access rules | Access control | Local files do not prove branch protection, collaborator permissions, deployment permissions, or secret access. | High | Record remote branch protection and production access evidence before production readiness claims. |

## Migration Safety Report

| Migration area | Current status | Evidence | Risk | Required before use |
| --- | --- | --- | --- | --- |
| Database schema migrations | Missing/TBD | Repository inspection found no database schema, ORM migration folder, or migration script. | Future persistent data work could ship without rollback if not designed first. | Migration owner, review gate, backup/restore plan, rollback steps, test data, and staging rehearsal. |
| Data backfills or repairs | Missing/TBD | No backfill or data repair scripts found. | Future data changes could be irreversible without source-backed plan. | Idempotency rules, dry run, backup, rollback, and validation report. |
| Local seed/mock data changes | Not part of OPS-003 | Current work changes docs/AI Brain artifacts only. | No data mutation risk in this prompt. | Reassess when source data changes. |
| App-store or production credential migrations | Missing/TBD | No native release credential path found. | Future release could depend on undocumented credential changes. | Secure credential owner, storage, rotation, access, rollback, and audit trail. |

## Smoke Test Gap Report

| Smoke area | Current evidence | Gap | Severity | Recommendation |
| --- | --- | --- | --- | --- |
| Local web smoke | `npm run web` exists; `npm run build:web` exports web. | No source-backed manual browser smoke checklist is attached to deployment runbook. | Medium | Add manual or automated smoke steps for budget entry, preference selection, recommendations, and empty/error states. |
| Hosted preview smoke | No hosted preview environment exists. | No preview URL or deployed smoke process. | High | Add smoke checklist only after preview deployment exists. |
| Production web smoke | No production hosting exists. | No production URL, health check, uptime check, or smoke owner. | High | Define production smoke and rollback triggers before production release. |
| iOS smoke | `npm run ios` exists for local simulator start when tooling is available. | No production iOS build/release or signed smoke path. | High | Define Expo/EAS or native smoke path before mobile release readiness claims. |
| Android smoke | `npm run android` exists for local simulator/device start when tooling is available. | No production Android build/release or signed smoke path. | High | Define Expo/EAS or native smoke path before mobile release readiness claims. |
| Accessibility smoke | Testing domain tracks accessibility gaps. | No executable accessibility smoke command is documented. | Medium | Add accessibility smoke checks when tooling and acceptance criteria are approved. |

## Production Access Risk Report

| Risk | Evidence | Severity | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| Branch protection state is not visible locally. | `docs/GITHUB_SETUP.md`, `docs/epic-branch-policy.md`, local repository inspection. | Medium | Agents cannot prove required checks are enforced remotely. | Verify and record GitHub branch protection settings before relying on them as evidence. |
| Production deployment permissions are undefined. | No production deployment config found. | High | No one can safely claim who may deploy or roll back production. | Define provider roles, deploy approvers, rollback approvers, and audit trail before production deployment. |
| Production secrets source is undefined. | No production hosting/secrets manager config found. | High | Secret access and rotation cannot be audited. | Define secret manager, access roles, rotation cadence, and emergency revocation path. |
| Incident escalation owner is undefined. | No alerting/incident runbook found. | High | Production incidents could have no accountable responder. | Assign alert owner, escalation path, severity policy, and communication rules before production readiness. |
| GitHub Release workflow has write permission during manual release. | `.github/workflows/create-github-release.yml` uses `contents: write`. | Medium | Release action can create tags/releases when manually dispatched after certificate validation. | Keep workflow manual, certificate-gated, main-only, and tag-uniqueness checked. |

## Release-Blocking Gaps

| Gap | Blocks | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| No production hosting/deployment provider. | Production web readiness. | Repository inspection | High | Current |
| No hosted preview or staging deployment. | Preview/staging validation claims. | Repository inspection | High | Current |
| No production rollback runbook. | Production release readiness. | Repository inspection | High | Current |
| No migration safety process. | Any future persistent data release. | Repository inspection | High | Current |
| No hosted smoke tests. | Hosted preview, staging, and production readiness. | Repository inspection | High | Current |
| No monitoring/alerting/incident owner. | Production operations readiness. | `.ai/brain/domains/operations/observability_map.md`, repository inspection | High | Current |
| No native production release path. | iOS/Android production readiness. | `.github/workflows/verify-mobile-web.yml`, `AGENTS.md` | High | Current |

## Stop Conditions

Stop before any of these unless explicitly approved and gated:

| Stop condition | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Push or PR update without matching local PASS certificate. | `docs/local-phase-certification.md`, `scripts/check-phase-certificate.sh` | High | Current |
| GitHub Release creation before final certification on `main`. | `docs/epic-branch-policy.md`, `.github/workflows/create-github-release.yml` | High | Current |
| Deployment, credential, database, auth, payment, destructive, production data, or automation operation without approval. | `.ai/brain/governance/security-preflight.md` | High | Current |
| Reading or persisting `.env.local` or secret values. | `.ai/brain/governance/security-preflight.md`, `.gitignore` | High | Current |
