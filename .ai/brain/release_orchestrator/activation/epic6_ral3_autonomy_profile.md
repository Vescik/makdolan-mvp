# Epic 6 RAL-3 Autonomy Profile

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic6-ral3-autonomy-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the exact Epic 6 RAL-3 autonomy envelope for branch publication and PR creation only. |
| domain | AI Brain release orchestration |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Profile Identity

| Field | Value |
| --- | --- |
| profile_id | `epic6-ral3-autonomous-pr-lifecycle-profile` |
| release_goal_id | `epic6-ral3-autonomous-pr-lifecycle` |
| epic_id | `epic-6` |
| autonomy_level | `RAL-3` |
| source_branch | `epic/epic-6-autonomous-ai-brain` |
| target_branch | `main` |
| repository | `Vescik/makdolan-mvp` |
| target_version | `v0.6.0` |
| current_state | `active-for-pr-lifecycle-only` |
| expiration | `At Epic 6 PR creation completion, blocker, user revocation, branch mismatch, or 2026-08-06 review date, whichever occurs first.` |

## Explicitly Allowed Remote Actions

Allowed only after all required local gates pass:

- `git push -u origin epic/epic-6-autonomous-ai-brain`
- `git push origin epic/epic-6-autonomous-ai-brain`
- `gh pr create --repo Vescik/makdolan-mvp --base main --head epic/epic-6-autonomous-ai-brain ...`
- `gh pr view --repo Vescik/makdolan-mvp ...`
- `gh pr checks --repo Vescik/makdolan-mvp ...`

Allowed proof commands:

- `git push --dry-run -u origin epic/epic-6-autonomous-ai-brain`
- `codex execpolicy check --pretty --rules .codex/rules/default.rules -- git push -u origin epic/epic-6-autonomous-ai-brain`
- `codex execpolicy check --pretty --rules .codex/rules/default.rules -- gh pr create --repo Vescik/makdolan-mvp --base main --head epic/epic-6-autonomous-ai-brain`

## Explicitly Forbidden Actions

- Merge, final certification workflow dispatch, certificate storage workflow dispatch, GitHub Release workflow dispatch, tag creation, direct `gh release`, deployment, native release, production release, branch protection changes, repository settings changes, force push, branch deletion, secret access, `.env.local` access, MCP/API use, database writes, retrieval, embeddings/vector DB, and multi-repo writes.

## Required Gates

- All phase certificate checks for phases 01-13 pass.
- Release readiness aggregation passes.
- Release candidate preflight and packet have no blockers.
- RAL-3 PR plan has no blockers.
- Worktree is clean.
- Remote branch/PR state is inspected immediately before remote write.
- Remote action log is appended for planned and completed remote actions.

## Data And Secrets Posture

Secrets posture: `none`.

The only external data surface allowed is GitHub branch and PR metadata for `Vescik/makdolan-mvp`. No secret values, `.env.local` contents, credentials, signing data, private user data, payment data, or production data may be read, printed, summarized, copied, or persisted.

## Boundary

This profile supports the PR lifecycle step toward eventual release. It is not merge approval, final certification approval, final certificate storage approval, GitHub Release approval, deployment approval, native release approval, production release approval, or public release readiness.
