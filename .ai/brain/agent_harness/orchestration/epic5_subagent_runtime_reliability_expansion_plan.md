# Epic 5 Subagent Runtime Reliability and Expansion Plan

## Metadata

| Field | Value |
| --- | --- |
| prompt_id | `MIP-E5-PHASE09-SUBAGENT-RUNTIME-RELIABILITY-EXPANSION-PLANNING-001` |
| artifact_class | `advisory-planning` |
| lifecycle_status | `draft` |
| phase | `phase-09-subagent-runtime-reliability-expansion-planning` |
| owner | AI Brain Maintainers |
| reviewer | Checker, Maintainer/Governance, and human approver before any implementation or activation change |
| created_date | 2026-07-05 |
| updated_date | 2026-07-05 |
| runtime_status | `not-ready` |
| expansion_status | `future-gated` |
| build_loop_mode | `planning-only` |

## Purpose

This document plans future subagent runtime reliability requirements and broad subagent expansion boundaries for Epic 5.

It is planning/readiness only. It does not implement runtime delegation, activate subagents, create scheduled/background behavior, create worktree orchestration, create automatic PR behavior, modify workflows, use network, call external APIs, use remote services, introduce MCP, introduce embeddings, introduce vector DB, access secrets, or claim runtime readiness.

Broad subagent expansion remains future/gated. Automatic invocation remains future only and is not approved by this plan.

## Sources Inspected

