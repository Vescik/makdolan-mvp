# RAL-6 Deployment Track Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral6-deployment-track-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines future RAL-6 deployment automation boundaries, sublevels, hard limits, and readiness requirements. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Purpose

RAL-6 is the future deployment automation track. It is deferred until deployment environments, contracts, rollback, monitoring, incident response, and access controls are defined and approved.

This policy permits local dry-run readiness checks only. It does not activate deployment.

## RAL-6 Sublevels

| Sublevel | Name | Allowed future action | Forbidden until later gate |
| --- | --- | --- | --- |
| `RAL-6-D0` | Planning/dry-run | Local readiness report, environment inventory, missing-piece matrix. | Any deployment, provider write, workflow dispatch, secret access, production/native release. |
| `RAL-6-D1` | Preview deployment | Preview deploy after provider/config/smoke/rollback approval. | Staging, production, native release. |
| `RAL-6-D2` | Staging deployment | Staging deploy after staging owner, monitoring, rollback, and incident gates pass. | Production and native release. |
| `RAL-6-D3` | Production web deployment | Production web deploy after final cert, GitHub Release, production gate, monitoring, rollback, and owner approval. | Native release or autonomous production release beyond approved web target. |
| `RAL-6-D4` | Native beta/internal release | Signed beta/internal iOS/Android release after native build/signing/store gates pass. | Native production release. |
| `RAL-6-D5` | Native production release | Store production rollout after explicit store and incident gates pass. | RAL-7 end-to-end production autonomy. |

## Required Gates

- Deployment contract gate.
- Environment inventory gate.
- Provider/config gate.
- Secrets/access gate, names only and no values.
- Build artifact gate.
- Smoke verification gate.
- Rollback/disable gate.
- Monitoring/observability gate.
- Incident response gate.
- Final certificate and GitHub Release gate for production web or native production release.
- Native signing/store gate for iOS/Android release.

## Hard Limits

Until a later approved execution profile exists, agents must not:

- deploy preview, staging, production, native, or store artifacts,
- dispatch deployment workflows,
- create or change provider configuration,
- read, print, or persist secret values,
- create production data, migrate production data, or access production data,
- create GitHub Releases or tags,
- claim production, native, public, or deployment readiness,
- bypass final certification, final certificate storage, GitHub Release, deployment gate, monitoring, rollback, or incident requirements.

## Current Makdolan Status

Current status is `RAL-6-D0` planning/dry-run only.

Known missing pieces:

- hosted preview provider/config,
- staging provider/config,
- production web provider/config,
- deployment workflow,
- production URL,
- hosted smoke tests,
- runtime logging/metrics/error tracking/uptime checks,
- alert owner/destination/escalation,
- production access rules,
- native build/signing/store release path,
- final Epic 4 certificate and GitHub Release.

## Stop Conditions

Stop if:

- any requested action would deploy or mutate provider/production state,
- deployment target or owner is unclear,
- required secrets are not defined by name only,
- secret values would need to be read,
- rollback or disable path is absent,
- monitoring or incident response is absent,
- final certificate/GitHub Release evidence is missing for production release,
- native signing/store evidence is missing for native release,
- the request attempts to use local release certification as production readiness.
