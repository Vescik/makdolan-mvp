# Epic 6 Rollback Plan

## Rollback Strategy

| Scenario | Rollback action | Owner | Expected time |
| --- | --- | --- | --- |
| Epic 6 governance artifact issue | Patch or revert affected AI Brain and workspace docs, then rerun validation. | AI Brain Maintainers | `<1 hour` |
| Authority model over-authorizes a capability | Lower the authority level, add deny rule, update risk register, rerun Checker review. | AI Brain Maintainers | `<1 day` |
| Subagent execution layer behaves beyond scope | Disable invocation path, revoke approval, preserve audit evidence, revert local writes if any. | AI Brain Maintainers | `<1 day` |
| Developer/Creator agent writes unsafe files | Revert approved file changes, invalidate approval, rerun tests and Checker review. | AI Brain Maintainers | `<1 day` |
| Connector/MCP/API misuse | Disable connector, revoke network approval, preserve audit, run data exposure review. | AI Brain Maintainers | `<1 day` |
| Retrieval/vector index contains forbidden data | Disable retrieval, delete or invalidate index, run exposure review, rotate secrets if needed. | AI Brain Maintainers | `<1 day` |
| Secret broker exposure | Stop immediately, revoke broker access, rotate affected credentials, remove leaked artifact without quoting values. | AI Brain Maintainers / Security owner | `immediate` |
| Deterministic PR gate regression | Restore the previous PR workflow behavior from Git history or patch `.github/workflows/epic-pr-review.yml`, then rerun workflow lint, AI Brain health, and diff gate. | Operations owner / AI Brain Maintainers | `<1 hour` |
| Release/deployment execution issue | Follow repository release rollback policy and platform-specific rollback runbook. | Release owner | `varies` |

## Database Rollback Notes

| Item | Applies? | Notes |
| --- | --- | --- |
| Database migration rollback | no | No product database schema changes. Local AI Brain DB scaffold is JSON-only and read-only through its CLI. |
| Data repair or backfill reversal | no | No product data changes. |
| Data backup needed | no | No data migration. |

## Feature Flag Rollback Notes

| Flag | Applies? | Rollback value | Notes |
| --- | --- | --- | --- |
| None | no | None | No runtime feature flags changed. |

## Deployment Rollback Notes

| Platform | Rollback action | Notes |
| --- | --- | --- |
| Web | Revert release branch or release tag only after certified release path exists. | No web runtime deployment is performed by Epic 6 local governance work. |
| iOS | Not applicable. | No native runtime change or store release. |
| Android | Not applicable. | No native runtime change or store release. |

## Autonomy Disable Notes

| Capability | Disable path |
| --- | --- |
| Subagent routing | Revoke routing approval, set mode to `L0`, preserve audit. |
| Developer/Creator local writes | Revoke `L4` approval, revert local writes, rerun validation. |
| Knowledge update loop | Stop writes, supersede or revert memory entries, rerun memory integrity review. |
| MCP/API connector | Disable connector policy, revoke credentials if any, preserve audit. |
| Retrieval/vector memory | Disable retrieval, invalidate or delete index, rerun data exposure review. |
| Secrets broker | Revoke broker access, rotate affected credentials if exposure is suspected. |
| Autonomous SDLC loop | Disable loop, preserve audit, require human review before restart. |

## Manual Recovery Notes

| Recovery step | Owner | Evidence |
| --- | --- | --- |
| Inspect `git status --short` before recovery. | AI Brain Maintainers | Command output. |
| Preserve unrelated user work. | AI Brain Maintainers | Diff review. |
| Revert only affected Epic 6 artifacts or approved local writes. | AI Brain Maintainers | Git diff. |
| Rerun applicable validation and Checker gate. | AI Brain Maintainers | Validation output and Checker report. |
| Update memory/open decisions for residual risk. | AI Brain Maintainers | `.ai/brain/memory/` entry. |
| For PR gate rollback, confirm normal PR checks still do not require raw secret values in logs. | Operations owner | Workflow logs and `docs/GITHUB_SETUP.md`. |

## Rollback Validation

| Check | Required? | Evidence |
| --- | --- | --- |
| Rollback path reviewed | yes | `<evidence>` |
| Data safety reviewed | when connector, retrieval, secret, or production data is involved | `<evidence>` |
| Release notes align with rollback notes | yes | `<evidence>` |
| Secret exposure scan | when generated text or broker artifacts changed | `<evidence>` |
