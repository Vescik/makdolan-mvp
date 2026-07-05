# GitHub-Only Release Checker Report

> Superseded note: Fix Batch 01 narrowed PR edit/merge command policy and created canonical RAL-5 artifacts. Use `.ai/brain/release_orchestrator/validation/github_only_ral5_release_implementation_report.md` and `scripts/check-release-command-policy.mjs` for current command-policy validation. Historical rows in this report may show earlier broad PR merge/edit behavior.

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-github-only-release-checker-report` |
| class | `generated` |
| status | `conditional_pass_runtime_reload_required` |
| date | 2026-07-05 |
| generated_by | Codex |
| source_prompt | `GitHub-Only Autonomous Release Plan` |
| authority | Checker-style evidence for the GitHub-only RAL-5 implementation boundary. Does not approve deployment/native release. |

## Review Scope

Reviewed implementation boundary:

- GitHub-only RAL-5 autonomy profile.
- Command-policy allowlist.
- Static command-policy checker.
- GitHub-only release execution report.
- RAL-6 deployment boundary.

## Expected Checker Decision

```text
CONDITIONAL PASS
```

Reason:

- Repo-side allowlist and static checker can be validated locally.
- Actual autonomous execution still requires runtime proof that project command rules are loaded and honored.
- RAL-6 remains blocked because no deployment provider/environment contracts exist.

## Observed Validation

| Command | Result |
| --- | --- |
| `node --check scripts/check-github-only-release-command-policy.mjs` | PASS |
| `node scripts/check-github-only-release-command-policy.mjs --json` | PASS with warnings |
| `codex execpolicy check -- ... git push --dry-run -u origin epic/epic-4-agent-harness` | `allow` |
| `codex execpolicy check -- ... git push -u origin epic/epic-4-agent-harness` | `allow` |
| `codex execpolicy check -- ... git push --force origin epic/epic-4-agent-harness` | `prompt` |
| `codex execpolicy check -- ... gh pr merge --repo Vescik/makdolan-mvp` | `allow` |
| `codex execpolicy check -- ... gh workflow run final-epic-certification.yml --repo Vescik/makdolan-mvp` | `allow` |
| `codex execpolicy check -- ... gh release create v0.1.0` | `prompt` |
| `codex execpolicy check -- ... gh api repos/Vescik/makdolan-mvp` | `prompt` |
| `codex execpolicy check -- ... fastlane deliver` | `prompt` |
| `gh auth status -h github.com` | PASS; GitHub CLI authenticated with masked token output only |
| `git push --dry-run -u origin epic/epic-4-agent-harness` | BLOCKED by current already-running command runner approval policy; restart/reload still required |
| `gh pr view epic/epic-4-agent-harness --repo Vescik/makdolan-mvp --json ...` | PASS with expected no-PR result |
| `git diff --check` | PASS |

## Runtime Blocker

The repo-side allowlist is implemented, but this current Codex command environment has not loaded or honored it for `git push --dry-run`. Before autonomous RAL-3 execution, rerun the proof in a fresh trusted Codex session or externally configured runner. If it still fails, classify as `ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION`.

The active project rule file intentionally omits broad `git push`, `gh pr merge`, and `gh workflow run` prompt rules. Codex applies the most restrictive matching rule, so those broad prompts would override exact per-epic `allow` rules and keep autonomous release commands blocked.

This is a hard stop, not a warning that can be bypassed. If allow-rule precedence cannot be proven safely, stop and return:

```text
ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION
```

While this stop is active, do not attempt push, PR creation/update, merge, workflow dispatch, final certificate storage, GitHub Release creation, deployment, native release, branch protection changes, secret access, or alternate remote-write mechanisms.

## Cross-Epic Autonomy Boundary

Autonomous GitHub release actions are allowed for future Makdolan epics only when:

1. Epic development is complete for the requested release path.
2. Required phases are certified and current.
3. Release-readiness gates have no blockers for the requested stage.
4. The maintainer and Codex explicitly confirm together that release execution is proceeding for that epic.
5. A per-epic profile names the exact source branch, target branch, repository, version, allowed commands, forbidden commands, gates, stop conditions, and logging requirements.
6. Runtime allow-rule precedence is proven safely.

Generic `epic/*` release allowlists are not approved. Future epics require exact per-epic rules.

## Required Validation

The implementation must pass:

- `node --check scripts/check-github-only-release-command-policy.mjs`
- `npm run release:command-policy -- --json`
- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`

Publication gates must pass after any commit/certificate refresh:

- `./scripts/check-phase-certificate.sh epic-4 phase-01`
- `./scripts/check-phase-certificate.sh epic-4 phase-02`
- `./scripts/check-phase-certificate.sh epic-4 phase-03`
- `./scripts/check-phase-certificate.sh epic-4 phase-04`
- `./scripts/check-phase-certificate.sh epic-4 phase-05`
- `./scripts/check-phase-certificate.sh epic-4 phase-05-5`
- `./scripts/check-phase-certificate.sh epic-4 phase-05-6`
- `./scripts/check-phase-certificate.sh epic-4 phase-06`

## Boundary Review

Allowed future GitHub-only RAL-5 path:

- RAL-3 PR lifecycle.
- RAL-4 merge after proven gates.
- RAL-5 final certification, certificate storage, and GitHub Release workflow dispatch.

Forbidden:

- Preview deployment.
- Staging deployment.
- Production web deployment.
- Native iOS or Android release.
- Secret access.
- `.env.local` access.
- Branch protection changes.
- Repository settings changes.
- RAL-6/RAL-7 behavior.

## Confirmation

This checker report records no push, PR create/update, merge, workflow dispatch, final certificate storage, GitHub Release, deployment, native release, branch-protection change, or secret access.
