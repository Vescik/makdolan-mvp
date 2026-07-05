# GitHub-Only RAL-5 Release Implementation Report

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-github-only-ral5-release-implementation-report` |
| class | `generated` |
| status | `command-policy-hardened-with-runtime-limitations` |
| date | 2026-07-05 |
| generated_by | Codex |
| authority | Records local fix implementation evidence only. Does not authorize remote release execution. |

## Canonical Artifacts

Created canonical paths required by the GitHub-only RAL-5 checker:

- `.ai/brain/release_orchestrator/policies/github_only_ral5_release_policy.md`
- `.ai/brain/release_orchestrator/activation/epic4_github_only_ral5_autonomy_profile.md`
- `.ai/brain/release_orchestrator/gates/github_only_ral5_release_gate.md`
- `.ai/brain/release_orchestrator/evidence/command_policy_allowlist_report.schema.json`
- `.ai/brain/release_orchestrator/evidence/github_only_release_execution_report.schema.json`
- `.ai/brain/release_orchestrator/validation/github_only_ral5_release_implementation_report.md`

## Command Policy Changes

`.codex/rules/default.rules` was narrowed:

- Exact Epic 4 branch push and dry-run push remain allowlisted.
- Exact Epic 4 PR creation remains allowlisted.
- Broad PR edit is prompted until exact PR identity is known.
- Broad PR merge is prompted until exact PR identity and RAL-4 PASS evidence can be enforced.
- Known arbitrary workflow dispatch is prompted.
- Direct GitHub Release, direct GitHub API, deployment, native release, and store automation commands are prompted.

Broad bare `git push` and generic `gh workflow run <anything>` cannot be represented as prompt prefixes without overriding exact approved commands in this prefix-rule model. The command-policy checker records this as a prefix-policy limitation and staged execution must stop if runtime defaults do not deny unknown commands.

## Gate State

| Stage | State |
| --- | --- |
| RAL-3 | Local gates available; remote execution still requires runtime precedence proof. |
| RAL-4 | Merge remains blocked until exact PR identity and merge eligibility PASS evidence exist. |
| RAL-5 | Workflow path remains staged and gated; no workflow dispatched. |
| RAL-6 | Deployment/native/production remains blocked. |

## Validation Results

| Command | Result |
| --- | --- |
| `node --check scripts/check-release-command-policy.mjs` | PASS |
| `node scripts/check-release-command-policy.mjs --json` | PASS with warnings; no blockers; PR edit/merge prompt; known arbitrary workflow prompt; runtime precedence still not proven by static checker. |
| `node --check scripts/check-github-only-release-command-policy.mjs` | PASS |
| `node scripts/check-github-only-release-command-policy.mjs --json` | PASS with warnings; same implementation through legacy entrypoint. |
| JSON parse for `command_policy_allowlist_report.schema.json` | PASS |
| JSON parse for `github_only_release_execution_report.schema.json` | PASS |
| `codex execpolicy check -- ... git push -u origin epic/epic-4-agent-harness` | `allow` |
| `codex execpolicy check -- ... git push origin other-branch` | `prompt` |
| `codex execpolicy check -- ... gh pr edit --repo Vescik/makdolan-mvp 123 --body test` | `prompt` |
| `codex execpolicy check -- ... gh pr merge --repo Vescik/makdolan-mvp 123 --merge` | `prompt` |
| `codex execpolicy check -- ... gh workflow run arbitrary.yml --repo Vescik/makdolan-mvp` | `prompt` |
| `npm run brain:health` | PASS |
| `npm run brain:index` | PASS |
| `git diff --check` | PASS |
| `node scripts/check-release-candidate-preflight.mjs --epic epic-4 --json` | PASS with implementation-time warnings only; 0 blockers. |
| `node scripts/build-release-candidate-packet.mjs --epic epic-4 --json` | PASS with implementation-time warnings only; 0 blockers. |
| `node scripts/plan-ral3-pr-lifecycle.mjs --epic epic-4 --json` | PASS dry-run with implementation-time warnings only; 0 blockers. |
| `node scripts/check-ral4-merge-eligibility.mjs --epic epic-4 --json` | Command PASS; merge correctly not eligible because no PR/check evidence exists. |

No remote action was performed by this report.

## Command Policy Hardening Addendum

This addendum records `MIP-RO-GITHUB-ONLY-RAL5-COMMAND-POLICY-HARDENING-IMPLEMENT`.

### Additional Fixes Applied

- Added explicit prompt rules for common unsafe PR creation variants:
  - non-`main` base,
  - non-Epic head branch,
  - non-approved repository.
- Added explicit prompt rules for additional deployment/native/production commands:
  - `vercel deploy`,
  - `netlify deploy`,
  - `render deploy`,
  - `kubectl apply`,
  - `kubectl delete`,
  - `terraform apply`,
  - `terraform destroy`.
- Kept broad `gh pr edit` prompted until exact PR identity is recorded.
- Kept broad `gh pr merge` prompted until exact PR identity and RAL-4 merge eligibility PASS evidence can be enforced.
- Updated `scripts/check-release-command-policy.mjs` output through the shared implementation to include:
  - `exact_allows`,
  - `broad_blocks_or_prompts`,
  - `unmatched_dangerous_cases`,
  - `broad_allows`,
  - `precedence_risks`,
  - `runtime_precedence`,
  - `execution_requirement`.

### Exact Allowlist Summary

The exact allowlist remains limited to:

- Epic 4 branch push and dry-run push commands.
- Epic 4 PR creation from `epic/epic-4-agent-harness` to `main` in `Vescik/makdolan-mvp`.
- Read-only PR view/check commands for `Vescik/makdolan-mvp`.
- The three approved RAL-5 workflow command shapes:
  - `final-epic-certification.yml`,
  - `store-final-release-certificate.yml`,
  - `create-github-release.yml`.

Workflow command shapes remain subject to RAL-5 gate verification before execution. Static command shape allowlisting does not by itself authorize workflow dispatch.

### Remaining Limitations

The prefix-rule model cannot safely encode these broad prompt rules without overriding exact approved commands:

- `git push`,
- `git push origin`,
- `gh pr create`,
- generic `gh workflow run <non-approved-workflow>`.

The command-policy checker now reports these as `unmatched_dangerous_cases` with `ENVIRONMENT_LIMITATION` classification and `precedence_risks`. Staged execution must prove runtime defaults deny those command families, or stop with:

```text
ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION
```

### Current Proof Result

Current command-policy proof is local/static only:

- command-policy script verdict: `PASS_WITH_WARNINGS`,
- blockers: 0,
- broad allows: 0,
- runtime precedence: `not_proven`,
- remote execution allowed by static checker: `false`.

### Hardening Validation Results

| Command | Result |
| --- | --- |
| `node --check scripts/check-release-command-policy.mjs` | PASS |
| `node scripts/check-release-command-policy.mjs --json` | PASS with warnings; 0 blockers, 0 broad allows, 4 environment-limited unmatched dangerous cases, runtime precedence not proven. |
| `node --check scripts/check-github-only-release-command-policy.mjs` | PASS |
| `node scripts/check-github-only-release-command-policy.mjs --json` | PASS with warnings; legacy entrypoint uses the same implementation. |
| JSON parse for both GitHub-only evidence schemas | PASS |
| `npm run brain:health` | PASS |
| `npm run brain:index` | PASS |
| `git diff --check` | PASS |
| `node scripts/check-release-candidate-preflight.mjs --epic epic-4 --json` | PASS with implementation-time warnings; 0 blockers. |
| `node scripts/build-release-candidate-packet.mjs --epic epic-4 --json` | PASS with implementation-time warnings; 0 blockers. |
| `node scripts/plan-ral3-pr-lifecycle.mjs --epic epic-4 --json` | PASS dry-run with implementation-time warnings; 0 blockers. |
| `node scripts/check-ral4-merge-eligibility.mjs --epic epic-4 --json` | Command PASS; expected `not_eligible` because no PR/check evidence exists. |
| `node scripts/check-ral6-deployment-readiness.mjs --epic epic-4 --json` | Command PASS; expected blocked deployment readiness because RAL-6 infrastructure is deferred. |

## Confirmation

- No push.
- No PR create or edit.
- No merge.
- No workflow dispatch.
- No GitHub Release.
- No deploy.
- No secret access.
- No branch protection change.
- No RAL-6 activation.
