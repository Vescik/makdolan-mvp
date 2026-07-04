# Agent Harness Roles

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-roles-readme` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Navigation entrypoint for Epic 4 Phase 03 Agent Harness role contracts. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This directory defines local SDLC role contracts for Makdolan agent work. Role contracts depend on the Phase 02 goal contract and Epic 3 context intake contracts. They do not create product runtime behavior, autonomous SDLC behavior, scheduled work, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, or vector databases.

## Role Contracts

| Role | Contract | Primary purpose |
| --- | --- | --- |
| Maker Agent | `maker_agent.md` | Implements approved phase-scoped work with source evidence and validation. |
| Checker Agent | `checker_agent.md` | Reviews diffs/artifacts and returns PASS, CONDITIONAL PASS, or FAIL. |
| Maintainer Agent | `maintainer_agent.md` | Maintains memory, indexes, lifecycle status, and governance hygiene. |
| Planner Agent | `planner_agent.md` | Produces source-grounded implementation plans and validation matrices. |
| Reviewer Agent | `reviewer_agent.md` | Performs independent correctness, platform, testing, security, release, and accessibility review. |
| Orchestrator Placeholder | `orchestrator_placeholder.md` | Records future Epic 5 prerequisites only; it has no execution authority in Epic 4. |

## Shared Requirements

All roles must:

- Start from an approved goal contract for non-trivial work.
- Use Epic 3 context intake when required by `.ai/brain/agent_harness/contracts/context_intake_contract.md`.
- Treat generated Epic 3 output as advisory until direct source inspection confirms the underlying evidence.
- Preserve source class, authority, confidence, freshness, domain, owner role, validation status, lifecycle status, generation metadata, contradictions, gaps, `TBD`, stale, weak, blocked, and unknown markers.
- Keep local validation separate from PR, merge, native, production, public, final release, and GitHub Release readiness.
- Preserve Epic 5 automation and Epic 7 scale-feature deferrals.

When roles use local subagents, they must follow `.ai/brain/agent_harness/subagents/` contracts. Subagent output remains advisory until the responsible Maker, Checker, Maintainer, Planner, or Reviewer inspects direct source evidence and accepts the finding inside the current phase or gate.
