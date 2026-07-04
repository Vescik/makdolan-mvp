# PR Gate

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-pr-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the gate before future autonomous PR lifecycle actions. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Required Evidence

- Release goal contract.
- Level 3 or higher autonomy profile allowing PR lifecycle actions.
- Clean local worktree.
- Phase certificates pass for expected phases.
- Release readiness aggregation has no blockers.
- Required local validation passes.
- Release notes, rollback notes, risk register, and acceptance state are current.
- PR body or release candidate packet is generated from current sources.
- No final release certificate is invented.

## Allows

Only when profile allows:

- Push certified branch.
- Open or update PR.
- Update PR body or evidence.
- Monitor CI.
- Commit scoped CI repair fixes.

## Does Not Allow

- Merge.
- Final certification dispatch.
- Final certificate storage.
- GitHub Release.
- Deployment.
- Secret access.
- Branch protection changes.
