# Epic 6 RAL-6 Environment Inventory

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic6-ral6-environment-inventory` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft-blocked` |
| authority | Records Epic 6 deployment environment evidence for dry-run readiness checks only. |
| domain | AI Brain release orchestration |
| epic | `epic-6` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Environment Matrix

| Environment | Status | Owner | Evidence | Readiness |
| --- | --- | --- | --- | --- |
| Local development | `present-local-only` | developer | `package.json`, `app.json`, Expo scripts | Not deployment readiness. |
| Local validation | `present-local-only` | developer | typecheck, lint, tests, web build | Local verification only. |
| Local web export | `present-local-only` | developer | `npm run build:web`, `dist/` | Export can be produced locally; no hosted target exists. |
| GitHub Actions CI | `present-ci-only` | repository maintainers | `.github/workflows/verify-mobile-web.yml`, `.github/workflows/epic-pr-review.yml` | CI verification only; not deployment execution. |
| Preview deployment | `missing` | unassigned | none | Blocked: no preview provider, URL, access policy, smoke check, rollback, or monitoring. |
| Staging deployment | `missing` | unassigned | none | Blocked: no staging provider, URL, owner approval, rollback, monitoring, or incident response. |
| Production web deployment | `missing` | unassigned | none | Blocked: no production provider, final certificate, GitHub Release evidence, smoke checks, monitoring, rollback, or incident response. |
| Native beta/internal release | `missing` | unassigned | none | Blocked: no EAS/native build, signing, store test track, crash reporting, or rollback/disable path. |
| Native production release | `missing` | unassigned | none | Blocked: no signed artifacts, store approvals, rollout strategy, monitoring, rollback/disable path, or incident response. |
| Production monitoring | `missing` | unassigned | none | Blocked: no runtime logs, metrics, errors, uptime checks, dashboards, alerts, or incident owner. |

## Provider Config Inventory

| File | Status | Meaning |
| --- | --- | --- |
| `app.json` | `present` | Expo app metadata only; not a hosted deployment provider config. |
| `eas.json` | `missing` | No EAS build/update/submit path. |
| `vercel.json` | `missing` | No Vercel web deployment path. |
| `netlify.toml` | `missing` | No Netlify web deployment path. |
| `render.yaml` | `missing` | No Render deployment path. |
| `firebase.json` | `missing` | No Firebase Hosting path. |
| `Dockerfile` | `missing` | No container deployment path. |
| `.github/workflows/deploy.yml` | `missing` | No generic deployment workflow. |
| `.github/workflows/deployment.yml` | `missing` | No generic deployment workflow. |

## Stop Conditions

Stop deployment execution when any of the following remain true:

- final release certificate is missing,
- GitHub Release evidence is missing,
- provider target is missing or ambiguous,
- secrets would need to be read directly,
- hosted smoke checks are missing,
- monitoring or incident response is missing,
- rollback or disable path is missing,
- native signing/store evidence is missing for native release,
- the request attempts to treat local validation as production readiness.
