# Epic 6 RAL-3 Stop Conditions

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic6-ral3-stop-conditions` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines hard stops for Epic 6 RAL-3 branch publication and PR lifecycle execution. |
| domain | AI Brain release orchestration |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Stop Conditions

Stop immediately when:

- Any phase certificate check fails.
- Release readiness aggregation fails.
- Release candidate preflight or candidate packet reports blockers.
- RAL-3 PR plan reports blockers.
- Current branch is not `epic/epic-6-autonomous-ai-brain`.
- Target branch is not `main`.
- Repository is not `Vescik/makdolan-mvp`.
- Worktree is dirty before remote write.
- Execpolicy does not return `allow` for the exact remote write command.
- Remote branch state is ambiguous.
- An open PR already exists and its state is not understood.
- Required GitHub authentication is missing.
- Secret exposure is suspected.
- The action would merge, dispatch final certification, store a final certificate, create a tag, create a GitHub Release, deploy, change branch protection, access secrets, force push, delete a branch, or exceed RAL-3.

## Stop Output

When stopped, record:

- Active stop condition.
- Last safe local gate.
- Remote action status.
- Files changed.
- Recommended maintainer decision.

Do not bypass a stop condition with alternate GitHub APIs, direct REST calls, branch-protection bypass, or manual tag/release creation.
