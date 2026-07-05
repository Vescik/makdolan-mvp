# Agent Harness Orchestration Readiness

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

This directory defines non-executing readiness requirements for future orchestration. It is intentionally not an automation runner.

| File | Purpose |
| --- | --- |
| `orchestration_readiness_contract.md` | Defines prerequisites for future scheduled agents, background scans, worktree orchestration, automatic PR creation, and automation gates. |
| `epic5_handoff_requirements.md` | Defines what Phase 06 must include in the final Epic 5 handoff requirements without creating the final handoff packet. |
| `automation_boundary.md` | Defines what Epic 4 may document, what Epic 4 must not execute, what Epic 5 owns, and what Epic 7 owns. |

Boundary:

- Epic 4 defines readiness only.
- Epic 4 does not execute orchestration.
- Epic 5 owns autonomous SDLC automation.
- Epic 7 owns MCP, embeddings, vector databases, remote integrations, and scale infrastructure.
