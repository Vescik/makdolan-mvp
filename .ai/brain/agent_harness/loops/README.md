# Agent Harness Loops

Metadata:

| Field | Value |
| --- | --- |
| id | `agent-harness-loops-readme` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Navigation entrypoint for Epic 4 Phase 04 Maker/Checker, handoff, validation, and acceptance gate contracts. |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This folder defines local Agent Harness loop contracts for Maker/Checker review, handoff packets, validation evidence, and acceptance gates.

These contracts are local SDLC guidance only. They do not create product runtime AI, autonomous orchestration, scheduled/background agents, automatic pull requests, remote service calls, MCP usage, embeddings, vector databases, deployment authority, merge authority, or release authority.

## Files

| File | Purpose |
| --- | --- |
| `maker_checker_loop.md` | Defines local Maker/Checker states, responsibilities, transitions, blocker handling, rework, human review triggers, and source-of-truth protections. |
| `handoff_packet_contract.md` | Defines when a handoff packet is required and what evidence it must carry. |
| `handoff_packet.schema.json` | Machine-readable schema for handoff packets. |
| `validation_loop.md` | Defines validation profiles, evidence format, command result states, skipped check handling, and expected failure handling. |
| `acceptance_gate.md` | Defines local task, phase, checker, publication, merge, release, and GitHub Release readiness language and gates. |

## Shared Rules

- Direct source inspection is required after any generated Epic 3 output before implementation, approval, publication, release, or source-of-truth claims.
- Generated, advisory, memory, template, adapter, and archive artifacts do not override canonical source, source code, tests, active governance, or active epic workspace evidence.
- Contradictions, gaps, `TBD`, stale evidence, weak evidence, blocked evidence, low-confidence evidence, unknowns, and missing metadata must stay visible.
- `safe_to_proceed=false`, `human_review_required=true`, blocking findings, missing required validation, stale certificates, and scope contradictions stop acceptance until resolved or explicitly approved by the right owner.
- Local validation can support local acceptance only. It is not production readiness, public readiness, native release readiness, PR readiness, merge readiness, final release readiness, or GitHub Release approval.
