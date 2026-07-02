# Operations Glossary

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-glossary` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Defines Operations-domain terms for future agents. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Local developer environment | The local machine path using npm and Expo scripts to start and validate the app. | `README.md`, `package.json` | High | Current |
| Local validation gate | Local checks such as `npm run typecheck`, `npm test`, `npm run lint`, `npm run build:web`, and `bash scripts/diff-gate.sh`. | `package.json`, `scripts/diff-gate.sh` | High | Current |
| Web export | The Expo web build artifact produced by `expo export --platform web` through `npm run build:web`. | `package.json` | High | Current |
| Epic PR gate | Remote GitHub Actions/Codex gate for `epic/*` pull requests targeting `main`. | `.github/workflows/epic-pr-review.yml`, `docs/epic-branch-policy.md` | High | Current |
| Local phase certificate | JSON advisory publication gate proving Codex reviewed a local epic phase before push/PR update. | `docs/local-phase-certification.md` | High | Current |
| Final epic certification | Manual workflow gate that reviews phase certificates, epic docs, validation, release notes, rollback notes, and Codex final certification output. | `.github/workflows/final-epic-certification.yml` | High | Current |
| GitHub Release workflow | Manual workflow that validates the final release certificate and creates a tag/release from `main`. | `.github/workflows/create-github-release.yml` | High | Current |
| Automation activation record | Required Markdown record that must pass validation and receive human sign-off before automation can be enabled. | `.ai/brain/governance/automation-activation-validation.md` | High | Current |
| Secret hygiene | Rules preventing agents from reading, printing, summarizing, or persisting `.env.local`, credentials, tokens, auth headers, private user data, or payment data. | `.ai/brain/governance/security-preflight.md` | High | Current |
| Production hosting | Provider/configuration for serving the web app in production. | Repository inspection | High | Current |
| Monitoring | Runtime health/metrics/uptime/alert evidence for deployed environments. | Repository inspection | High | Current |
| Incident owner | Accountable role or human owner for responding to operational alerts/incidents. | Repository inspection | High | Current |
