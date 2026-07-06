# Operations Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-decision-log` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Lists Operations decisions, source status, and unresolved operational decisions. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

| Decision | Status | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Use npm as the local package manager and command runner. | Accepted | `README.md`, `package.json`, `package-lock.json` | High | Current | Do not introduce another package manager without a sourced decision. |
| Use Expo React Native scripts for local web/iOS/Android starts. | Accepted | `README.md`, `package.json` | High | Current | Native starts depend on simulator/tooling availability. |
| Use `npm run build:web` as the current web export command. | Accepted | `package.json` | High | Current | Hosting target is TBD. |
| Use GitHub Actions for current remote CI. | Accepted | `.github/workflows/verify-mobile-web.yml` | High | Current | CI runs on PRs and pushes to `main`. |
| Use local phase certificates before Codex pushes or updates epic PRs. | Accepted | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`, `scripts/check-phase-certificate.sh` | High | Current | Current OPS-001 work did not create a certificate or push. |
| Remove paid OpenAI Codex PR review and use deterministic epic PR gate checks. | Accepted | `.github/workflows/epic-pr-review.yml`; standalone paid PR review workflow removed | High | Current | Normal PR checks no longer require `OPENAI_API_KEY`; final certification remains a separate OpenAI-backed workflow unless changed later. |
| Use manual final epic certification before GitHub Release creation. | Accepted | `.github/workflows/final-epic-certification.yml`, `.github/workflows/create-github-release.yml` | High | Current | Release workflow only allows `main` and existing final certificate evidence. |
| Keep automation blocked until activation validation and human sign-off exist. | Accepted | `.ai/brain/governance/security-preflight.md`, `.ai/brain/governance/automation-activation-validation.md` | High | Current | OPS-001 did not enable automation. |
| Production hosting/deployment provider. | TBD | Repository inspection | High | Current | No provider config found. |
| Native production release path. | TBD | `.github/workflows/verify-mobile-web.yml`, AGENTS.md | High | Current | iOS job is disabled placeholder; no approved Expo/EAS/native release path found. |
| Production monitoring/alerting provider and owner. | TBD | Repository inspection | High | Current | No provider, alert owner, health endpoint, or thresholds found. |
