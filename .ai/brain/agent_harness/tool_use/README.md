# Agent Harness Tool Use

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-tool-use-readme` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Navigation entrypoint for Epic 4 Phase 03 tool-use permission contracts. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This directory defines conservative, local-first tool-use permissions for Makdolan Agent Harness roles.

These documents do not implement tools, automation, remote services, MCP, embeddings, vector databases, scheduling, background scans, worktree orchestration, automatic PR creation, deployment, release, or autonomous SDLC behavior.

## Documents

| Document | Purpose |
| --- | --- |
| `permission_matrix.md` | Defines allowed, caution, restricted, and forbidden operation categories by role. |
| `subagent_usage_rules.md` | Defines local subagent usage rules aligned with the Makdolan build-loop subagent policy and Phase 05.5 delegation contracts. |

Related Phase 05.5 contracts live under `.ai/brain/agent_harness/subagents/` and define subagent categories, capability levels, delegation packets, output contracts, review levels, chain policy, and escalation rules.

## Shared Boundary

Tool-use permissions must preserve source-of-truth protections, direct source inspection, Epic 3 generated/advisory boundaries, unresolved contradictions and gaps, local-validation limits, Epic 5 automation deferral, and Epic 7 scale-feature deferral.
