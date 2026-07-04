# Agent Harness Subagents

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

This directory defines expanded but bounded local subagent capability and delegation contracts for Makdolan build-loop, checker-gate, validation-gate, full-gate, and local certification-preparation tasks.

These contracts improve local delegation. They do not create autonomous SDLC behavior, scheduled agents, background scans, worktree orchestration, automatic pull requests, remote services, external APIs, MCP, embeddings, vector databases, deployment automation, release automation, or product runtime behavior.

## Files

| File | Purpose |
| --- | --- |
| `subagent_registry.md` | Defines local subagent categories, role fit, and default capability limits. |
| `subagent_capability_matrix.md` | Defines capability levels from read-only advisory work through restricted/forbidden operations. |
| `delegation_contract.md` | Defines when and how the main agent may delegate within a phase or gate. |
| `delegation_packet.schema.json` | Machine-readable schema for local delegation packets. |
| `subagent_output_contract.md` | Defines required output shape for subagent results. |
| `subagent_review_levels.md` | Defines review levels for accepting or escalating subagent output. |
| `subagent_chain_policy.md` | Defines the no-autonomous-chain rule and main-agent-controlled follow-up delegation. |
| `subagent_escalation_rules.md` | Maps subagent findings to Phase 05 stop conditions and escalation behavior. |
| `subagent_examples.md` | Provides inactive local examples of valid delegation packets and outputs. |
| `dynamic_subagent_policy.md` | Defines temporary phase-local dynamic subagent profile creation for real capability gaps. |
| `dynamic_subagent_proposal.schema.json` | Machine-readable schema for dynamic subagent profile proposals. |
| `dynamic_subagent_examples.md` | Provides inactive examples of safe and forbidden dynamic subagent proposals. |

## Shared Rules

- Delegation is phase-scoped and gate-scoped.
- The main agent remains accountable for source inspection, integration, validation, and final reporting.
- Subagent output is advisory until accepted through direct source inspection.
- Generated, advisory, memory, search, context, impact, review, and subagent outputs do not override canonical sources.
- Contradictions, knowledge gaps, `TBD`, stale evidence, weak evidence, blocked evidence, unknowns, missing metadata, and missing owners must remain visible.
- Local validation does not prove PR, merge, production, public, native, final release, or GitHub Release readiness.
- Epic 5 owns future autonomous SDLC automation.
- Epic 7 owns MCP, embeddings, vector databases, remote integrations, and scale infrastructure.
- Dynamic subagent profiles are temporary, phase-local, proposal-gated, Checker-reviewed, and expire by default at the end of the current phase.

## Relationship To Existing Contracts

Phase 05.5 extends:

- `.ai/brain/governance/build-loop-subagent-policy.md`
- `.ai/brain/agent_harness/tool_use/subagent_usage_rules.md`
- `.ai/brain/agent_harness/tool_use/permission_matrix.md`
- `.ai/brain/agent_harness/loops/maker_checker_loop.md`
- `.ai/brain/agent_harness/loops/validation_loop.md`
- `.ai/brain/agent_harness/loops/acceptance_gate.md`
- `.ai/brain/agent_harness/escalation/stop_conditions.md`
- `.ai/brain/agent_harness/orchestration/automation_boundary.md`

If these contracts conflict, the stricter stop condition or hard limit wins.

Phase 05.6 adds dynamic subagent creation policy on top of Phase 05.5. Dynamic profiles do not become registered categories or permanent agents unless Checker review and Maintainer/Governance acceptance explicitly promote them through the registry and matching contract updates.
