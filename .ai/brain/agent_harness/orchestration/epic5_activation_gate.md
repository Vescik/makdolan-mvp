# Epic 5 Activation Gate

| Field | Value |
| --- | --- |
| artifact_class | `advisory` |
| lifecycle_status | `draft` |
| owner_role | `AI Brain maintainers` |
| domain | `AI Brain orchestration planning` |
| epic | `epic-5` |
| phase | `phase-06-activation-gate-and-approval-record` |
| prompt_id | `MIP-E5-PHASE06-ACTIVATION-GATE-001` |
| build_loop_mode | `planning-only` |
| created | `2026-07-05` |
| last_reviewed | `2026-07-05` |
| review_after | `2026-08-05` |
| gate_status | `planning-ready-with-warnings` |

## Purpose

This document defines the Epic 5 activation gate and approval record model required before any future automation implementation, one-time dry-run execution, repeated dry-run use, or autonomous activation can proceed.

This is a planning artifact only. It does not implement automation, activate automation, create scheduled/background behavior, create worktrees, create PR behavior, modify workflows, use network, call external APIs, use remote services, introduce MCP, introduce embeddings, introduce vector DB, access secrets, invoke subagents, or claim execution readiness.

Approval types remain separate:

- Planning approval does not authorize implementation.
- Dry-run implementation approval does not authorize autonomous activation.
- Autonomous activation approval requires separate explicit evidence and review.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Defines Epic 5 planning scope, approval separation, Checker cadence, activation gate expectations, and dynamic subagent planning boundaries. |
| `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` | `inspected` | Defines readiness fields, approval record requirements, statuses, blockers, and delegation-specific approval requirements. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` | `inspected` | Defines risks for active automation drift, ambiguous approval, failed reviews, subagent invocation, and forbidden capabilities. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `inspected` | Defines hard stops for missing approval, activation attempts, background behavior, PR/worktree/workflow/release behavior, forbidden infrastructure, failed reviews, and uncontrolled delegation. |
| `.ai/brain/agent_harness/orchestration/epic5_dry_run_design.md` | `inspected` | Defines the local-only report-only first candidate design and states that implementation and activation approvals are not granted. |
| `.ai/brain/agent_harness/orchestration/epic5_first_run_review_model.md` | `inspected` | Defines required review roles, stages, outcomes, evidence packet, approval separation, and dynamic subagent review requirements. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_b_dry_run_review_report.md` | `inspected` | Gate B verdict is `PASS_WITH_WARNINGS`; recommendation is `proceed-with-warnings-to-phase-06`. |

## Activation Gate Model

The activation gate is a sequence of approval and review checkpoints. Each checkpoint must be explicit, candidate-specific, evidence-backed, and bounded to an approved action.

| Gate | Purpose | Required before | Required reviewers | May authorize | Must not authorize |
| --- | --- | --- | --- | --- | --- |
| `planning approval gate` | Approve non-executing planning artifacts, candidate scope, risk model, stop conditions, review model, and approval templates. | Treating a candidate as planning-ready. | Checker when required by phase; Maintainer/Governance when governance policy is affected; human approver when scope is ambiguous or risk expands. | Further planning, refinement, review, and design. | Implementation, dry-run execution, activation, scheduling, background behavior, PR/worktree behavior, workflow edits, network, secrets, remote services, release, deployment, merge, publication, or subagent runtime invocation. |
| `dry-run implementation approval gate` | Approve a specific local-only report-only implementation for one named candidate. | Creating any implementation file, runner, script, fixture, command wrapper, generated dry-run report, or executable process. | Checker, Maintainer/Governance, and human approver. | Implementing the exact approved local-only report-only dry run within exact inputs, output path, validation, rollback/disable path, and forbidden boundaries. | Activation, repeated unattended runs, scheduling/background behavior, PR/worktree behavior, workflow edits, network, secrets, private/production data, release, deployment, merge, publication, unrelated candidates, or broad automation. |
| `one-time dry-run execution gate` | Approve one manually initiated first dry-run execution after implementation approval and pre-run review. | Running the first approved dry-run implementation once. | Checker and human approver; Maintainer/Governance when governance artifacts or source authority are affected. | One manually initiated local dry-run execution for the named candidate and approved command. | Repeated runs, unattended loops, scheduling, background behavior, activation, PR/worktree behavior, workflow edits, network, secrets, private/production data, release, deployment, merge, publication, or subagent invocation. |
| `dry-run result review gate` | Accept or reject one first-run output as advisory evidence. | Using first-run output as evidence for later planning or activation discussion. | Checker; Maintainer/Governance when governance artifacts are touched; human approver when output supports later implementation expansion or activation discussion. | Advisory acceptance of the output for later planning. | Activation, repeated unattended runs, treating report output as canonical source of truth, release readiness, publication readiness, or implementation expansion without a new approval record. |
| `autonomous activation approval gate` | Approve activation of one named automation after successful evidence, review, rollback/disable rehearsal, and human decision. | Any autonomous activation, scheduling, background behavior, repeated unattended execution, or runtime delegation. | Checker, Maintainer/Governance, and human approver. | Only the exact named automation, mode, scope, cadence, permissions, output paths, rollback/disable path, monitoring/review expectations, and expiration/review date in the approval record. | Broad automation, unrelated candidates, unbounded autonomy, hidden network use, secrets, private/production data, PR/worktree behavior, workflow edits, release, deployment, merge, publication, branch protection changes, or GitHub Release behavior. |

