# Epic 6 SDLC Loop Stop Conditions

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-sdlc-loop-stop-conditions` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines stop conditions and rollback/disable path for Autonomous SDLC Loop v1. |
| domain | AI Brain autonomous SDLC |
| epic | `epic-6` |
| phase | `phase-10-autonomous-sdlc-loop-v1` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Stop Conditions

Stop immediately when:

- Authority level is missing or exceeded.
- Approval is missing, fake, ambiguous, expired, broad, or contradicted.
- Audit packet cannot be written.
- Required review is missing.
- Max repair iterations are exceeded.
- Validation fails and no approved repair iteration remains.
- A repair would delete, weaken, skip, or hide failing tests.
- File writes exceed approved paths.
- Source-of-truth conflict is unresolved.
- Secret, `.env.local`, credential, auth header, payment, private user, or production data appears.
- Network, MCP, external API, remote service, remote retrieval, vector DB, or embeddings are requested without approval.
- Secrets broker use is requested without approved broker policy.
- Multi-repo write, workflow mutation, PR creation/update, deployment, release, merge, publication, or GitHub Release is requested without authority.
- Subagent or child-agent behavior exceeds registry, capability map, recursive limits, or budget.
- Release readiness is treated as release execution.
- Checker Gate B is required for remote/retrieval/MCP/API/secrets-dependent behavior but is missing, stale, failing, or does not cover the requested capability.
- Secrets Broker access is requested without `L8` approval, scoped broker grant, runtime isolation, redaction, audit, and revocation path.
- Multi-repo writes are requested without Phase 09 repository allowlist, owner approval, `L9` authority, audit, rollback, and validation evidence.

## Rollback/Disable Path

1. Stop loop execution.
2. Preserve audit evidence without secrets.
3. Inspect git status and diff.
4. Revert or supersede only approved loop outputs if rollback is required.
5. Disable affected mode, connector, subagent profile, retrieval path, broker path, PR path, or release path.
6. Record blocker and owner.
7. Rerun validation after safe correction.
8. Require Checker, Maintainer/Governance, security, release, or human review before resuming when applicable.

## Kill Switch Mapping

| Capability | Disable action |
| --- | --- |
| Local SDLC loop | Set mode to disabled and revoke loop approval. |
| Subagents | Revoke invocation; preserve parent/child audit. |
| Retrieval | Disable query/index use; delete or invalidate affected records if needed. |
| MCP/API | Disable connector policy and tool permission. |
| Secrets broker | Revoke broker grant and rotate if exposure is suspected. |
| Multi-repo | Freeze cross-repo coordination and repo write approvals. |
| PR automation | Stop PR path; require phase certificate and approval. |
| Release path | Abort readiness/execution path and require release review. |
