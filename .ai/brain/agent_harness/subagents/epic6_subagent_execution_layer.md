# Epic 6 Subagent Execution Layer

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-subagent-execution-layer` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the Epic 6 broad subagent execution-layer architecture, routing flow, factory model, audit requirements, and runtime boundaries. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This document defines the Broad Subagent Execution Layer for Epic 6. It prepares the model where the Codex main agent can select, summon, and create task-specific subagents without requiring explicit user subagent instructions in every prompt.

This phase creates architecture, policy, and schema scaffolding only. It does not activate uncontrolled autonomous execution, runtime subagent invocation, background behavior, external APIs, MCP, embeddings, vector DB, remote retrieval, secrets access, private or production data access, automatic PR behavior, workflow mutation, deployment, release, publication, merge, or GitHub Release creation.

## Source Files Inspected

| Source | Status | Use |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | `inspected` | Epic 6 mission, implementation tracks, authority ladder, and recursive delegation baseline. |
| `.ai/brain/agent_harness/autonomy/epic6_aggressive_autonomy_start_record.md` | `inspected` | Phase 01 promoted scope and active non-negotiable limits. |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | `inspected` | Authority invariants, approval rules, audit requirements, and emergency stop posture. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | `inspected` | `L0` through `L12` authority model and approval boundaries. |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | `inspected` | Max depth, count, budget, inheritance, and child-delegation controls. |
| `.ai/brain/agent_harness/autonomy/epic6_stop_and_kill_switch_model.md` | `inspected` | Stop, kill switch, disable, rollback, and fake approval handling. |
| `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` | `inspected` | Epic 5 registry, capability map, routing, merge, audit, and delegation readiness baseline. |
| `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md` | `inspected` | Reliability concerns, runtime states, promotion path, and automatic invocation preconditions. |
| `.ai/brain/agent_harness/subagents/*` | `inspected` | Existing local subagent registry, capability matrix, delegation contract, output contract, dynamic profile policy, and no-chain policy. |

## Execution Layer Definition

The Broad Subagent Execution Layer is the governance and local harness contract that decides when a task may be split into specialized subagent work, which subagent profile may handle it, what authority level applies, how child subagent requests are bounded, how outputs are merged, and how the full delegation path is audited.

The layer has five parts:

| Part | Artifact | Responsibility |
| --- | --- | --- |
| Delegation controller | This file | Main-agent routing flow, authority checks, factory use, and final review. |
| Registry | `epic6_subagent_registry.md` and `registry.schema.json` | Permanent and task-specific subagent profile requirements. |
| Capability map | `epic6_dynamic_capability_map.md` | Task-to-subagent matching, prohibited triggers, and fallback behavior. |
| Lifecycle and budget | `epic6_subagent_lifecycle.md` and `epic6_delegation_budget_manager.md` | State transitions, expiry, cancellation, count/depth/budget controls. |
| Audit and merge | `epic6_subagent_audit_log_schema.md` and `epic6_subagent_output_merge_model.md` | Evidence logging, output validation, conflict resolution, and hallucinated-authority rejection. |

## Current Implementation Status

| Capability | Phase 03 status |
| --- | --- |
| Registry model | `defined` |
| Capability map | `defined` |
| Delegation request schema | `schema-scaffold-only` |
| Audit log schema | `schema-scaffold-only` |
| Runtime subagent invocation | `not-activated` |
| Automatic invocation | `not-activated` |
| Child subagent execution | `not-activated` |
| Background or scheduled behavior | `forbidden` |
| Network, MCP, embeddings, vector DB, remote retrieval, external APIs | `forbidden-in-phase-03` |
| Secrets, private data, production data | `forbidden-in-phase-03` |

## Main-Agent Delegation Flow

0. Discovery-to-Plan Subagent Need Assessment
   - Before finalizing any plan, the main agent must assess whether subagents are unnecessary, recommended, required, blocked by authority, or whether task-specific/child subagents should be considered.
   - This assessment is mandatory even when the user does not mention subagents.
   - The assessment may recommend or plan delegation at low authority, but actual invocation still requires the active authority, approval, registry, budget, audit, and review path.
   - `No subagents needed` is a valid explicit assessment result when justified.

1. Task intake
   - Capture user request, active epic, active phase, requested mode, acceptance gate, source files, forbidden scope, and current repository state.
   - Classify whether the task is planning, review, implementation scaffolding, local implementation, validation, release-sensitive, security-sensitive, or blocked.

2. Complexity, risk, and domain analysis
   - Identify task domains such as governance, architecture, review, validation, documentation, code implementation, release readiness, connector policy, retrieval, secrets, multi-repo, or deployment.
   - Identify risk classes: local-only, source-writing, security-sensitive, remote/tooling, secret-capable, release-capable, destructive, or protected-branch.
   - Stop if the task requires a forbidden Phase 03 capability.

3. Authority check
   - Resolve the maximum allowed authority from `epic6_authority_levels.md`.
   - Check whether a named approval exists for any level above planning/schema scaffolding.
   - Deny missing, broad, ambiguous, expired, or hallucinated approvals.

4. Stop and kill switch check
   - Check `epic6_stop_and_kill_switch_model.md`.
   - Stop before network, MCP, embeddings, vector DB, remote retrieval, external APIs, secrets, private/production data, PR automation, workflow mutation, deployment, release, publication, merge, GitHub Release, or unbounded recursion.

5. Registry lookup
   - Search `epic6_subagent_registry.md` for a registered profile that matches the task domain, authority level, permissions, output contract, and review requirement.
   - Prefer the narrowest profile that can complete the task.

6. Capability map matching
   - Use `epic6_dynamic_capability_map.md` to score domain fit, risk fit, authority fit, required evidence, and prohibited triggers.
   - If multiple profiles fit, prefer lower authority, narrower file scope, no network, no secrets, no writes, and stronger review.

7. Task-specific subagent creation if needed
   - If no registry profile fits and a real capability gap exists, the Subagent Factory may create a proposed task-specific profile.
   - The task-specific profile is not active until it passes required registry field validation, authority checks, budget checks, expiry rules, and review requirements.

8. Delegation budget check
   - Reserve delegation budget before use.
   - Enforce max depth, max total agents, max child agents per parent, authority ceilings, file-scope limits, and default zero secret-capable agents.
   - Deny child requests when the parent cannot inherit or delegate the requested authority.

9. Execution and audit plan
   - Create a delegation request record with agent ID, parent, purpose, authority level, permissions, input contract, output contract, audit path, budget, expiry, and stop conditions.
   - For Phase 03, the plan is a design record only. It does not dispatch a live runtime subagent.

10. Output collection and merge
   - Require every output to conform to `subagent_output_contract.md` and `epic6_subagent_output_merge_model.md`.
   - Main agent reviews direct sources before accepting claims.

11. Final review
   - Check audit completeness, stop conditions, hallucinated-authority signals, conflicts, unresolved blockers, validation evidence, and review requirements.
   - Final output remains main-agent-owned. Subagent output cannot self-certify completion, release readiness, activation approval, or source-of-truth promotion.

## Subagent Factory Model

The Subagent Factory is the policy-bound creator of task-specific subagent profiles. It may create a proposed profile only when all conditions are true:

- A real capability gap exists.
- Existing registered profiles are insufficient for a concrete reason.
- The proposed profile stays within the current epic, phase, approval, authority ceiling, and budget.
- Required fields from `epic6_subagent_registry.md` are complete.
- The proposed profile has an expiry and review requirement.
- Child delegation settings follow `epic6_recursive_delegation_policy.md`.
- The profile does not request forbidden files, forbidden tools, secrets, private/production data, network, MCP, embeddings, vector DB, remote retrieval, external APIs, PR/worktree/workflow automation, deployment, release, merge, or GitHub Release behavior unless a later explicit approval and authority level allows those tracks.

The factory may produce these outputs:

| Output | Status | Notes |
| --- | --- | --- |
| Proposed task-specific profile | `allowed` | Must remain inactive until authorized. |
| Registry admission recommendation | `allowed` | Requires Checker and Maintainer/Governance review before permanent registry change. |
| Delegation request draft | `allowed` | Schema-only request, not live dispatch by itself. |
| Live subagent invocation | `not-authorized-by-phase-03` | Requires later approval and runtime gate. |

## Required Subagent Fields

Every registered or task-specific subagent must define:

- Agent ID.
- Name.
- Type.
- Purpose.
- Parent agent.
- Child delegation allowed.
- Authority level.
- Allowed tools.
- Allowed files.
- Forbidden files.
- Network posture.
- Secrets posture.
- Input contract.
- Output contract.
- Validation requirements.
- Audit log path.
- Budget.
- Expiry.
- Stop conditions.

Missing fields block authorization and use.

## Bounded Child Subagent Requests

A subagent may request a child subagent only by returning a child request to the main agent. A subagent must not directly spawn, invoke, schedule, queue, or coordinate a child agent.

The main agent may consider a child request only when:

- Parent authority allows child requests.
- Requested child authority is equal to or lower than parent authority unless a named approval explicitly allows escalation.
- Requested depth does not exceed the current max delegation depth.
- Total agent budget and per-parent child budget remain available.
- The requested child has complete registry fields, output contract, audit path, expiry, budget, and stop conditions.
- The request does not bypass Checker, Maintainer/Governance, human, security, release, or approval gates.

## Child Subagent Creation Request Format

| Field | Required | Meaning |
| --- | --- | --- |
| `request_id` | Yes | Stable local ID for the child request. |
| `parent_agent_id` | Yes | Agent requesting a child. |
| `requested_child_agent_type` | Yes | Registry type or proposed task-specific type. |
| `reason` | Yes | Concrete capability gap or workload reason. |
| `task_scope` | Yes | Allowed local scope. |
| `forbidden_scope` | Yes | Forbidden local scope and actions. |
| `requested_authority_level` | Yes | Must fit parent and approval limits. |
| `requested_tools` | Yes | Explicit local tool posture. |
| `requested_files` | Yes | Allowed files or directories. |
| `forbidden_files` | Yes | Secret, private, production, workflow, release, and unrelated paths. |
| `input_contract` | Yes | Inputs the child may inspect. |
| `output_contract` | Yes | Required output shape. |
| `budget_request` | Yes | Depth, count, time, command, write, token, and validation budget. |
| `audit_log_path` | Yes | Local audit artifact path. |
| `expiry` | Yes | End of phase, task, or explicit timestamp. |
| `stop_conditions` | Yes | Conditions requiring immediate stop. |
| `review_requirement` | Yes | Main-agent, Checker, Maintainer/Governance, human, security, or release review. |

## Hallucinated-Authority Detection

The main agent must reject any profile, request, or output that:

- Claims approval without a concrete approval record ID.
- Claims a template, schema, plan, or prompt is an approval.
- Claims broader authority than the current phase or named approval allows.
- Claims source-of-truth status for generated, advisory, memory, review, or subagent output.
- Claims release readiness, merge readiness, deployment readiness, production readiness, or GitHub Release authorization without the required release gates.
- Claims it may use secrets, network, MCP, embeddings, vector DB, remote retrieval, external APIs, private/production data, or remote services without explicit later approval.
- Omits required audit, validation, warning, blocker, or stop-condition sections.

## Failure And Cancellation

| Condition | Required behavior |
| --- | --- |
| Missing required field | Block authorization and record `failed_validation`. |
| Budget exceeded | Cancel or reject delegation; release reserved budget; audit the denial. |
| Stop condition triggered | Stop immediately; do not continue child requests or merge output. |
| Runtime or background behavior attempted | Trigger kill switch; mark request `revoked`; require Maintainer/Governance review. |
| Conflicting outputs | Use merge model; unresolved P0/P1 conflict blocks acceptance. |
| Hallucinated authority | Reject output and require Checker review before any claim is reused. |
| Human cancellation | Mark active/pending agents `cancelled`, stop further work, and preserve audit evidence. |
| Expiry reached | Mark profile/request `expired`; no reuse without reauthorization. |

## Acceptance Result

Phase 03 passes if this execution layer, registry, capability map, lifecycle model, budget manager, audit schema, output merge model, and schema scaffolds are present and validation passes. It does not activate uncontrolled runtime autonomy.
