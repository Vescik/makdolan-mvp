# Epic 6 Discovery-to-Plan Subagent Reasoning Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-discovery-to-plan-subagent-reasoning-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines mandatory main-agent subagent need assessment during every Discover to Plan transition. This artifact does not activate uncontrolled runtime behavior or authorize invocation by itself. |
| domain | AI Brain autonomy and subagent policy |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-BRAIN-POLICY-PATCH-001` |
| build_loop_mode | `brain-policy-update` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This policy modifies the AI Brain operating model so the Codex main agent automatically reasons about subagent need during every Discover to Plan transition.

The user does not need to explicitly request subagents. The main agent must perform and justify a Subagent Need Assessment before finalizing any plan.

This is a policy patch only. It does not activate uncontrolled runtime subagent behavior, scheduled/background behavior, automatic PR behavior, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets access, private/production data access, deployment, release, publication, merge, or GitHub Release creation.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | inspected | Promotes main-agent-created subagents, bounded recursion, Developer/Creator agents, and Autonomous SDLC loop into gated Epic 6 scope. |
| `.ai/brain/agent_harness/autonomy/epic6_aggressive_autonomy_start_record.md` | inspected | Confirms aggressive autonomy is gated and not activated by start record alone. |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | inspected | Defines authority, approval, audit, and main-agent/subagent boundaries. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | inspected | Defines `L0` through `L12`; actual invocation and higher-risk behavior require authority and approval. |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | inspected | Defines bounded child delegation, max depth/count, inheritance, and stop conditions. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_execution_layer.md` | inspected | Defines registry lookup, Subagent Factory, budget, audit, and merge model. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_registry.md` | inspected | Defines registered/task-specific profile requirements and default denial posture. |
| `.ai/brain/agent_harness/subagents/epic6_dynamic_capability_map.md` | inspected | Defines task-domain matching, trigger rules, prohibited triggers, and dynamic profile decision tree. |
| `.ai/brain/agent_harness/subagents/epic6_developer_agents_v1.md` | inspected | Defines Developer Agent proposal-first and local-write-gated behavior. |
| `.ai/brain/agent_harness/subagents/epic6_creator_agents_v1.md` | inspected | Defines Creator Agent proposal-first and artifact-gated behavior. |
| `.ai/brain/agent_harness/subagents/epic6_agent_output_contracts.md` | inspected | Defines required output sections, child request contract, and failure cases. |
| `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` | inspected | Provides original future target behavior and delegation readiness baseline. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | inspected | Provides inherited stops for uncontrolled invocation, recursive delegation, hidden network/secrets/PR/release behavior, and false readiness claims. |

## Core Policy

The Codex main agent must run a Subagent Need Assessment during every Discover to Plan transition.

This applies even when:

- The user does not mention subagents.
- The task appears simple.
- The main agent expects to handle the work directly.
- The output is plan-only.

`No subagents needed` is a valid explicit decision, but it must be stated with a reason.

## When The Assessment Runs

| Moment | Required behavior |
| --- | --- |
| During Discover | Classify whether the task has complexity, risk, domain breadth, validation burden, or review needs that may benefit from subagents. |
| Before Plan finalization | Include a Subagent Need Assessment in or before the final plan. |
| Before implementation | Re-check whether new evidence, risk, file scope, or validation needs changed the delegation decision. |
| Before autonomous SDLC loop execution | Record the assessment in the loop audit packet before a loop run begins. |

## Mandatory Assessment Inputs

The main agent must consider:

- Task type.
- Task complexity.
- Risk level.
- Affected domains.
- Required expertise.
- File scope.
- Repository scope.
- Uncertainty level.
- Validation needs.
- Security sensitivity.
- Release/deployment relevance.
- Cross-functional impact.
- Need for independent review.
- Current authority level.
- Approval state.
- Registry and capability-map fit.
- Recursive delegation limits.
- Stop conditions and forbidden capabilities.

## Decision Outputs

The assessment must produce exactly one primary decision:

| Decision | Meaning | Allowed next step |
| --- | --- | --- |
| `no-subagents-needed` | Main agent can proceed directly with acceptable risk. | Continue plan; record rationale. |
| `subagents-recommended` | Specialist help would reduce risk or improve coverage, but not required. | Prepare delegation recommendation or plan. |
| `subagents-required` | Independent/specialist review is required before proceeding safely. | Stop or defer implementation until approved delegation/review path exists. |
| `task-specific-subagent-creation-recommended` | Existing registry profile is insufficient and a narrower task-specific profile would be safer. | Prepare inactive profile proposal through Subagent Factory. |
| `child-subagents-allowed` | Child requests may be considered under recursive policy and active authority. | Consider child request only through main-agent approval, budget, audit, and limits. |
| `delegation-blocked-by-authority` | Subagent use would help but authority, approval, registry, budget, or stop conditions block invocation. | Produce recommendation only; do not invoke. |

Secondary fields may include recommended subagent types, rejected subagent types, authority required, approval required, audit path, and reviewer requirement.

## Authority Integration

Authority determines whether the assessment produces a recommendation, an inactive plan, or an actual invocation.

| Authority posture | Effect |
| --- | --- |
| `L0` observe/read | Main agent may identify possible need but must not produce delegation artifacts that imply approval. |
| `L1` plan/recommend | Main agent may recommend subagents, reject subagents, and explain why. |
| `L2` local artifact write | Main agent may write approved delegation plans, audit packets, or task-specific profile proposals. |
| `L3-L4` local write/validation | Developer/Creator or validation subagent work remains exact-path and command-gated. |
| `L5` autonomous SDLC loop | Loop may use assessment as a required audit step, but still cannot exceed approved scope. |
| `L6-L12` higher-risk authority | Remote, MCP, secrets, multi-repo, PR, deployment, and release behavior require their own approvals and cannot be inferred from this policy. |

Missing, broad, ambiguous, expired, fake, or conflicting approval forces the output to `delegation-blocked-by-authority`.

## Assessment Justification

The main agent must justify the decision using at least:

- Task complexity and risk.
- Domain fit or absence of domain need.
- Whether a registered subagent fits.
- Whether a task-specific profile would be safer than broadening an existing profile.
- Authority and approval state.
- Review or validation benefit.
- Stop conditions checked.

## Audit Requirement

Every assessment must be auditable. At minimum record:

- Assessment ID or local task identifier.
- Task summary.
- Timing: Discover, pre-plan, pre-implementation, or pre-loop.
- Primary decision.
- Candidate subagent types considered.
- Selected and rejected subagent types.
- Reason for selection or rejection.
- Authority level and approval state.
- Registry/capability-map result.
- Recursive delegation result when relevant.
- Stop conditions checked.
- Audit packet or final plan reference.

Audit output must exclude raw secrets, private data, production data, credentials, auth headers, and unnecessary raw transcripts.

## Integration Points

| Artifact | Integration |
| --- | --- |
| `epic6_autonomy_constitution.md` | This policy adds a mandatory main-agent pre-plan assessment duty without self-authorizing invocation. |
| `epic6_authority_levels.md` | Authority level determines whether assessment can recommend, write a plan, invoke, or block. |
| `epic6_recursive_delegation_policy.md` | Child subagents are request-only, budgeted, depth-bounded, and authority-inherited. |
| `epic6_subagent_registry.md` | Assessment must prefer registered profiles before proposing task-specific profiles. |
| `epic6_dynamic_capability_map.md` | Assessment uses domain/risk matching and prohibited triggers. |
| `epic6_developer_agents_v1.md` | Developer Agent use remains proposal-first unless exact local-write authority exists. |
| `epic6_creator_agents_v1.md` | Creator Agent use remains proposal-first unless exact artifact authority exists. |
| `epic6_autonomous_sdlc_loop_v1.md` | Loop runs must include the assessment before execution and in audit packets. |

## Prohibited Outcomes

The assessment must not:

- Invoke subagents when authority is insufficient.
- Create uncontrolled runtime behavior.
- Create automatic PR behavior.
- Create unbounded child subagents.
- Use MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets, private data, or production data.
- Claim release/deployment readiness or execution authority.
- Treat recommendation as approval.
- Hide `no subagents needed`; it must be explicit.

## Stop Conditions

Stop and downgrade to recommendation-only when:

- Required authority is missing.
- Approval is missing, fake, broad, ambiguous, expired, or contradicted.
- Registry or capability map fit is missing.
- Child request would exceed depth, count, budget, or parent authority.
- Candidate subagent would need forbidden files, tools, secrets, private/production data, network, MCP, PR, workflow, release, deployment, merge, publication, or destructive behavior.
- Output would bypass Checker, Maintainer/Governance, security, release, or human review.

## Policy Status

`D2P SUBAGENT REASONING POLICY READY`

This policy makes subagent need reasoning mandatory. It does not activate uncontrolled runtime behavior or authorize invocation by itself.
