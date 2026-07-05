# RAL-3 Autonomous PR Lifecycle Loop

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral3-autonomous-pr-lifecycle-loop` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the future RAL-3 PR lifecycle loop and Phase 04 dry-run boundary. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-04-IMPLEMENT` |

## Loop

1. Read release goal contract and approval profile.
2. Confirm autonomy level is exactly `RAL-3` or a later level that explicitly includes RAL-3 PR lifecycle actions.
3. Build the release candidate packet from local evidence.
4. Evaluate the RAL-3 PR lifecycle gate.
5. Draft the PR body from packet evidence.
6. Plan remote action log entries.
7. If future execution is approved, push the certified epic branch.
8. Open or update the PR.
9. Monitor PR CI and remote Codex gates.
10. If CI fails inside approved scope, enter the RAL-3 CI repair loop.
11. Repeat CI monitoring until checks pass, a stop condition is met, or approval expires.
12. Report PR readiness state while preserving merge and release boundaries.

## Phase 04 Dry-Run Behavior

Phase 04 stops after step 6. It must not push, open/update PRs, monitor live CI, repair live CI, merge, dispatch workflows, create releases, deploy, or access secrets.

## Planned Action Statuses

| Status | Meaning |
| --- | --- |
| `planned` | Action may be eligible in a future approved RAL-3 execution. |
| `required_before_execution` | Evidence or approval is required before future execution. |
| `forbidden` | Action exceeds RAL-3 or violates policy. |
| `blocked` | Current evidence prevents even a future execution plan. |

## Required Evidence

- Release candidate packet.
- Phase certificate matrix.
- Local validation summary.
- Release notes summary.
- Rollback summary.
- Risk summary.
- Readiness boundaries.
- Approval requirements.
- Stop conditions.
- Remote action logging requirements.

## Completion Criteria

The future RAL-3 loop may complete with:

- PR opened or updated and all required PR checks green.
- PR updated after scoped CI repair and all required PR checks green.
- Stop report created because a stop condition occurred.

Completion never means merge, final certification, GitHub Release, deployment, native release, production release, or public release readiness.
