# Subagent Review Levels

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

This model defines how much review is required before subagent output can influence local acceptance, checker decisions, memory, or phase status.

## Review Levels

| Level | Name | Use when | Required reviewer | Allows | Does not allow |
| --- | --- | --- | --- | --- | --- |
| `R0` | `no-review` | Trivial non-material note that does not affect decisions. | Main agent discretion. | Ignore or note. | Acceptance, source claims, validation claims. |
| `R1` | `main-agent-review` | Read-only discovery, planning, or validation evidence that affects local work. | Main agent. | Use after direct source inspection. | Checker PASS, certification, publication. |
| `R2` | `checker-review` | Bounded-write work, acceptance findings, validation gate findings, or blocker/warning decisions. | Checker or main agent acting as Checker. | Local checker evidence. | Certificate, PR, merge, release approval by itself. |
| `R3` | `maintainer-review` | Memory, index, lifecycle, source classification, governance consistency, or epic workspace state. | Maintainer or main agent acting as Maintainer. | Durable context update after validation. | Source-of-truth promotion without authority. |
| `R4` | `human-or-owner-review` | Security/privacy, release-sensitive, publication, product scope, source conflict, or restricted operation implications. | Human owner, source owner, security owner, release owner, or explicitly assigned role. | Owner decision or accepted deferral. | Automatic approval or bypass. |
| `R5` | `blocked` | P0/P1 issue, hard limit, secret exposure, stale certificate, failed required validation, source conflict, or scope expansion. | Required owner after stop. | Stop and record blocker. | Continuing local acceptance. |

## Review Escalation

Escalate review level when:

- A subagent reports a blocker.
- Direct source evidence conflicts with subagent output.
- A finding affects source authority, validation sufficiency, security, privacy, release, publication, certification, or future-phase scope.
- A subagent recommends changes outside its assigned scope.
- A subagent recommends remote services, MCP, embeddings, vector DB, dependencies, CI/release changes, deployment, worktrees, automatic PRs, schedules, background scans, or autonomous SDLC behavior.

## Review Closure

A review is closed only when:

- The reviewer role is named.
- Evidence is recorded.
- Blockers are fixed, accepted as out of scope, or moved to blocked state.
- Warnings have follow-up and do not undermine current local scope.
- Readiness language remains local-only.
