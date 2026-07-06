# Epic 6 RAL-6 Deployment Autonomy Profile

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic6-ral6-deployment-autonomy-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft-blocked` |
| authority | Defines the Epic 6 RAL-6 deployment planning and dry-run readiness boundary. |
| domain | AI Brain release orchestration |
| epic | `epic-6` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Scope

This profile is limited to `RAL-6-D0`: local deployment planning and dry-run readiness checks for Epic 6. It aligns RAL-6 blocker reporting with `epic-6` while preserving all deployment execution blockers.

## Allowed Actions

- Inspect local deployment contracts, runbooks, environment maps, observability maps, Epic 6 docs, package scripts, app metadata, and provider config filenames.
- Produce local deployment readiness reports.
- Classify missing preview, staging, production, native, monitoring, rollback, final certificate, GitHub Release, and incident evidence.
- Recommend future deployment-track phases.

## Forbidden Actions

- Deploy preview, staging, production, native, or store artifacts.
- Dispatch deployment workflows.
- Create or change provider config.
- Create GitHub Release or tag.
- Access, read, print, or persist secret values.
- Create production data, access production data, or run migrations.
- Claim production, native, public, or deployment readiness.
- Merge, push, open or update PRs, or change branch protection.

## Current Decision

`BLOCKED_FOR_DEPLOYMENT_EXECUTION`

Reason:

- Epic 6 is not merged to `main`.
- Final release certificate is missing from `main`.
- GitHub Release evidence is missing.
- No deployment provider/config exists.
- No preview/staging/production environment exists.
- No hosted smoke checks exist.
- No monitoring/incident/rollback evidence exists for production.
- No native build/signing/store release path exists.

## Required Before Any RAL-6 Execution

- Approved deployment contract.
- Approved Epic 6 environment inventory.
- Provider configuration committed and reviewed.
- Secrets/access policy by variable name only.
- Hosted smoke test and rollback evidence.
- Monitoring/alert/incident owner evidence.
- Final certificate and GitHub Release evidence for production release.
- Native signing/store readiness for iOS/Android release.

## Boundary

This profile supports local deployment readiness reporting only. It does not authorize deployment, workflow dispatch, provider mutation, secret access, production/native release, or GitHub Release creation.
