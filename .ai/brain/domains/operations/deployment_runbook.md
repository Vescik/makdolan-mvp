# Operations Deployment And Release Runbook

Metadata:

| Field | Value |
| --- | --- |
| id | `operations-deployment-runbook` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Describes current source-backed deployment, release, validation, and rollback procedures. |
| domain | Operations |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Local Runbook

| Procedure | Command / action | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Install dependencies | `npm install` | `README.md` | High | Current | Use npm; lockfile is `package-lock.json`. |
| Start web locally | `npm run web` | `README.md`, `package.json` | High | Current | Runs `expo start --web`. |
| Start iOS locally | `npm run ios` | `README.md`, `package.json` | High | Current | Requires simulator/tooling availability. |
| Start Android locally | `npm run android` | `README.md`, `package.json` | High | Current | Requires simulator/device tooling availability. |
| Run core validation | `npm run typecheck`; `npm test`; `npm run lint`; `npm run build:web` | `README.md`, `package.json` | High | Current | Use affected validation profile for exact scope. |
| Run full local gate | `bash scripts/diff-gate.sh` | `scripts/diff-gate.sh`, `.ai/brain/governance/validation-profiles.md` | High | Current | Required for broad AI Brain, release-sensitive, or uncertain changes. |
| Build web export | `npm run build:web` | `package.json` | High | Current | Runs `expo export --platform web`; writes Expo export output to `dist/` per AGENTS.md. |

## Epic Publication Runbook

| Step | Action | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| 1 | Work locally on `epic/*` branch and keep phase scope current. | `docs/epic-branch-policy.md` | High | Current |
| 2 | Run applicable validation profile and preserve evidence. | `.ai/brain/governance/validation-profiles.md`, `docs/epic-branch-policy.md` | High | Current |
| 3 | Commit phase work locally. | `docs/local-phase-certification.md` | High | Current |
| 4 | Create local phase certificate for the exact phase-work `HEAD`. | `docs/local-phase-certification.md` | High | Current |
| 5 | Run `./scripts/check-phase-certificate.sh <epic-id> <phase-number>`. | `scripts/check-phase-certificate.sh` | High | Current |
| 6 | Push/update PR only after certificate checker passes and policy permits publication. | `docs/epic-branch-policy.md`, `scripts/check-phase-certificate.sh` | High | Current |

MIP-E2-OPS-001 did not push, create a PR, create a phase certificate, or create a release.

## Remote CI And Release Runbook

| Procedure | Trigger | Current behavior | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Verify mobile and web | PRs and pushes to `main` | Runs npm CI, typecheck, tests, lint, and web export on Ubuntu/Node 24. | `.github/workflows/verify-mobile-web.yml` | High | Current |
| Epic PR Codex gate | `epic/*` PRs targeting `main` | Runs CI and remote Codex review; requires `OPENAI_API_KEY`. | `.github/workflows/epic-pr-review.yml` | High | Current |
| General Codex PR review | PR opened/synchronized/reopened | Runs remote Codex review when `OPENAI_API_KEY` exists; otherwise emits notice. | `.github/workflows/codex-pr-review.yml` | High | Current |
| Nightly discovery | Mondays 03:00 UTC and manual dispatch | Runs read-only Codex architecture drift report when `OPENAI_API_KEY` exists. | `.github/workflows/codex-nightly-discovery.yml` | High | Current |
| Final epic certification | Manual dispatch | Validates epic docs, phase certificates, local checks, and Codex final certificate. | `.github/workflows/final-epic-certification.yml` | High | Current |
| GitHub Release creation | Manual dispatch | Validates final certificate from `main`, release notes, rollback notes, tag uniqueness, then creates release and uploads certificate. | `.github/workflows/create-github-release.yml` | High | Current |

## Rollback Notes

| Area | Current rollback status | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Local docs/artifact changes | Revert local git commit or apply corrective commit. | Git workflow, current docs-only operation | High | Current |
| Epic publication | If certificate/checks fail, do not push; fix and recertify. | `docs/local-phase-certification.md`, `scripts/check-phase-certificate.sh` | High | Current |
| GitHub Release workflow | Workflow refuses non-main releases, missing final certificate, mismatched target SHA, existing tags, and non-PASS final certificate. | `.github/workflows/create-github-release.yml` | High | Current |
| Production deployment rollback | Missing/TBD because no production hosting/deployment provider was found. | Repository inspection | High | Current |
| Native store rollback | Missing/TBD because no native production release path was found. | `.github/workflows/verify-mobile-web.yml`, AGENTS.md | High | Current |

## Stop Conditions

Stop before any of these unless explicitly approved and gated:

| Stop condition | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Push or PR update without matching local PASS certificate. | `docs/local-phase-certification.md` | High | Current |
| GitHub Release creation before final certification on `main`. | `docs/epic-branch-policy.md`, `.github/workflows/create-github-release.yml` | High | Current |
| Deployment, credential, database, auth, payment, destructive, production data, or automation operation without approval. | `.ai/brain/governance/security-preflight.md` | High | Current |
| Reading or persisting `.env.local` or secret values. | `.ai/brain/governance/security-preflight.md` | High | Current |
