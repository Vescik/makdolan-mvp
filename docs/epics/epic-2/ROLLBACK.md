# Epic 2 Rollback Plan

## Rollback Strategy

Rollback actions cover the Epic 2 Knowledge Domain artifacts plus the validation and release-gate tooling included to publish the epic safely. No app runtime behavior, database schema, deployment target, or GitHub Release is changed by Phase 01.

| Scenario | Rollback action | Owner | Expected time |
| --- | --- | --- | --- |
| Startup workspace is incorrect | Revert the local startup commit before publication. | `Makdolan maintainers` | `Minutes` |
| A future phase introduces a blocking app regression | Revert the phase work commit or follow phase-specific rollback notes before push/merge. | `Makdolan maintainers` | `Phase-specific` |
| Phase 01 Knowledge Domains are incorrect or stale | Revert the local phase commit or amend domain files before certification. | `Makdolan maintainers` | `Minutes to hours` |
| Operations domain artifacts overstate release/deployment readiness | Revert or amend the MIP-E2-OPS-001 commit before phase certification; keep production hosting, monitoring, alerting, health checks, incident ownership, backups, and native release gaps marked `TBD`. | `Makdolan maintainers` | `Minutes to hours` |
| Operations environment map overstates environment readiness | Revert or amend the MIP-E2-OPS-002 commit before phase certification; keep remote development, hosted preview, staging, production web, native release, access rules, secrets, and monitoring gaps marked `TBD`. | `Makdolan maintainers` | `Minutes to hours` |
| Operations deployment runbook overstates deployment or rollback readiness | Revert or amend the MIP-E2-OPS-003 commit before phase certification; keep hosted deployment, production rollback, migration safety, smoke tests, production access, monitoring, incident escalation, and native release gaps marked `TBD`. | `Makdolan maintainers` | `Minutes to hours` |
| Operations observability map overstates runtime observability readiness | Revert or amend the MIP-E2-OPS-004 commit before phase certification; keep runtime logging, metrics, traces, dashboards, alerts, health checks, uptime checks, error tracking, performance monitoring, ownership, alert destination, threshold, and incident linkage gaps marked `TBD`. | `Makdolan maintainers` | `Minutes to hours` |
| Business domain artifacts overstate demand, revenue, stakeholder, launch, compliance, partnership, or support readiness | Revert or amend the MIP-E2-BIZ-001 commit before phase certification; keep user-test results, KPI thresholds, named stakeholders, monetization approval, cost model, go-to-market plan, compliance review, support model, and partnership readiness marked `TBD`. | `Makdolan maintainers` | `Minutes to hours` |
| Validation smoke scripts or `diff-gate` behavior regress local validation | Revert or amend the validation-script commit, rerun `bash scripts/diff-gate.sh`, and keep prior validation commands as the fallback until the smoke scripts are fixed. | `Makdolan maintainers` | `Minutes to hours` |
| `create-github-release` workflow audit text or certificate-only commit handling is incorrect | Revert or amend `.github/workflows/create-github-release.yml`, rerun workflow syntax/local review where available, and do not run release creation until final certification passes on `main`. | `Makdolan maintainers` | `Minutes to hours` |

## Database Rollback Notes

| Item | Applies? | Notes |
| --- | --- | --- |
| Database migration rollback | no | No database migration is part of startup. |
| Data repair or backfill reversal | no | No data repair or backfill is part of startup. |
| Data backup needed | no | No persistent data is changed by startup. |

## Feature Flag Rollback Notes

| Flag | Applies? | Rollback value | Notes |
| --- | --- | --- | --- |
| `None` | no | `None` | No feature flags are part of startup. |

## Deployment Rollback Notes

| Platform | Rollback action | Notes |
| --- | --- | --- |
| Web | `Not applicable during startup` | No deployment is performed. |
| iOS | `Not applicable during startup` | No native release is performed. |
| Android | `Not applicable during startup` | No native release is performed. |
| GitHub Release | `Do not run create-github-release; revert or amend workflow/docs before final certification` | Phase 01 changes release workflow safety only; release creation remains a separate post-merge, final-certified action from `main`. |

## Manual Recovery Notes

| Recovery step | Owner | Evidence |
| --- | --- | --- |
| Verify local branch and workspace before phase planning. | `Makdolan maintainers` | `git branch --show-current`; `test -d docs/epics/epic-2` |
| Verify Knowledge Domains can be removed without app behavior impact. | `Makdolan maintainers` | Domain changes are under `.ai/brain/domains/` plus docs/memory routing only. |
| Verify Operations domain rollback does not affect app runtime. | `Makdolan maintainers` | MIP-E2-OPS-001 changes are documentation/AI Brain artifacts only; related release-gate workflow changes are tracked separately in this rollback plan. |
| Verify Operations environment map rollback does not affect app runtime. | `Makdolan maintainers` | MIP-E2-OPS-002 changes are documentation/AI Brain artifacts only; no deployment config, `.env.local`, or release execution is modified. |
| Verify Operations deployment runbook rollback does not affect app runtime. | `Makdolan maintainers` | MIP-E2-OPS-003 changes are documentation/AI Brain artifacts only; no migration, secret, `.env.local`, or deployment target is modified. |
| Verify Operations observability map rollback does not affect app runtime. | `Makdolan maintainers` | MIP-E2-OPS-004 changes are documentation/AI Brain artifacts only; no monitoring provider, alert config, secret, `.env.local`, or deployment target is modified. |
| Verify Business domain rollback does not affect app runtime. | `Makdolan maintainers` | MIP-E2-BIZ-001 changes are documentation/AI Brain artifacts only; no product behavior, analytics, monetization, payment, support tooling, deployment target, secret, or `.env.local` is modified. |
| Verify validation and release-gate tooling rollback. | `Makdolan maintainers` | Re-run `bash scripts/diff-gate.sh`; confirm `.github/workflows/create-github-release.yml` still requires final certification before any release action. |

## Rollback Validation

| Check | Required? | Evidence |
| --- | --- | --- |
| Rollback path reviewed | yes | `reviewed for phase-01 local certification on 2026-07-02` |
| Data safety reviewed | when applicable | `not applicable during startup` |
| Release notes align with rollback notes | yes | `aligned for phase-01 recertification on 2026-07-02, including validation smoke scripts and release workflow correction; final release alignment remains pending final certification` |
