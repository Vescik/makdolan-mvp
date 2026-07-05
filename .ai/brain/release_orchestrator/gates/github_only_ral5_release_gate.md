# GitHub-Only RAL-5 Release Gate

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-github-only-ral5-release-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines staged gates for GitHub-only release through RAL-5. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## RAL-3 Gate

Pass requires:

- clean worktree,
- current phase certificates for all expected phases,
- release candidate preflight has zero blockers,
- release candidate packet has zero blockers,
- RAL-3 PR lifecycle plan passes,
- command-policy checker passes,
- runtime precedence proof succeeds with safe non-mutating/read-only commands,
- remote action logging is available.

## RAL-4 Gate

Pass requires:

- exact PR identity,
- source branch `epic/epic-4-agent-harness`,
- target branch `main`,
- required checks pass,
- branch protection/review requirements are verified and satisfied,
- RAL-4 merge eligibility checker proves PASS,
- merge command is exact and cannot target arbitrary PRs.

## RAL-5 Final Certification Gate

Pass requires:

- Epic 4 is merged to `main`,
- main branch state is verified,
- docs, release notes, rollback notes, and phase certificates exist on `main`,
- no blocker remains,
- only `final-epic-certification.yml` is dispatched.

## RAL-5 Certificate Storage Gate

Pass requires:

- final certification workflow succeeded,
- final certification artifact exists,
- verdict is `PASS`,
- `release_allowed=true`,
- storage uses only the approved certificate storage workflow/path.

## RAL-5 GitHub Release Gate

Pass requires:

- `docs/epics/epic-4/certificates/final-release-certificate.json` exists on `main`,
- certificate verdict is `PASS`,
- `release_allowed=true`,
- blockers are empty,
- release notes and rollback notes exist,
- target tag/version does not already exist,
- only `create-github-release.yml` is dispatched.

## RAL-6 Blocked Gate

Deployment, native release, production release, provider mutation, production data access, monitoring activation, and incident response automation are blocked until separate RAL-6 contracts and gates are implemented and certified.

## Hard Stop Conditions

- command-policy checker fails,
- runtime precedence is unproven,
- arbitrary remote write would be possible,
- exact PR identity is missing for PR update or merge,
- branch protection or checks cannot be verified,
- final certificate is missing for GitHub Release,
- deployment/native/production action is requested,
- secret access would be required.