## Approval Types

| Approval type | Scope | Required evidence | Required reviewers | Non-authorization boundary |
| --- | --- | --- | --- | --- |
| `planning approval` | Candidate planning, readiness design, risk/stop-condition model, review model, approval template, and future gate design. | Source files inspected, planning artifact diff, forbidden capability check, readiness/risk/stop-condition coverage, warnings carried forward. | Checker as required by gate; Maintainer/Governance when governance policy is affected; human approver when scope is ambiguous. | Does not authorize implementation, dry-run execution, activation, scheduling/background behavior, PR/worktree behavior, workflows, network, secrets, remote services, release, deployment, merge, publication, or subagent runtime invocation. |
| `dry-run implementation approval` | One named candidate, one local-only report-only implementation, exact input paths, exact output path, exact validation, exact rollback/disable path. | Approved design, Gate B pass or accepted warnings, implementation plan, allowed input paths, allowed output paths, forbidden actions, stop conditions, validation plan, rollback/disable path, approval record. | Checker, Maintainer/Governance, and human approver. | Does not authorize activation, repeated unattended runs, scheduling/background behavior, PR/worktree behavior, workflows, network, secrets, private/production data, release, deployment, merge, publication, unrelated candidates, or broad automation. |
| `autonomous activation approval` | One named automation with validated dry-run evidence, accepted first-run review, exact activation mode, exact permissions, monitoring/review expectations, rollback/disable path, and expiration/review date. | Accepted dry-run output, first-run review, risk acceptance, stop-condition rehearsal, diff audit, secret scan, data exposure review, rollback/disable test, Checker review, Maintainer/Governance review, human approval record. | Checker, Maintainer/Governance, and human approver. | Does not authorize broad automation, unrelated candidates, hidden network use, secrets, private/production data, PR/worktree behavior, workflows, release, deployment, merge, publication, GitHub Release behavior, or unbounded subagent delegation. |

## Required Approval Fields

Every approval record must include:

| Field | Requirement |
| --- | --- |
| `approval_id` | Unique ID for the exact approval record, such as `E5-APP-YYYYMMDD-NNN`. Placeholder IDs do not count as approval. |
| `approval_type` | One of `planning approval`, `dry-run implementation approval`, or `autonomous activation approval`. |
| `approver` | Named human or accountable role. Template placeholders do not count. |
| `approval_date` | Exact approval date. Future, missing, or placeholder dates do not count. |
| `candidate_name` | Exact named candidate. Broad category approval does not count. |
| `approved_action` | Exact action authorized by this record. |
| `approved_mode` | Exact mode, such as `planning-only`, `local-report-only-implementation`, `one-time-manual-dry-run`, or `activation-approved`. |
| `allowed_input_paths` | Exact local paths the approved action may read. |
| `allowed_output_paths` | Exact local paths the approved action may write. |
| `forbidden_actions` | Explicit forbidden actions that remain out of scope. |
| `rollback_disable_path` | Exact rollback or disable process for the approved action. |
| `required_reviewers` | Required Checker, Maintainer/Governance, and human review requirements for the approval type. |
| `expiration_or_review_date` | Date when approval expires or must be re-reviewed. |
| `evidence_links` | Local evidence paths for source inspection, design, review reports, validation evidence, first-run output, risk acceptance, and stop-condition rehearsal as applicable. |
| `decision_state` | Current activation decision state from the approved list. |
| `non_authorization_statement` | Explicit statement of what this approval does not authorize. |

## Activation Decision States

| State | Meaning | Allowed movement |
| --- | --- | --- |
| `not requested` | No approval request exists for the candidate or action. | May move to `pending review` after a complete approval request packet is created. |
| `blocked` | A stop condition, missing approval, failed review, failed validation, source contradiction, forbidden capability, or missing evidence prevents progression. | May move to `pending review` only after blocker evidence is resolved. |
| `pending review` | Approval request packet exists and is awaiting required reviews. | May move to an approved, rejected, or blocked state after review. |
| `approved for planning` | Planning-only work is approved for the named candidate or artifact. | May proceed only with non-executing planning/design/review. |
| `approved for dry-run implementation` | Local-only report-only implementation is approved for one named candidate and exact scope. | May implement only the exact approved dry-run; may not execute it unless one-time execution is also approved. |
| `approved for one-time dry-run execution` | One manually initiated dry-run execution is approved for the named implementation, command, input paths, and output path. | May run exactly once within the approved scope; result requires review before reuse. |
| `activation rejected` | Activation review rejected the request. | May not activate; may return to planning only after a new narrowed request and review. |
| `activation approved` | Autonomous activation is approved for the exact named automation and approved scope. | May activate only the exact approved scope until expiration/review date and subject to stop conditions. |

