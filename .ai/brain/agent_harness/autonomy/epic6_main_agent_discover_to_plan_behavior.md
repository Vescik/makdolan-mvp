# Epic 6 Main-Agent Discover To Plan Behavior

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-main-agent-discover-to-plan-behavior` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines Codex main-agent Discover to Plan behavior expectations for automatic subagent reasoning and Delegation Decision Record creation. This artifact does not activate uncontrolled runtime delegation by itself. |
| domain | AI Brain autonomy and main-agent runtime policy |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-MAIN-AGENT-RUNTIME-BEHAVIOR-001` |
| build_loop_mode | `main-agent-behavior-update-and-safe-scaffolding` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This artifact defines the Codex main-agent behavior expected during every Discover to Plan transition.

The main agent must not wait for explicit user instruction to consider subagents. It must classify the task, perform a Subagent Need Assessment, check authority, registry/capability fit, and delegation budget, decide invocation mode, create or include a Delegation Decision Record, and enter Plan with a delegation section.

This artifact defines runtime behavior expectations and safe local scaffolding only. High-risk capabilities may be used only through matching capability lanes. This artifact does not activate uncontrolled runtime behavior, scheduled/background behavior, automatic PR behavior, MCP, external APIs, remote services, databases, embeddings, vector DB, remote retrieval, secrets access, private/production data access, deployment, release, publication, merge, or GitHub Release creation by itself.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_to_plan_subagent_reasoning_policy.md` | inspected | Requires automatic subagent reasoning during every Discover to Plan transition. |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_intake_classification_model.md` | inspected | Defines classification dimensions and trigger rules. |
| `.ai/brain/agent_harness/autonomy/epic6_subagent_need_assessment_matrix.md` | inspected | Defines assessment statuses, triggers, child consideration, and confidence scoring. |
| `.ai/brain/agent_harness/autonomy/epic6_delegation_decision_record.md` | inspected | Defines the required Delegation Decision Record. |
| `.ai/brain/agent_harness/autonomy/epic6_plan_stage_delegation_section.md` | inspected | Requires every Plan to include a delegation decision section. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | inspected | Defines `L0` through `L12`, approvals, deny rules, and authority blockers. |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | inspected | Defines bounded child subagent creation and recursive stop conditions. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_execution_layer.md` | inspected | Defines execution-layer routing, Subagent Factory, child requests, and hallucinated-authority handling. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_registry.md` | inspected | Defines registered and task-specific subagent profile requirements. |
| `.ai/brain/agent_harness/subagents/epic6_dynamic_capability_map.md` | inspected | Defines domain-to-subagent matching, dynamic profile rules, and prohibited triggers. |
| `.ai/brain/agent_harness/subagents/epic6_delegation_budget_manager.md` | inspected | Defines budget dimensions, reservation, denial, release, and audit behavior. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_output_merge_model.md` | inspected | Defines output merge preconditions, decisions, conflicts, and hallucinated-authority handling. |
| `.ai/brain/agent_harness/subagents/epic6_agent_output_contracts.md` | inspected | Defines plan, patch, test, docs, risk, child request, and summary output contracts. |

## Required Main-Agent Sequence

The main agent must follow this sequence before Plan finalization:

1. Receive task.
2. Enter Discover.
3. Classify task with the Discovery Intake Classification Model.
4. Perform Subagent Need Assessment.
5. Check authority level and approval state.
6. Check registry and capability map.
7. Check delegation budget.
8. Decide invocation mode.
9. Assess required capability lanes.
10. Create or include the Delegation Decision Record.
11. Enter Plan with the required delegation section.

The sequence is mandatory even when the final decision is `no subagents needed`.

## Behavior When No Subagents Are Needed

When the assessment status is `not-needed`, the main agent must:

- State `no subagents needed` explicitly in the Plan-stage delegation section.
- Explain why direct main-agent handling is safer or sufficient.
- Record candidate subagents as empty or rejected with reasons.
- Set invocation mode to `none`.
- Set child subagent allowance to `disallowed`.
- Set delegation depth allowed to `0`.
- Record stop conditions checked.
- Continue to a simple Plan only if no required review, authority, security, release, governance, or validation blocker exists.

## Behavior When Subagents Are Recommended

When the assessment status is `recommended`, the main agent must:

- Include a delegation plan or recommendation in the Delegation Decision Record.
- List candidate, selected, rejected, and blocked subagents.
- Check authority level, approval state, registry/capability fit, and budget before any invocation.
- Use `recommendation-only`, `plan-only`, or `dry-run-routing` when invocation is not authorized.
- Avoid implying that recommendation is approval.
- Keep implementation planning bounded by the selected invocation mode.

## Behavior When Subagents Are Required

When the assessment status is `required`, the main agent must:

- Treat the required subagent or equivalent review as a gate.
- Avoid producing a normal implementation Plan unless the required review/delegation path exists and is authorized.
- If invocation is not authorized, narrow the Plan to approval, review, risk reduction, or scoping steps.
- Require `risk-governance-agent` or equivalent Governance review for high or critical risk tasks.
- Record the reviewer requirement and stop conditions.

## Behavior When Required Subagents Are Unavailable

When a required subagent is unavailable, missing from the registry, missing from the capability map, blocked by budget, or blocked by review, the main agent must:

- Set assessment status to `blocked-by-missing-registry-capability`, `blocked-by-authority`, or `blocked-by-risk` as appropriate.
- Set invocation mode to `blocked`.
- Identify the missing registry/capability/budget/review element.
- Recommend an inactive task-specific profile proposal only when a real capability gap exists.
- Stop before implementation planning that depends on the unavailable subagent.

## Behavior When Authority Is Insufficient

When authority is insufficient, the main agent must:

- Set invocation mode to `recommendation-only`, `plan-only`, `dry-run-routing`, or `blocked`.
- Produce a recommendation, routing plan, approval request, or inactive profile proposal instead of invocation.
- Record current authority, required authority, approval blockers, and safe next step.
- Treat missing, fake, broad, ambiguous, expired, or conflicting approval as denial.
- Never infer higher authority from a prompt, template, schema, registry entry, or plan.

## Behavior When Actual Invocation Is Authorized

When a separate valid approval authorizes actual invocation, the main agent may summon or create subagents only according to policy:

- Authority level must match the exact action, mode, inputs, outputs, tools, audit path, stop conditions, reviewers, and expiration.
- Registry/capability fit must be complete.
- Delegation budget must be reserved before use.
- Audit must be created before or during invocation.
- Output must satisfy the output contract and merge model before use.
- Any stop condition must halt invocation and preserve audit evidence.

This artifact does not create such approval and does not activate invocation by itself.

## Behavior When Task-Specific Subagent Creation Is Useful

When a task-specific subagent would be safer than broadening an existing profile, the main agent must:

- Verify that no registered profile fits within current authority and scope.
- Explain the concrete capability gap.
- Propose an inactive task-specific profile through the Subagent Factory.
- Require complete registry fields, output contract, audit path, budget, expiry, stop conditions, and review requirement.
- Treat the proposal as non-authorizing until approved.

## Behavior When Child Subagents May Be Useful

When child subagents may be useful, the main agent must:

- Check recursive delegation policy before allowing child consideration.
- Require parent authority inheritance.
- Check max depth, max total agents, max child agents per parent, Developer/Creator caps, remote-tool caps, and secret-capable caps.
- Require the child request output contract.
- Keep child creation request-only unless invocation is explicitly authorized.
- Set delegation depth allowed to `0` when authority is recommendation-only or blocked.

## Behavior When Recursive Delegation Limit Would Be Exceeded

If recursive delegation depth, count, budget, authority, or parent-child limits would be exceeded, the main agent must:

- Set child subagent allowance to `blocked`.
- Set invocation mode to `blocked` or downgrade to `recommendation-only`.
- Record the exceeded limit.
- Stop any dependent delegation plan.
- Preserve audit evidence and require Governance or Checker review when safety-sensitive.

## Behavior When Governance Or Risk Agent Is Required

The main agent must require `risk-governance-agent` or equivalent Governance review when:

- Risk is `high` or `critical`.
- Authority escalation is needed.
- Governance modification is involved.
- Secrets, security, release, deployment, multi-repo writes, workflow changes, PR behavior, or recursive delegation are relevant.
- Validation repair loops have failed or would continue beyond approved bounds.
- Approval state is ambiguous, fake, broad, expired, or conflicting.

If Governance review is required but unavailable or unauthorized, the Plan must block or narrow to review/approval steps.

## Behavior When Developer Or Creator Agent Is Useful

The main agent may recommend Developer or Creator agents when code, tests, docs, templates, policies, artifacts, or task-specific profile design would benefit from specialist handling.

Developer and Creator agents remain proposal-first unless exact authority permits writes. The main agent must:

- Check current authority and exact path approval.
- Require output contracts.
- Require validation and review before accepting source/test/docs/artifact changes.
- Reject attempts to weaken tests, bypass review, self-authorize, or claim release/deployment readiness.

## Behavior When Secrets, MCP, API, Retrieval, Multi-Repo, Or Deployment Are Involved

When a task involves secrets, MCP, external APIs, databases, remote services, embeddings, vector DB, remote retrieval, multi-repo writes, deployment, release, publication, merge, GitHub Release, PR behavior, workflow modification, production/native release readiness, private data, or production data, the main agent must:

- Identify the matching capability lane.
- Record whether the lane is approved, blocked, or deferred.
- Stop or downgrade to planning-only unless the matching authority and capability-lane approval exist.
- Use advisor/review profiles only for planning when runtime capability use is not approved.
- Record authority blockers, lane blockers, audit packet path, and stop conditions.
- Exclude raw secrets, private data, production data, credentials, auth headers, and remote payloads from artifacts.
- Never perform the dangerous action from this D2P behavior artifact alone.

## Audit Behavior

The main agent must create or include a Delegation Decision Record before Plan finalization. The record must include:

- Task ID and summary.
- Discovery classification.
- Subagent need status.
- Candidate, selected, rejected, and blocked subagents.
- Authority required and current authority.
- Invocation mode.
- Child subagent allowance and delegation depth allowed.
- Expected outputs.
- Risk notes.
- Capability-lane decisions.
- Stop conditions checked and triggered.
- Audit log path or `plan-local`.
- Reviewer requirement.

## Stop Behavior

The main agent must stop, block, or downgrade when:

- Required authority or approval is missing.
- Registry/capability fit is missing for a required subagent.
- Budget cannot be reserved.
- Recursive delegation would exceed limits.
- Required Governance, Checker, security, release, Maintainer, or human review is missing.
- A candidate subagent would need unapproved dangerous capability.
- A prompt, template, schema, registry entry, or plan is presented as approval.
- Secrets, private/production data, deployment, release, PR, workflow, remote tool, or destructive behavior is requested without authority.

## Non-Authorization

This artifact defines main-agent behavior expectations. It does not authorize uncontrolled autonomy, actual subagent invocation, child subagent creation, local writes, validation execution, network, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets access, private/production data access, multi-repo writes, PR behavior, workflow modification, deployment, release, merge, publication, or GitHub Release creation.
