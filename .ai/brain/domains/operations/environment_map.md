# Operations Environment Map

Metadata:

| Field | Value |
| --- | --- |
| id | `operations-environment-map` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Maps known and missing operational environments with source, confidence, and freshness. |
| domain | Operations |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/operations/environment_map.json`.

| Environment | Type | Status | Purpose | Commands / runtime | Secrets | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Local developer environment | local | Active | Run the Expo app locally. | Node.js 24 or compatible current LTS; npm; `npm install`; `npm run web`; optional `npm run ios`; optional `npm run android`; `npm run start`. | None documented for local MVP start. | `README.md`, `package.json` | High | Current |
| Local validation environment | local | Active | Run local quality gates and AI Brain health/index checks. | `npm run typecheck`; `npm test`; `npm run lint`; `npm run build:web`; `npm run brain:index`; `npm run brain:health`; `bash scripts/diff-gate.sh`. | None documented for local validation; generated text secret scan must not read `.env.local`. | `package.json`, `scripts/diff-gate.sh`, `.ai/brain/governance/validation-profiles.md` | High | Current |
| GitHub Actions CI | remote CI | Active | Verify PRs and pushes to `main`. | `ubuntu-latest`; Node 24; `npm ci`; typecheck; tests; lint; web build. | None in `verify-mobile-web.yml`. | `.github/workflows/verify-mobile-web.yml` | High | Current |
| Epic PR Codex gate | remote CI | Active for `epic/*` PRs | Run epic CI and remote Codex review. | `ubuntu-latest`; Node 24; `openai/codex-action@v1`; npm CI/checks. | `OPENAI_API_KEY` repository secret. | `.github/workflows/epic-pr-review.yml`, `docs/epic-branch-policy.md` | High | Current |
| Final epic certification workflow | remote release gate | Manual | Validate final epic readiness after merge to `main`. | `ubuntu-latest`; Node 24; npm checks; `openai/codex-action@v1`. | `OPENAI_API_KEY` repository secret. | `.github/workflows/final-epic-certification.yml` | High | Current |
| GitHub Release workflow | remote release | Manual after final certification | Create tag and GitHub Release from `main`. | `ubuntu-latest`; GitHub API through `actions/github-script`. | `GITHUB_TOKEN`. | `.github/workflows/create-github-release.yml` | High | Current |
| Production web hosting | production | Missing/TBD | TBD. | TBD. | TBD. | Repository inspection | High | Current |
| Native production release | mobile release | Missing/TBD | TBD. | Disabled iOS placeholder exists; release path TBD. | TBD. | `.github/workflows/verify-mobile-web.yml`, AGENTS.md | High | Current |

## Environment Gaps

| Gap | Status | Impact |
| --- | --- | --- |
| Production hosting provider | TBD | Blocks deployment runbook, production rollback, uptime checks, and production environment variable policy. |
| Native iOS/Android production release path | TBD | Blocks mobile store release readiness. |
| Production access-control model | TBD | Blocks production operator permissions and incident response ownership. |
| Production secrets provider | TBD | Blocks deploy-time secret handling beyond GitHub workflow secrets. |
