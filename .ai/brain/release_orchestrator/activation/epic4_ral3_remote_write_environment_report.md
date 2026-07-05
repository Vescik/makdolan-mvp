# Epic 4 RAL-3 Remote Write Environment Report

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-ral3-remote-write-environment-report` |
| class | `generated` |
| status | `environment_requires_external_configuration` |
| date | 2026-07-05 |
| generated_by | Codex |
| source_prompt | `MIP-RO-RAL3-REMOTE-WRITE-ENVIRONMENT-CORRECTION-001` |
| authority | Diagnoses local execution-environment readiness for pre-authorized RAL-3 PR lifecycle remote writes. Does not authorize merge, final certification workflow dispatch, final certificate storage, GitHub Release, deployment, native release, production release, branch protection changes, or secret access. |

## Current Repository State

| Field | Value |
| --- | --- |
| branch | `epic/epic-4-agent-harness` |
| inspected_head | `457b625af9c10abbca74f02419c521c174fd9f12` |
| latest_commit | `457b625 Refresh Epic 4 publication correction certificates` |
| target_branch | `main` |
| primary_remote | `origin https://github.com/Vescik/makdolan-mvp.git` |
| legacy_remote | `legacy-makdolan https://github.com/Vescik/makdolan.git` |

The worktree contained two pre-existing untracked manual-publication bridge artifacts during this diagnosis:

- `.ai/brain/release_orchestrator/activation/epic4_manual_publication_bridge.md`
- `.ai/brain/release_orchestrator/activation/epic4_manual_publication_bridge_report.md`

Those files were not treated as part of the certified publication state and were not used as a target publication path.

## Command-Runner Blocker

Previous RAL-3 attempts stopped before process start on:

```text
git push -u origin epic/epic-4-agent-harness
```

with:

```text
approval required by policy, but AskForApproval is set to Never
```

The blocker is classified as:

```text
environment_policy_blocker
```

The Release Orchestrator RAL-3 policy allowed the action only after gates passed, but the local command runner still required a per-command approval prompt. Under `AskApproval=Never`, that prompt cannot be answered, so the command is rejected before reaching GitHub.

## Repo-Side Configuration Review

Inspected project-scoped Codex files:

- `.codex/config.toml`
- `.codex/README.md`
- `.codex/hooks.json`
- `.codex/rules/default.rules`
- `.ai/brain/loop-harness/permissions-policy.md`
- `.ai/brain/adapters/codex.md`

Findings:

- `.codex/config.toml` keeps conservative defaults: `sandbox_mode = "workspace-write"`, `approval_policy = "on-request"`, and network disabled for workspace-write sessions.
- `.codex/rules/default.rules` prompts before every `git push`.
- `.codex/hooks.json` contains prompt secret scanning and a stop reminder only; it does not perform remote writes.
- The release-orchestrator policies already define bounded RAL-3 unattended remote writes and default-deny hard limits.

## Repo-Side Correction Result

No repo-side command-rule change was made.

Reason:

- Replacing the broad `git push` prompt with a broad allow would weaken global safety.
- A branch-specific allow rule would be safe only if the command-rule engine is known to give a more-specific allow rule precedence over the existing broad `git push` prompt.
- That precedence could not be proven from repository-local documentation without attempting a remote-write command, which this task forbids.

Therefore the current repository can document the required environment, but it cannot prove or safely self-apply the needed command-runner exception while preserving all existing hard limits.

## Required External Runtime Configuration

To run `MIP-RO-RAL3-UNATTENDED-PR-EXECUTE-001` as the target flow, the Codex/runtime command policy must permit the exact pre-authorized RAL-3 PR lifecycle actions without interactive per-command approval.

Required properties:

1. Approval mode may be `AskApproval=Never`, but the command runner must not require approval for the exact approved RAL-3 commands.
2. The runner must not require `require_escalated` or any per-command approval path for the exact approved RAL-3 commands.
3. Network access to GitHub must be available for Git and GitHub CLI/API PR lifecycle calls.
4. The active GitHub credential must already exist in the environment; the agent must not read, print, create, rotate, or store secrets.
5. The project `git push` prompt must be bypassed only by a trusted, bounded RAL-3 command-policy profile or an equivalent runtime allowlist.
6. The allowlist must be narrower than general remote write permission.

