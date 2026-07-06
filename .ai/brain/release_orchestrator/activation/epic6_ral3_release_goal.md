# Epic 6 RAL-3 Release Goal

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic6-ral3-release-goal` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the bounded Epic 6 RAL-3 release goal for PR lifecycle execution only. |
| domain | AI Brain release orchestration |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Goal Identity

| Field | Value |
| --- | --- |
| release_goal_id | `epic6-ral3-autonomous-pr-lifecycle` |
| epic_id | `epic-6` |
| source_branch | `epic/epic-6-autonomous-ai-brain` |
| target_branch | `main` |
| repository | `Vescik/makdolan-mvp` |
| target_version | `v0.6.0` |
| ral | `RAL-3` |
| purpose | Publish the certified Epic 6 branch and open the Epic 6 PR toward the eventual GitHub Release path. |
| autonomy_profile | `.ai/brain/release_orchestrator/activation/epic6_ral3_autonomy_profile.md` |
| stop_conditions | `.ai/brain/release_orchestrator/activation/epic6_ral3_stop_conditions.md` |
| approval_record | `.ai/brain/release_orchestrator/activation/epic6_ral3_approval_record.md` |
| remote_action_log_path | `.ai/brain/release_orchestrator/activation/epic6_ral3_remote_action_log.jsonl` |

## Current Authorization Status

This goal authorizes only RAL-3 PR lifecycle actions after local gates pass:

- Push source branch `epic/epic-6-autonomous-ai-brain` to `origin`.
- Create or locate the PR from `epic/epic-6-autonomous-ai-brain` to `main`.
- Monitor PR checks.
- Update PR body only if the exact PR identity is recorded and an allow rule exists.

This goal does not authorize merge, final certification workflow dispatch, final certificate storage, GitHub Release creation, tag creation, deployment, production/native release, branch protection changes, repository settings changes, secret access, MCP/API use, database writes, retrieval, embeddings/vector DB, or multi-repo writes.

## Required Evidence Before Remote Write

- Clean worktree.
- Current branch is `epic/epic-6-autonomous-ai-brain`.
- Local phase certificate checks pass for phases 01-13.
- `npm run epic:release-readiness -- --epic-id epic-6` passes.
- `npm run release:preflight -- --epic epic-6 --json` has no blockers.
- `npm run release:candidate -- --epic epic-6 --json` has no blockers.
- RAL-3 PR plan has no blockers for branch publication and PR creation.
- Execpolicy check returns `allow` for the exact push and PR create command prefixes.
- Remote action log is appended before and after remote writes.

## Forbidden Actions

- `git push --force`, `--force-with-lease`, `--mirror`, `--tags`, or `--delete`.
- Push any branch other than `epic/epic-6-autonomous-ai-brain`.
- Open a PR to any branch other than `main`.
- Open a PR in any repository other than `Vescik/makdolan-mvp`.
- Merge, squash, rebase, or admin-merge a PR.
- Dispatch `final-epic-certification`, `store-final-release-certificate`, or `create-github-release`.
- Create tags or GitHub Releases directly.
- Deploy web, iOS, Android, native, production, or provider infrastructure.
- Read or use secrets, `.env.local`, credentials, signing data, payment data, private user data, or production data.

## Rollback Or Disable Path

Stop before the next remote action, preserve the remote action log, and leave branch protection intact. If the branch was pushed but the PR cannot be opened, keep the branch for maintainer inspection or ask the maintainer whether to delete it. Do not force-push or delete remote branches without a separate emergency approval.