## Blocking Rules

| Rule | Effect |
| --- | --- |
| Missing planning approval blocks treating a candidate as planning-approved. | Candidate remains `not requested`, `pending review`, or `blocked`. |
| Missing dry-run implementation approval blocks implementation. | No script, runner, fixture, implementation file, executable process, or generated dry-run report may be created. |
| Missing one-time dry-run execution approval blocks first dry-run execution. | An implemented dry run may not be run even once without explicit execution approval. |
| Missing autonomous activation approval blocks activation. | No autonomous, repeated, scheduled, background, or runtime delegation behavior may occur. |
| Template file alone does not count as approval. | The approval template is non-operative until copied or completed with real approval fields, evidence, reviewers, and decision state. |
| Broad approval does not count for a named candidate. | Approval must name the exact candidate and action. |
| Approval for one candidate does not apply to another candidate. | Each candidate requires its own approval record. |
| Planning approval does not count as implementation approval. | Planning artifacts cannot be implemented without a new dry-run implementation approval. |
| Dry-run design approval does not count as implementation approval. | Design-ready status cannot create scripts, commands, or reports. |
| Dry-run implementation approval does not count as one-time dry-run execution approval unless the approval record explicitly authorizes that action. | Implementation may exist but not run. |
| Dry-run implementation approval does not count as activation approval. | Activation remains blocked until autonomous activation approval passes. |
| First dry-run result acceptance does not count as activation approval. | Output may be advisory evidence only. |
| Expired approval blocks the action. | Approval must be renewed or re-reviewed. |
| Missing Checker review blocks implementation and activation. | Required review must pass or pass with accepted warnings. |
| Missing Maintainer/Governance review blocks implementation and activation when required by this model. | Governance review must pass or pass with accepted warnings. |
| Missing human approval blocks implementation and activation. | Human approver must explicitly approve the exact action. |
| Any Phase 03 stop condition blocks progression. | Stop, preserve evidence, and resume only after unblock evidence and review. |
| Any forbidden capability in the approval scope blocks approval. | Scope must be narrowed or rejected. |

## Required Evidence By Approval Type

| Approval type | Minimum evidence |
| --- | --- |
| `planning approval` | Source files inspected, planning artifact path, scope statement, forbidden capability check, risk/stop-condition coverage, warnings, validation evidence, Checker review when required. |
| `dry-run implementation approval` | Approved dry-run design, Gate B report, exact implementation plan, exact allowed input paths, exact allowed output path, forbidden action list, validation plan, rollback/disable path, stop-condition map, Checker review, Maintainer/Governance review, human approval. |
| `autonomous activation approval` | Dry-run implementation approval, one-time dry-run execution approval, first-run output, first-run review, accepted risk review, data exposure review, secret scan, diff audit, stop-condition rehearsal, rollback/disable test, monitoring/review expectations, Checker review, Maintainer/Governance review, human approval, expiration/review date. |

## Dynamic Subagent Delegation Approval Requirements

Dynamic subagent delegation remains planning-only and inactive. No runtime invocation, routing simulation, broad subagent expansion, or autonomous delegation is approved by this Phase 06 gate model.

A future dynamic subagent delegation approval request must include all general approval fields plus:

| Field | Requirement |
| --- | --- |
| `delegation_authority` | Who may request delegation and under which approval boundary. |
| `invocation_mode` | Must be `planning-only` or `simulation-only` unless a later activation approval explicitly permits runtime invocation. |
| `subagent_registry` | Local source path and lifecycle status for allowed subagent categories. Missing registry blocks approval. |
| `capability_map` | Mapping of task types to allowed subagents, forbidden tasks, review levels, and validation expectations. |
| `permission_model` | Allowed and forbidden operations for each subagent category, including network, secrets, git, PR, workflow, release, write scope, and data exposure. |
| `max_delegation_depth` | Must be `0` for current planning unless later explicit approval allows nonzero depth. |
| `max_parallel_agents` | Must be `0` for runtime agents in current planning; simulation limits require explicit approval. |
| `trigger_rules` | Exact conditions where delegation may be considered. |
| `prohibited_triggers` | Secrets, private/production data, release/deployment, PR/worktree behavior, workflows, destructive operations, networked services, MCP, embeddings, vector DB, remote retrieval, unresolved source conflicts, or human approval gaps. |
| `routing_decision_evidence` | Why delegation was considered and why it is safer or higher quality than main-agent-only work. |
| `selected_subagents` | Exact subagents selected and why each is in scope. |
| `rejected_subagents` | Subagents considered and rejected with reasons. |
| `audit_log_path` | Local advisory audit path that excludes secrets and unnecessary raw transcripts. |
| `merge_review` | Main-agent and Checker review before any subagent output is accepted; automatic merge or source mutation remains forbidden. |
| `delegation_stop_conditions` | Missing registry, missing permissions, missing audit path, overbroad trigger, chain delegation, hidden network use, secret exposure, private data, PR behavior, worktree behavior, workflow behavior, release/deployment claim, or recursive invocation. |

