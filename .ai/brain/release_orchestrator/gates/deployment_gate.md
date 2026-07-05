# Deployment Gate

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-deployment-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines prerequisites before deployment can be allowed. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Required Evidence

- Complete deployment contract.
- Approved Level 6 or higher autonomy profile explicitly allowing deployment.
- Explicit RAL-6 deployment sublevel and target environment.
- Environment owner approval.
- Build artifact evidence.
- Final certificate and GitHub Release evidence when production deployment depends on a released version.
- Secrets posture approved by name only, without values in artifacts.
- Provider/deployment configuration source.
- Environment access rules.
- Smoke verification plan.
- Rollback and disable path.
- Monitoring and incident response path.
- Native signing/store readiness when applicable.

## Dry-Run Eligibility

RAL-6 Phase 01 may create local-only deployment readiness reports with `dry_run=true`.

Dry-run readiness may inspect local repository files, package scripts, release reports, Epic docs, deployment runbooks, environment maps, observability maps, and known provider config files. It must not deploy, dispatch workflows, create tags/releases, access secret values, modify provider settings, change production state, or claim production/native readiness.

## Current Blockers

Deployment remains blocked when any required current-stage evidence is missing, including:

- deployment contract approval,
- target environment owner,
- provider/config source,
- preview/staging/production environment definition,
- final certificate and GitHub Release evidence for production release,
- smoke test plan,
- rollback/disable path,
- monitoring and alerting,
- incident response owner,
- native signing/store path for iOS/Android release.

## Boundary

Deployment is deferred until this gate and the deployment contract are complete. Phase 01 does not approve deployment.
