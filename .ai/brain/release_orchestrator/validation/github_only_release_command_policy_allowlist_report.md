# GitHub-Only Release Command Policy Allowlist Report

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-github-only-release-command-policy-allowlist-report` |
| class | `generated` |
| status | `repo_allowlist_implemented_runtime_precedence_required` |
| date | 2026-07-05 |
| generated_by | Codex |
| source_prompt | `GitHub-Only Autonomous Release Plan` |
| authority | Records static command-policy allowlist evidence for GitHub-only RAL-5 release automation. Does not execute remote actions. |

## Summary

`.codex/rules/default.rules` now contains a GitHub-only release allowlist before broad prompt rules.

The allowlist covers:

- Epic 4 branch push and dry-run push commands.
- Matching Epic 4 PR create/edit/view/check commands.
- Matching repository PR merge command, gated by RAL-4 merge eligibility.
- Three approved workflow dispatches:
  - `final-epic-certification.yml`
  - `store-final-release-certificate.yml`
  - `create-github-release.yml`

Broad remote-write and release-sensitive commands remain prompted by default:

- broad `git push`
- broad `gh pr merge`
- broad `gh workflow run`
- direct `gh release`
- direct `gh api`
- Fastlane store deployment commands

## Validation Command

Use:

```bash
npm run release:command-policy -- --json
```

Observed result:

```text
pass_with_warnings
```

Expected warnings:

- Static rule shape does not prove the current runtime has loaded project rules.
- If runtime allow-rule precedence cannot be proven safely, stop with `ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION`.
- GitHub-only RAL-5 is not RAL-6 deployment.

Observed validation:

- Required allow rules present: 12/12.
- Required broad prompt/block rules present: 10/10.
- Forbidden deployment/native command allows present: 0.
- Runtime precedence proof status: `not_proven_by_static_checker`.
- If unproven decision: `ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION`.
- Alternate mechanisms allowed if unproven: false.
- Autonomous release policy applies to: all epics.
- Generic `epic/*` release allowlists allowed: false.
- Remote actions performed: false.
- Secrets accessed: false.
- Deployment/native release allowed: false.

## Required Runtime Proof

Before any RAL-3/RAL-4/RAL-5 execution prompt may proceed, prove that the current runtime honors this allowlist with non-mutating checks:

- `git push --dry-run -u origin epic/epic-4-agent-harness`
- read-only `gh pr view --repo Vescik/makdolan-mvp ...`
- read-only `gh pr checks --repo Vescik/makdolan-mvp ...`

If a pre-authorized command is still rejected with an approval-policy error, or if allow-rule precedence cannot otherwise be proven safely, stop with:

```text
ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION
```

While this stop condition is active, do not push, open or update PRs, merge, dispatch workflows, store certificates, create GitHub Releases, deploy, access secrets, change branch protection, or attempt another remote-write mechanism.

## Cross-Epic Release Boundary

This policy is not unique to Epic 4. For every Makdolan epic, autonomous GitHub release actions may proceed only after:

1. Epic development is complete for the requested release path.
2. Required phases are locally certified and current for the branch state.
3. Local release-readiness gates report no blockers for the requested stage.
4. The maintainer and Codex explicitly confirm together that they are proceeding with release execution for that epic.
5. A per-epic autonomy profile names the exact source branch, target branch, repository, target version, allowed commands, forbidden commands, gates, stop conditions, and logging requirements.
6. Runtime allow-rule precedence is proven safely.

Future epics must add exact per-epic allow rules after those gates. Broad generic `epic/*` push, PR, merge, workflow, or release allowlists are not allowed.

## Observed Runtime Proof

| Command | Result | Notes |
| --- | --- | --- |
| `gh auth status -h github.com` | PASS | GitHub CLI is authenticated for account `Vescik`; token value was not printed except GitHub CLI's masked token output. |
| `git push --dry-run -u origin epic/epic-4-agent-harness` | BLOCKED | Current command runner rejected the command before process start with `approval required by policy, but AskForApproval is set to Never`. |
| `gh pr view epic/epic-4-agent-harness --repo Vescik/makdolan-mvp --json ...` | PASS with expected absence | Read-only GitHub command ran; no PR exists yet for the branch, which is expected before RAL-3 publication. |

Runtime decision:

```text
REPO_ALLOWLIST_IMPLEMENTED_RUNTIME_RELOAD_REQUIRED
```

The repo-side allowlist is present and statically valid, but the current running command environment still uses the previous effective approval policy for `git push`. A new trusted Codex session or external runtime reload/configuration must prove the dry-run push before real RAL-3 execution.

## Boundaries

This allowlist does not approve:

- deployment,
- native release,
- secret access,
- branch protection changes,
- repository settings changes,
- direct GitHub Release CLI commands,
- direct GitHub API writes outside a separately approved profile,
- RAL-6 or RAL-7 behavior.

## Remote Action Confirmation

No push, PR create/update, merge, workflow dispatch, GitHub Release, deployment, native release, branch-protection change, or secret access occurred while creating this report.