Exact commands or mechanisms that may be allowed under the RAL-3 profile:

- `git push -u origin epic/epic-4-agent-harness`
- `git push origin epic/epic-4-agent-harness`
- GitHub CLI or approved GitHub API mechanism to open a PR from `epic/epic-4-agent-harness` to `main`.
- GitHub CLI or approved GitHub API mechanism to update the matching Epic 4 PR body.
- GitHub CLI or approved GitHub API mechanism to inspect the matching Epic 4 PR and its checks.

The allowlist must remain subject to local gates immediately before execution:

- Current branch is `epic/epic-4-agent-harness`.
- Target branch is `main`.
- Worktree is clean except for explicitly accepted release-orchestrator evidence state.
- Release candidate preflight has no blockers.
- Release candidate packet has no blockers.
- RAL-3 PR lifecycle plan has no blockers.
- Phase certificate checks pass for every expected Epic 4 phase.
- Remote action log exists and is writable before remote write.
- No stop condition is active.

## Allowed RAL-3 Remote Actions

If the runtime configuration above exists and all gates pass, RAL-3 remains limited to:

- Push source branch `epic/epic-4-agent-harness` to `origin`.
- Open the Epic 4 PR from `epic/epic-4-agent-harness` to `main`.
- Update the matching Epic 4 PR body.
- Monitor matching Epic 4 PR checks.
- Classify PR check failures.
- Repair CI failures within approved RAL-3 scope only.
- Push scoped repair commits after local validation and publication gates pass.

## Forbidden Actions

Still forbidden:

- Merge.
- Final certification workflow dispatch.
- Final certificate storage.
- Certificate storage PR merge.
- GitHub Release creation.
- Tag creation.
- Deployment.
- Production release.
- Native iOS or Android release.
- Secret access.
- `.env.local` inspection, printing, summarizing, copying, or persistence.
- Credential creation, rotation, storage, or exfiltration.
- Branch protection changes.
- Repository settings changes.
- Scheduled/background release automation.
- RAL-4, RAL-5, RAL-6, or RAL-7 behavior.

## Local Validation Results

| Command | Result | Notes |
| --- | --- | --- |
| `node scripts/check-release-candidate-preflight.mjs --epic epic-4 --json` | PASS with warnings | 8 expected phases, 8 certificates, 0 blockers, dirty-worktree warning from local report artifacts, final certificate absent as expected, and `remote_actions_performed=false`. |
| `node scripts/build-release-candidate-packet.mjs --epic epic-4 --json` | PASS with warnings | Packet generated from local evidence, 0 blockers, dirty-worktree warning, final certificate absent as expected, and no remote actions allowed. |
| `node scripts/plan-ral3-pr-lifecycle.mjs --epic epic-4 --json` | PASS with warnings | `dry_run=true`, `dry_run_pass`, 0 blockers, dirty-worktree warning, final certificate absent as expected, and `remote_actions_executed=false`. |
| `npm run brain:health` | PASS | 0 errors and 0 warnings. |
| `npm run brain:index` | PASS | Indexed 687 files across 117 directories. Generated index changes were not promoted as release evidence because they also cataloged pre-existing untracked manual bridge artifacts. |
| `git diff --check` | PASS | No whitespace errors. |

## Decision

```text
ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION
```

The release-orchestrator policy layer is prepared for bounded RAL-3 unattended PR lifecycle actions, but the current repo-local command rule still prompts on `git push`, and no repository-local evidence proves that a narrower allow rule can safely override that prompt under `AskApproval=Never`.

## Next Step

Configure the Codex/runtime command policy so the exact RAL-3 PR lifecycle commands listed above are allowed without per-command approval, while all merge, final certification, certificate storage, GitHub Release, deploy, secret, branch-protection, and RAL-4+ actions remain blocked. Then rerun:

```text
MIP-RO-RAL3-UNATTENDED-PR-EXECUTE-001
```

Do not use the manual publication bridge as the target flow.
