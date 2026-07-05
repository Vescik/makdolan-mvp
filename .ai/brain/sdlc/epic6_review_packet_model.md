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

## Review Outcomes

| Outcome | Meaning |
| --- | --- |
| `pass` | Evidence supports completion. |
| `pass-with-warnings` | Completion is acceptable with residual warnings. |
| `defer` | More evidence or owner decision needed. |
| `fail` | Required corrections are needed. |
| `blocked` | Stop condition or missing approval blocks progression. |