Delegation approval requirements:

- Planning-only delegation documents require planning approval and Checker review.
- Any routing simulation implementation requires Checker, Maintainer/Governance, and human approval.
- Any runtime subagent invocation requires autonomous activation approval with Checker, Maintainer/Governance, and human approval.
- Recursive delegation remains forbidden unless a later explicit approval permits nonzero delegation depth.
- Delegated PR/worktree/workflow/release/deployment behavior remains forbidden.
- Subagent output may not be accepted without main-agent review and Checker review.

## Platform Matrix

| Platform | Impact | Validation expectation |
| --- | --- | --- |
| iOS | No app or native runtime impact. | Native validation not required for planning-only docs. |
| Android | No app or native runtime impact. | Native validation not required for planning-only docs. |
| Web | No app runtime impact. | Web export not required for planning-only docs and should not be run under no-secrets prompts if it loads `.env.local`. |

## Security And Privacy Notes

- Approval records must not contain secrets, tokens, credentials, authorization headers, `.env.local` values, private user data, production data, payment data, or auth data.
- Evidence links must point to local repository artifacts only unless a later explicit approval permits remote evidence.
- Secret scans and data exposure reviews are required before activation approval.
- Any network, external API, remote service, MCP, embedding, vector DB, remote retrieval, secret, or private/production data requirement blocks the current Epic 5 planning scope.

## Rollback Strategy

For this planning artifact:

- Patch or remove `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md`.
- Patch or remove `.ai/brain/agent_harness/orchestration/epic5_approval_record_template.md`.
- Rerun allowed AI Brain validation.
- No automation exists to disable.

For future approvals:

- Expire or revoke the approval record.
- Remove or supersede generated reports.
- Disable the exact approved automation if activation was separately approved.
- Preserve audit evidence.
- Run validation and Checker review.
- Record human acknowledgement for activation rollback.

## Current Warnings

| ID | Warning | Impact | Required handling |
| --- | --- | --- | --- |
| `E5-P06-WARN-001` | Gate B was `PASS_WITH_WARNINGS`. | Phase 06 may proceed, but warnings must stay visible. | Carry warnings into the Phase 06 Checker report. |
| `E5-P06-WARN-002` | No dry-run implementation approval exists. | Implementation remains blocked. | Require completed candidate-specific approval record, Checker review, Maintainer/Governance review, and human approval. |
| `E5-P06-WARN-003` | No one-time dry-run execution approval or first-run output exists. | First-run execution and result review remain blocked. | Require explicit one-time execution approval after implementation approval. |
| `E5-P06-WARN-004` | No autonomous activation approval exists. | Activation remains blocked. | Require full activation approval evidence and all reviewers. |
| `E5-P06-WARN-005` | The approval record template is not an approval. | Template misuse could create false authorization. | Treat templates and placeholders as non-operative. |
| `E5-P06-WARN-006` | Dynamic subagent delegation remains incomplete and planning-only. | Delegation cannot be simulated, invoked, or activated. | Require registry, capability map, permission model, audit log, approval record, Checker review, Maintainer/Governance review, and human approval. |
| `E5-P06-WARN-007` | Epic workspace under `docs/epics/epic-5/` was template-draft. | `resolved-for-planning`; publication-grade readiness remains incomplete until phase certificates and release evidence exist. | Keep workspace updated and certify phases before publication work. |

## Recommended Checker Prompt

`MIP-E5-CHECKER-C-ACTIVATION-GATE-APPROVAL-001`: Audit the Phase 06 activation gate and approval record template for approval type separation, required approval fields, blocking rules, activation decision states, dynamic subagent delegation approval requirements, forbidden capability boundaries, template non-authorization, and evidence completeness. Write only a Checker report and do not implement or activate automation.

## Final Phase 06 Status

`PHASE 06 ACTIVATION GATE READY WITH WARNINGS`

Phase 06 passes because approval types are separated, missing approval blocks implementation and activation, the template alone is explicitly not approval, dynamic subagent delegation has explicit approval requirements, and no automation is implemented or activated.
