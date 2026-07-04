# Remote Action Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-remote-action-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines preconditions and hard limits for future Release Orchestrator remote actions. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Policy

Remote actions are forbidden unless all of these are true:

1. The release goal contract exists and is in scope.
2. The autonomy profile exists and explicitly allows the action.
3. The requested autonomy level is sufficient.
4. All required gates pass.
5. The action log and audit log entry are prepared.
6. Post-action verification is defined.
7. Rollback or stop path is defined.
8. No hard stop is active.

## Remote Actions

| Remote action | Minimum level | Required gate |
| --- | --- | --- |
| Push certified epic branch | 3 | PR gate. |
| Open or update PR | 3 | PR gate. |
| Comment/update PR evidence | 3 | PR gate. |
| Merge PR | 4 | Merge gate. |
| Dispatch final certification | 5 | Final certification gate. |
| Store final certificate | 5 | Final certification gate plus storage approval. |
| Create GitHub Release | 5 | GitHub Release gate. |
| Deploy | 6 | Deployment gate. |

## Prohibited In Phase 01

Phase 01 does not execute any remote action.

Remote services, external APIs, MCP, embeddings, vector databases, scheduled agents, background scans, worktrees, production data, and secrets are out of scope.
