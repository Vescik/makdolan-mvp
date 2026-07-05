# Agent Harness Escalation

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-IMPLEMENT |

This directory defines local Agent Harness stop and escalation contracts. It does not run automation, schedule agents, orchestrate worktrees, create pull requests, call remote services, use MCP, create embeddings, use vector databases, deploy, release, or change product runtime behavior.

| File | Purpose |
| --- | --- |
| `stop_conditions.md` | Defines hard stops, soft stops, human review triggers, validation stops, stale certificate stops, and readiness overclaim stops. |
| `escalation_matrix.md` | Defines trigger, severity, required response, owner/reviewer role, unblock evidence, temporary action, prohibited action, handoff notation, and memory/update requirement by category. |

Shared rules:

- Direct source inspection remains required after generated or advisory output is used.
- Generated and advisory outputs remain non-canonical unless separately promoted through accepted source-of-truth governance.
- Contradictions, knowledge gaps, `TBD`, stale evidence, weak evidence, blocked evidence, unknowns, missing metadata, and missing owner fields must remain visible.
- Local validation can support local task or phase evidence only. It is not production readiness, public readiness, native readiness, PR readiness, merge readiness, final release readiness, or GitHub Release approval.
- Epic 4 defines readiness only. Epic 5 owns autonomous SDLC automation. Epic 7 owns MCP, embeddings, vector databases, remote integrations, and scale infrastructure.
