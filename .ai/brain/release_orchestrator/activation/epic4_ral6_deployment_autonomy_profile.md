# Epic 4 RAL-6 Deployment Autonomy Profile

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-ral6-deployment-autonomy-profile` |
| class | `generated` |
| status | `draft_blocked` |
| date | 2026-07-05 |
| generated_by | Codex |
| source_prompt | `MIP-RO-RAL6-DEPLOYMENT-TRACK-PHASE-01-IMPLEMENT` |
| authority | Draft profile for RAL-6 deployment planning only; does not authorize deployment or secret access. |

## Scope

This profile is limited to `RAL-6-D0`: local deployment planning and dry-run readiness checks.

## Allowed Actions

- Inspect local deployment contracts, runbooks, environment maps, observability maps, release reports, Epic docs, package scripts, app metadata, and provider config filenames.
- Produce local deployment readiness reports.
- Classify missing preview, staging, production, native, monitoring, rollback, and incident evidence.
- Recommend future deployment-track phases.

## Forbidden Actions

- Deploy preview, staging, production, native, or store artifacts.
- Dispatch workflows.
- Create or change provider config.
- Create GitHub Release or tag.
- Access, read, print, or persist secret values.
- Create production data, access production data, or run migrations.
- Claim production/native/public/deployment readiness.
- Merge, push, open PR, or change branch protection.

## Current Decision

`BLOCKED_FOR_DEPLOYMENT_EXECUTION`

Reason:

- Epic 4 GitHub Release is blocked.
- Final certificate is missing from `main`.
- No deployment provider/config exists.
- No preview/staging/production environment exists.
- No monitoring/incident/rollback evidence exists for production.
- No native build/signing/store release path exists.

## Required Before Any RAL-6 Execution

- Approved deployment contract.
- Approved environment inventory.
- Provider configuration committed and reviewed.
- Secrets/access policy by variable name only.
- Smoke test and rollback evidence.
- Monitoring/alert/incident owner evidence.
- Final certificate and GitHub Release for production release.
- Native signing/store readiness for iOS/Android release.
