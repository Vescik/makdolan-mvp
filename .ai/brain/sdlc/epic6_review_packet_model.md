# Epic 6 Review Packet Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-review-packet-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines review packet requirements for Autonomous SDLC Loop output. |
| domain | AI Brain autonomous SDLC |
| epic | `epic-6` |
| phase | `phase-10-autonomous-sdlc-loop-v1` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Review packets give Checker, Maintainer/Governance, human, security, or release reviewers enough evidence to accept, warn, defer, fail, or block loop output.

## Source Evidence

This model is derived from `epic6_autonomous_sdlc_loop_v1.md`, `epic6_sdlc_loop_audit_packet.md`, `epic6_sdlc_loop_stop_conditions.md`, the maker-checker policy, and the Phase 10 prompt.

## Required Sections

- Review packet ID.
- Task summary.
- Loop mode and authority level.
- Source files inspected.
- Files changed.
- Diff summary.
- Validation evidence.
- Subagents used or recommended.
- Retrieval use.
- Knowledge update decision.
- Risk review.
- Stop conditions checked.
- Rollback path.
- Open warnings.
- Blockers.
- Required reviewer decision.

Review packets for loop work must also state whether Checker Gate B, Secrets Broker, MCP/API, retrieval, multi-repo, PR/update, deployment, or release lanes were used, blocked, or deferred.

## Review Outcomes

| Outcome | Meaning |
| --- | --- |
| `pass` | Evidence supports completion. |
| `pass-with-warnings` | Completion is acceptable with residual warnings. |
| `defer` | More evidence or owner decision needed. |
| `fail` | Required corrections are needed. |
| `blocked` | Stop condition or missing approval blocks progression. |
