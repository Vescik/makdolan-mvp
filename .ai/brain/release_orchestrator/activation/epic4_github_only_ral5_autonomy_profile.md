# Epic 4 GitHub-Only RAL-5 Autonomy Profile

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-github-only-ral5-autonomy-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the exact Epic 4 GitHub-only RAL-5 autonomy boundary. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Identity

| Field | Value |
| --- | --- |
| epic_id | `epic-4` |
| source_branch | `epic/epic-4-agent-harness` |
| target_branch | `main` |
| repository | `Vescik/makdolan-mvp` |
| target_version | `v0.1.0` |
| release_surface | GitHub only |
| deployment_surface | none |

## RAL-3 Allowed Actions

Allowed only after local gates pass and runtime command-policy precedence is proven:

- Push `epic/epic-4-agent-harness` to `origin`.
- Open the matching PR from `epic/epic-4-agent-harness` to `main`.
- Inspect the matching PR and checks.
- Update the matching PR only after exact PR identity is recorded and separately allowlisted.
- Repair scoped CI failures and push updates after local validation.

Arbitrary PR numbers are forbidden.

## RAL-4 Allowed Actions

Merge is allowed only after all of these are true:

- exact PR identity is known,
- PR source is `epic/epic-4-agent-harness`,
- PR target is `main`,
- required checks are green,
- branch protection and review requirements are satisfied,
- `scripts/check-ral4-merge-eligibility.mjs --epic epic-4 --json` proves PASS,
- the exact merge command can be allowlisted without permitting arbitrary PR merge.

Until those conditions can be enforced, `gh pr merge` remains prompted or blocked.

## RAL-5 Allowed Workflow Actions

Only these workflow dispatches are in scope, and only after their gates pass:

- `final-epic-certification.yml`
- `store-final-release-certificate.yml`
- `create-github-release.yml`

Arbitrary workflow dispatch is forbidden. Direct `gh release` commands are forbidden.

## Forbidden Actions

- RAL-6 deployment, native release, production release.
- Secret access or `.env.local` access.
- Branch protection or repository settings changes.
- Arbitrary PR edit or merge.
- Arbitrary workflow dispatch.
- Wrapper scripts or alternate mechanisms that hide remote writes.

## Stop Conditions

Stop with `ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION` if runtime allow-rule precedence cannot be proven safely. Stop on any missing, stale, ambiguous, or failed gate.
