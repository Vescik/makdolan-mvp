# Release Gate Matrix

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-release-gate-matrix` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines Release Orchestrator gates, evidence, and allowed outcomes. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Gate Matrix

| Gate | Required evidence | Allows | Does not allow |
| --- | --- | --- | --- |
| Local evidence gate | Clean worktree, phase certificates, aggregation, docs, rollback notes, risk review. | Release candidate packet. | Push, PR, merge, release, deploy. |
| PR gate | Local evidence gate, phase certificate check, publication preflight, approved Level 3 profile. | Push certified branch and open/update PR. | Merge or release. |
| Merge gate | Required GitHub checks, branch protection, remote review, human review when required, approved Level 4 profile. | Merge when repository policy allows. | Final certification or GitHub Release by itself. |
| Final certification gate | Epic merged to `main`, phase certificates valid, release notes/rollback ready, manual workflow requirements met, approved Level 5 profile. | Dispatch or accept final certification according to profile. | GitHub Release before final certificate exists on `main`. |
| GitHub Release gate | Final certificate on `main`, matching version/target, release workflow prerequisites, approved Level 5 profile. | Create one GitHub Release. | Deployment. |
| Deployment gate | Complete deployment contract, release evidence, environment approval, smoke/rollback plan, approved Level 6 profile. | Deploy within approved scope. | Production autonomous release beyond scope. |

## Gate Rule

If a gate is missing, stale, failed, or only partially validated, the corresponding action is blocked.
