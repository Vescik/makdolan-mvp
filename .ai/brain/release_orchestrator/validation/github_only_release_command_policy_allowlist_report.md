# GitHub-Only Release Command Policy Allowlist Report

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-github-only-release-command-policy-allowlist-report` |
| class | `generated` |
| status | `repo_allowlist_implemented_runtime_reload_required` |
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
- GitHub-only RAL-5 is not RAL-6 deployment.

Observed validation:

- Required allow rules present: 12/12.
- Required broad prompt/block rules present: 10/10.
- Forbidden deployment/native command allows present: 0.
- Remote actions performed: false.
- Secrets accessed: false.
- Deployment/native release allowed: false.

## Required Runtime Proof

Before any RAL-3/RAL-4/RAL-5 execution prompt may proceed, prove that the current runtime honors this allowlist with non-mutating checks:

- `git push --dry-run -u origin epic/epic-4-agent-harness`
- read-only `gh pr view --repo Vescik/makdolan-mvp ...`
- read-only `gh pr checks --repo Vescik/makdolan-mvp ...`

If a pre-authorized command is still rejected with an approval-policy error, stop with:

```text
ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION
```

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
