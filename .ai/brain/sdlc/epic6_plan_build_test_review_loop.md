# Epic 6 Plan-Build-Test-Review Loop

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-plan-build-test-review-loop` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the local Plan-Build-Test-Review sequence inside Autonomous SDLC Loop v1. |
| domain | AI Brain autonomous SDLC |
| epic | `epic-6` |
| phase | `phase-10-autonomous-sdlc-loop-v1` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The Plan-Build-Test-Review loop is the executable logic model for local implementation work. It is intentionally bounded and audit-first.

## Source Evidence

This model is derived from `epic6_autonomous_sdlc_loop_v1.md`, `epic6_authority_levels.md`, `epic6_sdlc_loop_stop_conditions.md`, `epic6_developer_agents_v1.md`, `epic6_creator_agents_v1.md`, `epic6_knowledge_update_loop.md`, `epic6_retrieval_policy.md`, Checker Gate B, the Phase 08 Secrets Broker governance artifacts, and the Phase 10 prompt. Gate B passed with warnings and the Secrets Broker is governance-only, so remote/secret-capable loop behavior remains blocked without named approvals and broker grants.

## Sequence

| Step | Required behavior | Stop condition |
| --- | --- | --- |
| Plan | Produce task classification, source list, authority decision, file scope, validation plan, risk review, and rollback plan. | Missing authority, missing source evidence, unclear file scope, or hidden risk. |
| Build | Apply only approved local writes, preserving existing style and scope. | Write outside allowlist, secret/private data, workflow/release mutation, or unapproved dependency change. |
| Test | Run selected local validation commands and record command/result/key output. | Failed required validation, secret output, destructive side effect, or hidden skipped test. |
| Review | Produce review packet, unresolved risks, validation evidence, and follow-up. | Missing Checker/human review where required or unresolved P0/P1 issue. |

## Delegation Decision Requirement

Every non-trivial Plan stage must include the Epic 6 Discover-to-Plan delegation decision: task classification, subagent need status, selected and rejected subagents, capability lanes, authority level, invocation mode, child subagent allowance, audit path, stop conditions, and reviewer requirement.

## Plan Requirements

Every loop plan must include:

- Objective.
- Task type and complexity.
- Affected domains.
- Authority level for each stage.
- Subagents recommended or used.
- Child agents considered.
- Files to read and write.
- Validation commands.
- Repair iteration budget.
- Stop conditions.
- Rollback/disable path.
- Review requirement.

## Build Requirements

Build may write only:

- Approved AI Brain artifacts under `L2`.
- Approved source/test/docs/scripts/config paths under `L3`.
- Approved generated artifacts only through deterministic local tools.

Build must not:

- Delete or weaken tests to pass.
- Modify CI workflows to bypass failure.
- Add dependencies without approval.
- Use network/MCP/API/remote services/secrets without authority.
- Create PRs, deploy, merge, publish, release, or create GitHub Releases.

## Test Requirements

Validation command policy:

- Select the smallest command set that covers the change.
- Escalate to full confidence for governance, SDLC, automation, source, validation, or release-sensitive work.
- Record command, result, key output, skipped reason if any, and follow-up.
- Stop on failure unless repair is in scope and iteration budget remains.

Allowed validation examples by project convention:

- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build:web`
- `bash scripts/diff-gate.sh`

Forbidden validation behavior:

- Installing packages from network without approval.
- Modifying CI workflows to pass validation.
- Deleting tests.
- Weakening assertions.
- Skipping failing tests without documented approval.
- Hiding failures in final or audit packets.

## Review Requirements

Review output must include:

- Diff summary.
- Validation evidence.
- Residual risks.
- Stop conditions checked.
- Rollback notes.
- Knowledge update decision.
- Whether Checker, Maintainer/Governance, security, release, or human approval is required.
