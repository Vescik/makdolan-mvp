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
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Purpose

Deployment is deferred until a complete deployment contract exists and is approved. Phase 01 defines the required contract shape only.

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
