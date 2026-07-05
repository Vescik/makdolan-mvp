# Epic 4 RAL-5 GitHub-Only Autonomy Profile

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-ral5-github-only-autonomy-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the bounded GitHub-only RAL-5 autonomy envelope for Epic 4. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |
| source_prompt | `GitHub-Only Autonomous Release Plan` |

## Profile Identity

| Field | Value |
| --- | --- |
| profile_id | `epic4-ral5-github-only-release-profile` |
| epic_id | `epic-4` |
| source_branch | `epic/epic-4-agent-harness` |
| target_branch | `main` |
| target_version | `v0.1.0` |
| autonomy_level | `RAL-5` |
| release_surface | `GitHub only` |
| deployment_surface | `none` |
| current_state | `policy-and-command-allowlist-ready` |
| expiration | `At first GitHub Release completion, blocker, user revocation, branch mismatch, release mismatch, or 2026-08-05 review date, whichever occurs first.` |

## Purpose

This profile allows a future gated Release Orchestrator run to complete the Epic 4 GitHub-only release path through RAL-5:

1. RAL-3 PR lifecycle.
2. RAL-4 merge after proven gates.
3. RAL-5 final certification workflow dispatch.
4. RAL-5 final certificate storage workflow dispatch and certificate-only PR handling.
5. RAL-5 GitHub Release workflow dispatch.

This profile does not authorize preview, staging, production web deployment, native beta release, native production release, provider mutation, production data access, or store release.

## Allowed Actions

Allowed only after the corresponding gate passes and a remote action log entry is prepared:

- Push `epic/epic-4-agent-harness` to `origin`.
- Open the Epic 4 PR from `epic/epic-4-agent-harness` to `main`.
- Update the matching Epic 4 PR body.
- Inspect matching PR status and checks.
- Repair PR CI failures inside approved RAL-3 scope and push scoped repair commits after local validation.
- Merge the matching Epic 4 PR only after RAL-4 merge eligibility is proven.
- Dispatch `final-epic-certification.yml` for `epic-4`, `v0.1.0`, and `main`.
- Inspect final certification run result and artifact metadata.
- Dispatch `store-final-release-certificate.yml` only after final certification artifact verdict is `PASS` and `release_allowed=true`.
- Handle the certificate-only PR created by the storage workflow only under a separately proven certificate-storage gate.
- Dispatch `create-github-release.yml` only after `final-release-certificate.json` exists on `main`, release notes exist, rollback notes exist, and the tag/version does not already exist.
- Inspect GitHub Release state after workflow completion.

## Approved Command Surface

The project command policy allowlist is `.codex/rules/default.rules`.

The command-policy shape is validated by:

```bash
npm run release:command-policy -- --json
```

The allowlist is intentionally command-prefix based and must be paired with gate checks before execution. If the runtime does not load or honor project command rules, stop with:

```text
ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION
```

## Required Gates

Before RAL-3:

- Worktree clean.
- All eight Epic 4 phase certificate checks pass.
- Release candidate preflight has no blockers.
- Release candidate packet has no blockers.
- RAL-3 lifecycle plan passes.
- `npm run brain:health` passes.
- `git diff --check` passes.

Before RAL-4:

- PR exists and is open.
- Source branch is `epic/epic-4-agent-harness`.
- Target branch is `main`.
- PR is not draft.
- Checks are green and current.
- Branch protection and review requirements are fetched and satisfied.
- `scripts/check-ral4-merge-eligibility.mjs --epic epic-4 --json` proves merge eligibility.

Before RAL-5 final certification:

- Epic 4 PR is merged to `main`.
- Main branch state is known.
- Epic docs, release notes, rollback notes, and phase certificates are present on `main`.
- No final certificate is invented locally.

Before RAL-5 certificate storage:

- Final certification workflow run completed successfully.
- Final certification artifact exists.
- Artifact verdict is `PASS`.
- `release_allowed=true`.
- `blocking_findings` is empty.

Before RAL-5 GitHub Release:

- Final certificate exists on `main`.
- Final certificate verdict is `PASS`.
- `release_allowed=true`.
- Release notes and rollback notes exist.
- Target tag/version does not already exist.
- GitHub Release workflow authority is intact.

## Forbidden Actions

Still forbidden:

- Preview deployment.
- Staging deployment.
- Production web deployment.
- Native iOS beta or production release.
- Native Android beta or production release.
- Provider configuration changes.
- Production data access or migration.
- Secret value access.
- `.env.local` inspection, printing, summarizing, copying, or persistence.
- Branch protection changes.
- Repository settings changes.
- Direct `gh release` commands outside the approved workflow.
- Direct GitHub API writes outside a separately approved profile.
- RAL-6 or RAL-7 behavior.

## Stop Conditions

Stop when:

- Command-policy checker fails.
- Runtime command rules are not loaded or not honored.
- Any local, PR, merge, final certification, certificate storage, or GitHub Release gate is missing, stale, ambiguous, or failed.
- A remote action log entry cannot be prepared before the action.
- Post-action verification cannot be recorded.
- Remote state conflicts with local evidence.
- A requested command exceeds the approved GitHub-only RAL-5 surface.
- Any deployment/native/production action is requested.
- Any secret value would need to be read or printed.

## RAL-6 Boundary

GitHub-only RAL-5 is not deployment. RAL-6 remains blocked until deployment provider, environment, rollback, monitoring, incident, and native release contracts exist and pass their own gates.
