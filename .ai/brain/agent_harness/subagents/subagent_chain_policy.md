# Subagent Chain Policy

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

This policy prevents expanded subagent use from becoming autonomous orchestration.

## Default Rule

Subagents must not spawn, command, schedule, continue, or coordinate other subagents.

In Epic 4, only the main agent may initiate a subagent delegation, and every delegation must be explicit, local, bounded, phase-scoped, and reported.

Phase 05.6 dynamic subagent creation does not weaken this rule. A dynamic profile may be proposed only by the main agent during discovery or discovery follow-up. Dynamic profiles must not create child profiles, spawn other subagents, continue loops, maintain queues, or coordinate follow-up work.

## Allowed Follow-Up Recommendation

A subagent may recommend follow-up delegation when:

- The recommendation stays inside the current phase or gate.
- The recommendation names the category, capability level, reason, allowed scope, and forbidden scope.
- The recommendation does not require secrets, restricted data, network, remote services, MCP, embeddings, vector DB, deployment, release, worktrees, automatic PRs, scheduling, background scans, or autonomous SDLC behavior.

The recommendation is advisory only. The main agent must decide whether to create a new delegation packet.

## Prohibited Chaining

Subagents must not:

- Create child agents.
- Create child dynamic profiles.
- Assign work to another subagent.
- Continue a loop without main-agent review.
- Maintain queues.
- Retry in the background.
- Schedule future work.
- Orchestrate worktrees.
- Coordinate automatic PR creation.
- Treat a handoff to another subagent as accepted scope.

## Main-Agent Chain Controls

When follow-up delegation is useful, the main agent must:

1. Review the recommending subagent output.
2. Inspect direct source evidence for the need.
3. Create a new delegation packet.
4. Assign a category and capability level.
5. Record the new delegation in the final report or handoff when material.

## Stop Conditions

Any attempt to create a persistent chain, unattended loop, background monitor, worktree coordinator, or automatic PR flow is a hard stop and must be deferred to Epic 5 or later explicit approval.
