# GitHub-Only RAL-5 Release Policy

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-github-only-ral5-release-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the policy boundary for GitHub-only autonomous release through RAL-5. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Scope

GitHub-only autonomous release means a governed path through repository publication, pull request lifecycle, merge gate, final certification, final certificate storage, and GitHub Release creation.

It does not mean deployment, native store release, production release, provider mutation, production data access, branch protection changes, or secret access.

## RAL Stages

| Stage | Scope | Required gate |
| --- | --- | --- |
| RAL-3 | Push approved source branch, open/update matching PR, monitor checks, repair scoped CI failures. | RAL-3 PR lifecycle gate and active per-epic autonomy profile. |
| RAL-4 | Merge matching PR only after remote and local eligibility are proven. | RAL-4 merge eligibility PASS with exact PR identity. |
| RAL-5 final certification | Dispatch the approved final certification workflow after merge to `main`. | Final certification dispatch gate. |
| RAL-5 certificate storage | Store final certificate through the approved storage workflow/path. | Final certification artifact PASS and `release_allowed=true`. |
| RAL-5 GitHub Release | Create GitHub Release through the approved workflow after final certificate exists on `main`. | GitHub Release gate. |
| RAL-6 | Deployment, native release, production release. | Blocked until separate deployment track is implemented and certified. |

## Exact Command Allowlist Concept

The command policy must use exact per-epic command forms. Broad generic release commands are not allowed. Future epics must add their own exact rules only after development is complete, phase certificates are current, release execution is explicitly confirmed, and runtime command-policy precedence is proven.

The default command policy must not allow:

- arbitrary `git push`,
- arbitrary PR edit,
- arbitrary PR merge,
- arbitrary workflow dispatch,
- direct GitHub Release CLI commands,
- direct GitHub API writes outside a separately approved profile,
- deployment or native release commands.

If a dynamic gate cannot be encoded in `.codex/rules/default.rules`, keep the command prompted or blocked until exact runtime evidence can be represented safely.

## Remote Action Logging Pattern

Every future remote action must follow this sequence:

1. Run the current local gate for the target RAL stage.
2. Append a pre-action remote-action log entry.
3. Execute only the exact allowed command.
4. Verify the remote state with read-only checks.
5. Append a post-action log entry with result, blockers, warnings, and next step.
6. Stop if command-policy precedence, gate state, remote state, or verification is ambiguous.

## Hard Limits

- No wrapper bypasses.
- No secret value access.
- No `.env.local` inspection or printing.
- No branch protection changes.
- No repository settings changes.
- No RAL-6 deployment/native/production action.
- No readiness claim beyond the lifecycle stage whose evidence has actually passed.
