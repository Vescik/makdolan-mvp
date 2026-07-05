# Deployment Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-deployment-contract` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines prerequisites before any Release Orchestrator deployment action can be considered. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Purpose

Deployment is deferred until a complete deployment contract exists and is approved. RAL-6 deployment track Phase 01 defines the required contract shape, environment inventory, and dry-run readiness checks only.

## Deployment Prerequisites

Before any deployment autonomy profile can allow deployment, the deployment contract must define:

- Deployment target and platform.
- Owner and reviewer roles.
- Environment and branch.
- Build command and artifact path.
- Hosting, store, or runtime destination.
- Required secrets by name only, without values.
- Data exposure statement.
- Rollback and disable path.
- Smoke and post-deploy verification.
- Monitoring and incident response expectations.
- Native iOS/Android signing and store readiness evidence when applicable.
- Human approval requirements.

## Required Deployment Contract Fields

| Field | Required content |
| --- | --- |
| Deployment ID | Stable identifier for the deployment target and release. |
| Release source | GitHub Release tag, release URL, final certificate path, and source commit. |
| Environment | Preview, staging, production web, native beta, native production, or other named environment. |
| Platform | Web, iOS, Android, backend/service, or combined platform. |
| Owner | Human deployment owner accountable for execution and rollback. |
| Checker/reviewer | Human or checker role required before execution. |
| Autonomy level | RAL-6 sublevel such as `RAL-6-D0`, `RAL-6-D1`, `RAL-6-D2`, `RAL-6-D3`, `RAL-6-D4`, or `RAL-6-D5`. |
| Allowed actions | Exact deployment actions permitted. |
| Forbidden actions | Actions blocked even if technically possible. |
| Provider/config | Hosting, store, runtime, or deployment provider and config source. |
| Build command | Command and artifact path for the deployable artifact. |
| Environment variables | Variable names only, never values. |
| Secret source | Secret manager or repository/provider secret location by name only, never values. |
| Data exposure | External systems, telemetry, production data, or user data touched. |
| Smoke checks | Pre-deploy and post-deploy verification checklist or command. |
| Monitoring | Logs, metrics, errors, uptime, dashboards, and alert owner. |
| Incident response | Severity rules, responder, escalation path, and communication path. |
| Rollback/disable | Concrete rollback, disable, unpublish, revert, or app-store halt path. |
| Evidence retention | Where deployment logs, smoke results, and approval records are stored. |
| Expiration | When the deployment approval expires. |

## RAL-6 Deployment Sublevels

| Sublevel | Meaning | Current status |
| --- | --- | --- |
| `RAL-6-D0` | Deployment planning and dry-run readiness only. | Allowed for local policy/tooling. |
| `RAL-6-D1` | Preview deployment. | Blocked until preview provider, access rules, smoke checks, rollback, and monitoring exist. |
| `RAL-6-D2` | Staging deployment. | Blocked until staging environment, owner approval, rollback, monitoring, and incident response exist. |
| `RAL-6-D3` | Production web deployment. | Blocked until final certificate on `main`, GitHub Release, production provider, smoke checks, monitoring, rollback, and approval exist. |
| `RAL-6-D4` | Native beta/internal release. | Blocked until EAS/native build, signing, store test track, smoke, crash reporting, and rollback/disable path exist. |
| `RAL-6-D5` | Native production release. | Blocked until store approvals, signed artifacts, rollout strategy, monitoring, rollback/disable path, and incident response exist. |

## Current Makdolan Deployment State

As of the RAL-6 Phase 01 planning/implementation baseline:

- Local web export exists through `npm run build:web`.
- Local Expo start commands exist for web, iOS, and Android development.
- GitHub Actions verifies typecheck, tests, lint, and web export.
- No hosted preview provider/config exists.
- No staging provider/config exists.
- No production web provider/config exists.
- No deployment workflow exists.
- No production smoke-test URL/check exists.
- No production monitoring/alerting/incident owner exists.
- No EAS/native release config exists.
- No native production signing or app-store release path exists.
- Epic 4 GitHub Release is blocked and no final certificate exists on `main`.

## Deferred Actions

Until this contract is complete and approved, all deployment actions remain disabled:

- Web production deploy.
- Native iOS release.
- Native Android release.
- Store submission.
- Production configuration changes.
- Production data access.
- Secret creation, rotation, or printing.

## Boundary

A GitHub Release is not a deployment. Deployment requires its own gate and contract.

RAL-6 Phase 01 does not deploy, does not create provider config, does not access secrets, and does not claim production or native readiness.
