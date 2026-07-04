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
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Required Evidence

- Complete deployment contract.
- Approved Level 6 or higher autonomy profile explicitly allowing deployment.
- Environment owner approval.
- Build artifact evidence.
- Secrets posture approved by name only, without values in artifacts.
- Smoke verification plan.
- Rollback and disable path.
- Monitoring and incident response path.
- Native signing/store readiness when applicable.

## Boundary

Deployment is deferred until this gate and the deployment contract are complete. Phase 01 does not approve deployment.