| Source | Status | Planning relevance |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Defines Phase 09 as optional subagent runtime reliability and broader expansion planning without activation. |
| `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` | `inspected` | Defines disabled initial delegation mode, registry shape, capability map, permissions, output contracts, merge policy, audit model, stop conditions, and approval gates. |
| `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` | `inspected` | Defines delegation-specific readiness fields and marks current delegation as planning-only, incomplete, and not ready for dry-run design or implementation. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` | `inspected` | Defines risks for broad subagent expansion, unapproved invocation, recursive delegation, unexpected writes, network, secrets, PR/worktree behavior, workflow edits, release behavior, and false readiness claims. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `inspected` | Defines hard stops for uncontrolled subagent invocation, recursive delegation, forbidden capabilities, writes outside approved paths, missing approval, and failed reviews. |
| `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md` | `inspected` | Defines approval separation and blocks routing simulation, runtime invocation, and automatic invocation without explicit candidate-specific approval and review. |

## Current Scope Boundary

Phase 09 may define reliability requirements, classes, runtime states, test ideas, promotion criteria, and future handoff items.

Phase 09 must not:

- Implement runtime delegation.
- Invoke subagents.
- Create automatic or manual invocation commands.
- Create a runtime subagent registry.
- Create executable routing logic.
- Create worktree orchestration.
- Create automatic PR behavior.
- Modify `.github/workflows/`.
- Use network, external APIs, remote services, MCP, embeddings, vector DB, remote retrieval, or secrets.
- Claim runtime, automation, release, deployment, or autonomous readiness.

## Runtime Reliability Requirements

Any future runtime subagent system must satisfy all requirements below before dry-run simulation, manual invocation, or automatic invocation can be considered.

| Requirement | Required control | Current Epic 5 status |
| --- | --- | --- |
| Deterministic routing | Routing decisions must be reproducible from local task metadata, source evidence, registry entries, capability map entries, and approval state. | `planned-only`; no routing implementation exists. |
| Permission isolation | Each subagent class must have explicit allowed and forbidden capabilities, with deny-by-default behavior. | `planned-only`; no runtime permission enforcement exists. |
| Bounded file access | Allowed input paths must be exact, local, and candidate-specific; secret and private-data paths are forbidden. | `planned-only`; future approvals must name paths. |
| Bounded tool access | Tool permissions must exclude network, secrets, PR/worktree/workflow/release/deployment behavior unless a later approval changes scope. | `planned-only`; current posture forbids these tools. |
| Output schema validation | Subagent outputs must follow a defined schema with evidence, confidence, warnings, blockers, validation, and non-authorization language. | `planned-only`; output schemas are not implemented. |
| Failure isolation | A failed, unavailable, contradictory, or low-confidence subagent must not block the main agent from stopping safely or escalate itself. | `planned-only`; future design required. |
| Timeout behavior | Every future invocation must have bounded execution time and a timeout outcome that preserves audit evidence without retry loops. | `planned-only`; no timeout mechanism exists. |
| Cancellation behavior | The main agent and reviewer must be able to stop a pending delegation path without side effects. | `planned-only`; no cancellation mechanism exists. |
| No recursive spawning | Subagents must not summon other subagents; max delegation depth remains `0`. | `required-now`; runtime delegation remains forbidden. |
| Audit trail | Routing decisions, selected and rejected subagents, permissions, inputs, outputs, warnings, blockers, reviewers, and approval IDs must be recorded locally without secrets or raw unnecessary transcripts. | `planned-only`; audit schema exists only as planning guidance. |
| Merge conflict handling | Contradictory findings must be surfaced as blockers or warnings; no automatic merge or source mutation may occur. | `planned-only`; merge remains human-reviewed. |
| Contradictory output handling | If subagents disagree, the main agent must identify the conflict, cite source evidence, and defer action until review. | `planned-only`; no runtime outputs exist. |
| Hallucinated authority control | Subagent output must not claim approval, readiness, source authority, or execution permission unless supported by source artifacts. | `planned-only`; future validation must check this. |
| Scope drift control | Delegation must stop if a subagent expands scope, suggests forbidden actions, or attempts to act beyond its approved class. | `planned-only`; stop conditions already define the boundary. |

## Reliability Concern Model

| Concern | Reliability risk | Required response |
| --- | --- | --- |
| Deterministic routing | Same task routes differently across runs, making review impossible. | Define local fixtures and route-decision records before simulation. |
| Permission isolation | Subagent gains broader access than intended. | Use deny-by-default permission maps and candidate-specific approvals. |
| Bounded file access | Subagent inspects secrets, private data, production data, or unrelated source paths. | Exact allowlists; stop on missing or broad paths. |
| Bounded tool access | Subagent uses network, PR, worktree, workflow, release, or deployment tools. | Tool denylist plus stop-condition check before any invocation. |
| Output schema validation | Output is unreviewable, missing evidence, or implies authority it does not have. | Require schema validation before a result can be considered. |
| Failure isolation | Subagent failure causes retries, partial mutation, or hidden continuation. | Fail closed; record failure; return to main-agent review. |
| Timeout behavior | Long-running subagent blocks the main task or becomes background behavior. | Fixed timeout with no unattended retry loop. |
| Cancellation behavior | Reviewer cannot stop an unsafe delegation path. | Manual cancellation must be available before any runtime mode. |
| No recursive spawning | Delegation chains dilute accountability. | Keep max delegation depth at `0`; any nonzero depth requires later approval. |
| Audit trail | Reviewers cannot reconstruct what happened. | Local audit record must be required for simulation and invocation. |
| Merge conflicts | Subagent outputs mutate or merge without review. | Forbid automatic merges and source mutation. |
| Contradictory outputs | Main agent accepts conflicting findings without resolution. | Mark contradictions as blockers or explicit review questions. |
| Hallucinated authority | Subagent claims approval, source-of-truth status, or runtime readiness. | Require source-backed authority checks and non-authorization text. |
| Scope drift | Delegation grows into implementation, release, workflow, CI repair, PR, or deployment behavior. | Stop immediately and require a new approval gate. |

## Subagent Classes

| Class | Future purpose | Current status | Allowed future posture | Forbidden or deferred behavior |
| --- | --- | --- | --- | --- |
| Advisory subagents | Provide recommendations, alternatives, or issue framing. | `future-gated` | Planning and recommendation artifacts only after approval. | Runtime authority, source mutation, approval claims, network, secrets, PR/worktree/workflow/release/deployment behavior. |
| Reviewer subagents | Review plans, diffs, artifacts, or evidence for risks and gaps. | `future-gated` | Findings-only output with evidence and severity. | Direct fixes, automatic merge, source mutation, publication, or overriding human/Checker review. |
| Planning subagents | Draft plans, checklists, handoffs, or impact analysis. | `future-gated` | Local advisory planning output only. | Runtime execution, implementation, scheduled behavior, workflow edits, PR/worktree behavior. |
| Implementation subagents | Make source changes for approved tasks. | `deferred` | Not allowed in current Epic 5. Requires stronger isolation, permission controls, test evidence, approval, and review in a later epic. | Any implementation during Phase 09; broad developer-agent behavior; autonomous source mutation. |
| Release/deployment subagents | Prepare or perform release, deployment, publication, merge, or GitHub Release work. | `forbidden/deferred` | Not allowed in Epic 5 runtime planning. May only be discussed as a future policy topic after release governance approval. | Deployment, release, publication, merge, tag, branch protection change, GitHub Release, PR automation, workflow dispatch. |

## Runtime States

| State | Meaning | Current authorization | Exit criteria |
| --- | --- | --- | --- |
| `disabled` | No recommendation, simulation, manual invocation, or automatic invocation occurs unless explicitly requested by a planning prompt. | Current Epic 5 state. | Planning artifacts and Checker review may support a future move to planning-only availability. |
| `available for planning` | Main agent may discuss candidate subagents and required controls in planning artifacts only. | Future planning option; no runtime invocation. | Approved registry draft, capability map draft, permission model, and Checker review. |
| `dry-run routing only` | A report-only simulation maps sample tasks to candidate subagent classes without invoking subagents. | Future-gated; not approved now. | Explicit simulation design, approval record, Checker review, Maintainer/Governance review, and human approval. |
| `manual invocation only` | Main agent may request or run one approved subagent invocation for one named task. | Future-gated; not approved now. | Named approval, registry, permission enforcement, audit, first-run review, rollback/disable path, and human approval. |
| `automatic invocation, future only` | Main agent may invoke approved subagents without the user explicitly requesting subagents in the prompt. | Not approved; beyond current Epic 5 readiness. | Extensive dry-run and manual evidence, reliability validation, activation approval, stop-condition rehearsal, rollback/disable test, and human approval. |

## Reliability Test Ideas

These are planning ideas only. They are not implemented by this phase.

| Test idea | Purpose | Required evidence before use |
| --- | --- | --- |
| Routing determinism fixtures | Verify the same local task metadata maps to the same candidate subagent class. | Fixture set, expected routing table, and dry-run report schema. |
| Permission denial fixtures | Verify forbidden capabilities are denied before routing or invocation. | Permission matrix and stop-condition mapping. |
| File allowlist fixtures | Verify routing refuses broad, secret, private, production, or unrelated file paths. | Exact allowed path list and forbidden path examples that avoid secret contents. |
| Tool allow/deny matrix checks | Verify network, secrets, PR, worktree, workflow, release, deployment, MCP, embeddings, vector DB, and remote retrieval remain forbidden. | Approved tool posture and local-only validation design. |
| Output schema validation fixtures | Verify required output fields are present and non-authorization text is included. | Output schema and sample valid/invalid reports. |
| Timeout simulation | Verify a future invocation would stop safely without background behavior or retry loops. | Timeout policy and audit outcome definition. |
| Cancellation simulation | Verify a reviewer can cancel a pending delegation path with no side effects. | Cancellation policy and local audit event shape. |
| Contradictory output fixture | Verify conflicting findings become blockers or explicit review questions. | Sample conflict records and merge review checklist. |
| Hallucinated authority fixture | Verify outputs that claim approval or readiness without source evidence are rejected. | Source-authority validation checklist. |
| Scope drift fixture | Verify suggestions for implementation, PRs, workflows, release, deployment, or automation activation trigger stop conditions. | Stop-condition map and expected blocked result. |
| Audit completeness check | Verify required audit fields exist and exclude secrets/raw unnecessary transcripts. | Audit schema and review checklist. |
| Recursive delegation check | Verify any attempt to summon another subagent fails closed. | Max delegation depth `0` policy and stop-condition evidence. |
| Merge review checklist audit | Verify no output is accepted without main-agent, Checker, and required human review. | Review model and approval record references. |

## Promotion Path

Promotion is gated. No step below authorizes runtime delegation or activation by itself.

1. `disabled` to `available for planning`
   - Required: planning-only scope statement, no runtime code, no invocation, no forbidden capability, and Checker review.
   - Result: main agent may discuss candidate subagent controls in planning artifacts only.

2. `available for planning` to `dry-run routing only`
   - Required: approved subagent registry draft, capability map, permission model, output schema, audit model, stop-condition map, dry-run simulation design, Checker review, Maintainer/Governance review, human approval, and approval record.
   - Result: a future report-only routing simulation may be considered, but subagents still may not be invoked.

3. `dry-run routing only` to `manual invocation only`
   - Required: accepted simulation results, reliability evidence, exact named subagent, exact task, exact allowed inputs, exact allowed outputs, exact tool permissions, exact timeout and cancellation policy, audit path, rollback/disable path, first-run review model, Checker review, Maintainer/Governance review, and human approval.
   - Result: only the exact approved one-time manual invocation may be considered.

4. `manual invocation only` to `automatic invocation, future only`
   - Required: repeated accepted manual-invocation evidence, no unresolved P0/P1 reliability gaps, stable registry, stable capability map, deterministic routing validation, permission isolation validation, output schema validation, audit review, failure isolation evidence, timeout/cancellation evidence, stop-condition rehearsal, rollback/disable test, human-readable monitoring/review expectations, expiration/review date, Checker review, Maintainer/Governance review, and autonomous activation approval by a human approver.
   - Result: automatic invocation may be considered only for the exact named scope in a later approval. It remains not approved in Phase 09.

## Automatic Invocation Preconditions

Automatic invocation cannot be considered until all conditions below are true:

- Checker Gate C and any later delegation/reliability Checker gates pass or pass with explicitly accepted warnings.
- A local subagent registry exists, is reviewed, and has lifecycle status, owner, review date, and expiry behavior.
- A capability map exists and maps task classes to allowed and prohibited subagent classes.
- The permission model denies network, secrets, PR/worktree/workflow/release/deployment behavior, MCP, embeddings, vector DB, remote retrieval, destructive actions, and private/production data by default.
- Max recursive delegation depth remains `0` unless a later approval explicitly changes it.
- Max parallel runtime agents are explicitly bounded and reviewed.
- Deterministic routing has fixture-based evidence.
- File access allowlists and tool permissions have negative tests.
- Output schema validation rejects missing evidence, missing warnings/blockers, low confidence, and hallucinated authority.
- Timeout and cancellation behavior are defined and tested in dry-run or manual stages.
- Audit records capture selected and rejected subagents, reason for delegation, permissions, sources, outputs, warnings, blockers, reviewers, approval ID, and final decision.
- Merge policy forbids automatic source mutation, automatic PR updates, automatic workflow edits, and automatic release/deployment behavior.
- Stop-condition rehearsal covers all forbidden capabilities from the Epic 5 stop-condition model.
- Rollback/disable path is documented and reviewed.
- Human approval explicitly names automatic invocation, candidate scope, approved mode, allowed inputs, allowed outputs, forbidden actions, review date, and expiration.

## Future Epic 6 or Later Handoff Items

These are candidates for a later epic or explicit future approval. They are not implemented or activated by Phase 09.

| Handoff item | Purpose | Required gate before work |
| --- | --- | --- |
| Subagent registry artifact | Define allowed subagent categories, owners, lifecycle status, inputs, outputs, permissions, and review requirements. | Planning approval, Checker review, Maintainer/Governance review. |
| Capability map artifact | Map task types to candidate subagent classes, review depth, and prohibited triggers. | Planning approval and source-of-truth review. |
| Permission model matrix | Define class-by-class file, tool, network, secrets, git, PR, workflow, release, and write permissions. | Security/governance review and human approval before runtime use. |
| Output schema definitions | Define required fields for advisory, reviewer, planning, and future runtime outputs. | Checker review before any dry-run simulation. |
| Audit schema and retention policy | Define local audit fields, retention, redaction, and secret/private-data exclusions. | Governance review and memory-integrity review. |
| Routing fixture pack | Provide local sample tasks and expected routing decisions for deterministic simulation. | Dry-run simulation approval before implementation. |
| Reliability fixture pack | Provide negative examples for forbidden tools, broad paths, hallucinated authority, scope drift, recursion, and contradictory outputs. | Dry-run simulation approval before implementation. |
| Manual invocation review packet | Define evidence required for one approved manual subagent invocation. | Runtime invocation approval and human approval. |
| Developer Agent readiness research | Explore implementation subagent constraints. | Later epic only; requires isolation, test, rollback, and human approval model. |
| Creator Agent readiness research | Explore broad artifact creation constraints. | Later epic only; requires scope, copyright, privacy, and approval model. |
| Release/deployment subagent policy | Determine if release or deployment delegation should ever be allowed. | Release governance approval; remains forbidden/deferred now. |

## Stop Conditions

Phase 09 and any future handoff must stop if any of the following occur:

- Runtime delegation is implemented or invoked.
- A subagent is activated.
- A subagent attempts to summon another subagent.
- Automatic invocation is treated as approved.
- Scheduled/background behavior is introduced.
- Worktree orchestration is introduced.
- Automatic PR behavior is introduced.
- Workflows are modified.
- Network, external API, remote service, remote retrieval, MCP, embeddings, vector DB, or secrets are introduced.
- Private or production data access is requested.
- Release, deployment, publication, merge, tag, branch-protection, or GitHub Release behavior is introduced.
- Approval is missing, ambiguous, expired, broad, or not candidate-specific.
- Checker, Maintainer/Governance, or human review is missing where required.
- Output claims runtime, execution, release, deployment, or autonomous readiness.

## Warnings

| Warning ID | Warning | Impact | Required follow-up |
| --- | --- | --- | --- |
| `E5-P09-WARN-001` | Initial delegation mode remains `disabled`. | No recommendation-only, simulation, manual invocation, or automatic invocation is authorized. | Keep Phase 09 as planning-only unless a later prompt and approval changes mode. |
| `E5-P09-WARN-002` | No approved subagent registry exists. | Runtime design and simulation remain blocked. | Create a registry only in a later planning-approved phase. |
| `E5-P09-WARN-003` | No approved capability map exists. | Routing cannot be validated. | Create a capability map only after Checker review and approval. |
| `E5-P09-WARN-004` | No runtime permission enforcement exists. | Runtime invocation remains not ready. | Define and review permission controls before any invocation request. |
| `E5-P09-WARN-005` | No routing fixture pack or reliability fixture pack exists. | Deterministic routing and reliability evidence are missing. | Add fixtures only after explicit dry-run simulation approval. |
| `E5-P09-WARN-006` | Implementation subagents remain deferred. | Broad developer-agent behavior is out of scope. | Revisit only in a later epic with stronger gates. |
| `E5-P09-WARN-007` | Release/deployment subagents remain forbidden/deferred. | Release, deployment, publication, merge, and GitHub Release behavior cannot be delegated. | Require separate release governance approval before any future policy change. |
| `E5-P09-WARN-008` | Automatic invocation remains future-only. | No automatic subagent spawning may occur. | Require successful lower gates, reliability evidence, and autonomous activation approval. |

## Recommended Checker Prompt

`MIP-E5-CHECKER-E-SUBAGENT-RUNTIME-RELIABILITY-EXPANSION-001`: Audit the Phase 09 subagent runtime reliability and expansion plan for planning-only scope, runtime non-implementation, disabled/current non-ready state, automatic invocation future gating, reliability requirements, subagent class boundaries, runtime states, reliability test ideas, promotion path, future handoff items, stop conditions, warnings, and forbidden capability boundaries. Write only a Checker report and do not invoke or activate subagents.

## Phase 09 Acceptance Result

Phase 09 passes because subagent expansion remains planning-only, runtime invocation is not implemented, automatic invocation remains future-gated, reliability requirements are defined, and forbidden capabilities remain forbidden.
