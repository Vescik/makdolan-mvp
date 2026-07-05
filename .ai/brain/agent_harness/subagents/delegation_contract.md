# Delegation Contract

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05.5 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-5 |

## Purpose

This contract defines how the main agent may delegate local work to subagents during approved build-loop, checker-gate, validation-gate, full-gate, phase implementation, phase checker, and local certification-preparation tasks.

Delegation is assistance. It is not automation activation, autonomous SDLC behavior, orchestration, publication approval, release approval, or source-of-truth authority.

## Delegation Preconditions

Delegation is allowed only when all conditions are true:

1. The user has authorized the current phase, goal, gate, or checker task.
2. The delegated task stays inside the current phase or gate.
3. The delegated task has a category and capability level from this directory.
4. The delegated task has an explicit allowed scope and forbidden scope.
5. The task excludes secrets, `.env.local`, credentials, private data, payment data, production data, destructive operations, remote services, external APIs, MCP, embeddings, vector DB, deployment, release, publication, worktree orchestration, automatic PRs, scheduled agents, background scans, and autonomous SDLC behavior.
6. The main agent remains accountable for source inspection, result integration, validation, reporting, and final decision.

For Phase 05.6 dynamic subagent profiles, a valid dynamic proposal must exist before the main agent creates any concrete delegation packet or prompt. The proposal controls the temporary profile ID, capability gap, scope, hard limits, expiry, review requirement, and promotion path.

## Required Delegation Packet

Before delegating, the main agent must define:

- Delegation ID.
- Current epic and phase.
- Build-loop mode.
- Delegating role.
- Subagent category.
- Capability level.
- Objective.
- Allowed scope.
- Forbidden scope.
- Owned files, when writes are allowed.
- Forbidden files.
- Required source reads.
- Generated/advisory handling requirements.
- Stop conditions.
- Expected output contract.
- Review level.
- Validation permission.
- Chain-of-delegation rule.
- Security/privacy constraints.
- Expiration or completion condition.

The JSON shape is defined in `delegation_packet.schema.json`.

Dynamic profiles do not change the registered category enum in `delegation_packet.schema.json` by themselves. When a callable tool or delegation packet requires a registered category, the main agent must use the closest safe carrier category and preserve the dynamic profile proposal as the controlling evidence. Permanent category additions require Checker review and Maintainer/Governance acceptance.

## Delegation Lifecycle

| State | Meaning | Exit condition |
| --- | --- | --- |
| `delegation_defined` | Packet exists with scope, capability, and expected output. | Subagent may begin if hard limits are satisfied. |
| `subagent_working` | Subagent is reading, validating, reviewing, or editing within allowed scope. | Subagent returns output or hits a stop condition. |
| `subagent_output_ready` | Output includes findings, evidence, blockers, warnings, commands, and changed files if any. | Main agent reviews direct evidence. |
| `main_agent_review` | Main agent checks source evidence, diff, commands, and hard limits. | Accept, reject, request follow-up, or escalate. |
| `integrated` | Accepted subagent output is integrated into main work and final report. | Local task continues. |
| `rejected` | Output is incorrect, out of scope, stale, unsupported, or unsafe. | Do not use findings except as a warning. |
| `blocked` | Stop condition prevents continuation. | Resume only after unblock evidence or approval. |

## Main Agent Responsibilities

The main agent must:

- Choose the smallest useful delegation.
- Avoid duplicate delegation when local work is faster or safer.
- Give subagents enough source context without exposing restricted data.
- Preserve disjoint write sets for `L3-bounded-write` work.
- Inspect direct source evidence before accepting subagent claims.
- Reconcile subagent findings against canonical governance and active epic workspace state.
- Record subagent usage in handoff/final report when material.
- Stop when subagent output reports P0/P1 findings, source conflicts, secret exposure, stale certificate risk, unsafe automation, or restricted scope needs.

## Subagent Responsibilities

Subagents must:

- Stay inside assigned scope.
- Report files inspected.
- Report files changed, if any.
- Preserve source class and generated/advisory boundaries.
- Preserve contradictions, gaps, stale evidence, weak evidence, blocked evidence, missing metadata, and missing owners.
- Separate blockers and warnings.
- Stop rather than continue on hard limits.
- Avoid readiness overclaims.

## Bounded Write Rules

`L3-bounded-write` delegation is allowed only when:

- The current goal permits implementation.
- Owned files are listed explicitly.
- Owned files are disjoint from other active delegated write sets.
- The subagent is told that other work may be present and must not revert unrelated changes.
- The subagent reports every changed file.
- The main agent reviews and integrates the diff before acceptance.

## Forbidden Delegation

Do not delegate:

- Secrets or restricted data handling.
- Production data work.
- Release, deployment, push, PR, merge, or branch-protection actions.
- Dependency, CI, migration, destructive, or credential changes.
- Autonomous workflows, scheduled agents, background scans, worktree orchestration, automatic PRs, remote services, external APIs, MCP, embeddings, vector DB, or Epic 5 automation.
- Resolution of source-of-truth contradictions without owner evidence.
- Dynamic profile use without a completed proposal, expiry, Checker review requirement, and inherited hard limits.

## Readiness Boundary

Delegation can support local evidence only. It cannot certify a phase, approve publication, approve merge, approve deployment, approve final release, approve GitHub Release creation, or activate Epic 5 automation.
