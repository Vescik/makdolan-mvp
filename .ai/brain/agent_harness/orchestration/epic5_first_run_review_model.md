# Epic 5 First-Run Review Model

| Field | Value |
| --- | --- |
| artifact_class | `advisory` |
| lifecycle_status | `draft` |
| owner_role | `AI Brain maintainers` |
| domain | `AI Brain orchestration planning` |
| epic | `epic-5` |
| phase | `phase-05-first-run-review-model` |
| prompt_id | `MIP-E5-PHASE05-FIRST-RUN-REVIEW-001` |
| build_loop_mode | `planning-only` |
| created | `2026-07-05` |
| last_reviewed | `2026-07-05` |
| review_after | `2026-08-05` |
| model_status | `planning-ready-with-warnings` |

## Purpose

This document defines the Epic 5 review model required before any first dry-run implementation, first dry-run output acceptance, repeated dry-run use, or autonomous activation can proceed.

This is a planning artifact only. It does not implement automation, activate automation, create scheduled/background behavior, create PR or worktree behavior, modify workflows, use network, call external APIs, use remote services, introduce MCP, introduce embeddings, introduce vector DB, access secrets, invoke subagents, or claim execution readiness.

Planning review, dry-run implementation review, dry-run result review, and autonomous activation review are separate gates. Passing one gate does not authorize the next gate.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Defines Epic 5 approval separation, first-run expectations, Checker cadence, and non-authorization boundaries. |
| `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` | `inspected` | Defines required readiness fields, first-run review field, approval record field, readiness statuses, and delegation review requirements. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` | `inspected` | Defines risks for skipped first-run review, ambiguous approval, failed review ignored, subagent invocation, forbidden capabilities, and readiness overclaims. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `inspected` | Defines hard stops for missing approval, failed reviews, forbidden capabilities, uncontrolled delegation, and failed validation. |
| `.ai/brain/agent_harness/orchestration/epic5_dry_run_design.md` | `inspected` | Defines the Phase 04 dry-run-only design, allowed future report path, first-run evidence expectations, and deferred subagent routing. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_a_scope_readiness_risk_report.md` | `inspected` | Gate A verdict is `PASS_WITH_WARNINGS`; Phase 04 was allowed to proceed with warnings. |

## Review Principles

- Reviews are local-only and evidence-based.
- Review outputs are advisory unless promoted by an explicit governance decision.
- Every review must preserve source-of-truth gaps, warnings, and contradictions.
- Missing evidence blocks progression instead of being inferred.
- Human approval is required before dry-run implementation approval and before any autonomous activation approval.
- Checker and Maintainer/Governance review are required before implementation approval and activation approval.
- First dry-run output must be reviewed before it can be used as evidence for repeated dry-run use or activation discussion.
- No review outcome may claim execution readiness unless a later explicit activation approval gate exists and passes.

## Review Roles

| Role | Required for | Responsibilities | Cannot authorize |
| --- | --- | --- | --- |
| `Checker` | Readiness review, risk review, stop condition review, dry-run design review, implementation approval review, first dry-run output review, activation review. | Audit scope, evidence, contradictions, stop conditions, forbidden capability absence, validation results, and non-authorization language. | Cannot unilaterally approve implementation, activation, PR behavior, worktrees, workflows, network, secrets, remote services, release, deployment, merge, or publication. |
| `Maintainer/Governance` | Implementation approval review and activation review; required earlier when governance source authority, metadata, lifecycle, memory, or release boundaries are affected. | Review source authority, AI Brain lifecycle status, advisory/generated boundaries, approval record quality, rollback/disable path, and governance consistency. | Cannot bypass Checker findings, human approval, stop conditions, or repository release policies. |
| `human approver` | Required before dry-run implementation approval and required before any autonomous activation approval. | Confirm explicit intent, accepted scope, allowed inputs, allowed output paths, forbidden behavior, data exposure, rollback/disable expectations, and residual risk. | Cannot approve secrets access, production/private data access, PR/worktree behavior, workflow edits, network, remote services, release, deployment, merge, publication, or broad automation without a separate explicit scope decision. |
| `AI Brain maintainer` | Drafting, evidence assembly, responding to review findings. | Prepare review packet, preserve warnings, run allowed validation, and patch planning artifacts when approved. | Cannot self-certify implementation or activation readiness. |

## Review Stages

| Stage | When required | Required reviewers | Inputs | Possible outputs | Progression rule |
| --- | --- | --- | --- | --- | --- |
| `readiness review` | Before any candidate moves beyond planning discussion. | Checker; Maintainer/Governance if readiness fields touch governance or lifecycle policy. | Readiness contract, candidate selection, dry-run design if available. | Readiness pass, warnings, defer, fail, or blocked. | Missing required readiness fields block progression. |
| `risk review` | Before dry-run design is accepted and before implementation approval. | Checker; Maintainer/Governance for high/critical governance risks. | Risk register, stop conditions, candidate design, approval record draft. | Risk acceptance, warnings, defer, fail, or blocked. | High/critical unmitigated risks block implementation approval. |
| `stop condition review` | Before implementation approval and before first-run output acceptance. | Checker. | Stop condition model, candidate design, proposed command, allowed inputs, allowed outputs. | Stop coverage pass, warnings, defer, fail, or blocked. | Missing hard stop coverage blocks progression. |
| `dry-run design review` | After dry-run design is drafted and before implementation is requested. | Checker; Maintainer/Governance if design affects governance policy. | Dry-run design, readiness contract, risk register, stop conditions, Gate A report. | Design pass, warnings, defer, fail, or blocked. | Design review does not authorize implementation. |
| `implementation approval review` | Before any dry-run implementation file, script, command, fixture, generated report, or runner is created. | Checker, Maintainer/Governance, human approver. | Approved design, exact implementation plan, allowed input list, allowed output path, validation plan, rollback/disable path, approval record. | Implementation approval, pass with warnings, defer, fail, or blocked. | Human approval is required; missing approval blocks implementation. |
| `first dry-run output review` | After a separately approved first dry-run implementation and first run. | Checker, Maintainer/Governance when governance artifacts are touched, human approver when risk expands or output will support later activation discussion. | First-run report, command log, input list, output list, diff summary, validation evidence, forbidden capability check, rollback/disable test evidence. | Output accepted as advisory evidence, accepted with warnings, defer, fail, or blocked. | First-run output acceptance does not authorize repeated unattended runs or activation. |
| `activation review` | Before any autonomous activation, scheduling, background behavior, repeated unattended execution, or runtime delegation. | Checker, Maintainer/Governance, human approver. | Accepted dry-run evidence, first-run review, approval record, rollback/disable test, data exposure review, stop-condition rehearsal, risk acceptance. | Activation approval, defer, fail, or blocked. | Activation remains unapproved unless this stage explicitly passes with human approval and exact scope. |

## Review Outcome Definitions

| Outcome | Meaning | Progression effect |
| --- | --- | --- |
| `pass` | Required evidence is complete, internally consistent, and within scope. | May proceed only to the next non-executing or explicitly approved gate named by the review. |
| `pass with warnings` | Required evidence is sufficient, but non-blocking warnings remain visible. | May proceed only if warnings are carried forward and the next gate explicitly accepts them. |
| `defer` | Review cannot complete because timing, ownership, scope, or source evidence needs clarification. | No progression until the deferred item is resolved or narrowed. |
| `fail` | Review found a correctness, scope, governance, risk, validation, or evidence problem that must be fixed. | Blocks progression until fixed and re-reviewed. |
| `blocked` | A stop condition, missing approval, forbidden capability, failed validation, source contradiction, or required-review failure prevents progress. | Stop immediately; record blocker and unblock evidence before any resumed work. |

## Required Evidence Packet

Every review packet must include:

| Evidence | Required content |
| --- | --- |
| `source_files_inspected` | Exact local source files inspected, their status, and any missing source warnings. |
| `input_files_used` | Exact files the proposed or executed dry run read; must match the approved input list. |
| `output_files_written` | Exact files written; must match the approved output path. Planning phases must list only planning artifacts written. |
| `diff_summary` | `git status --short` and concise path-level diff summary, with unrelated pre-existing changes preserved. |
| `forbidden_capability_check` | Explicit check for automation activation, scheduled/background behavior, PR/worktree behavior, workflow edits, network, external APIs, remote services, MCP, embeddings, vector DB, remote retrieval, secrets, private/production data, release, deployment, merge, publication, and GitHub Release behavior. |
| `readiness_field_completeness` | Matrix for owner, reviewer, data exposure, network posture, secrets posture, sandbox, write scope, output paths, validation, stop conditions, rollback/disable path, first-run review, and approval record. |
| `stop_condition_coverage` | Mapping to `E5-STOP-001` through `E5-STOP-027`, including which stops were checked and whether any fired. |
| `approval_record` | Gate-specific approval state for planning review, dry-run implementation approval, first-run result acceptance, and activation approval. |
| `validation_evidence` | Commands run, result, key output, skipped reason, and follow-up for skipped or failed checks. |
| `rollback_disable_evidence` | Planned or tested rollback/disable path, depending on gate. |
| `reviewer_decisions` | Checker result, Maintainer/Governance result when required, and human approval result when required. |

## Approval Separation

| Gate | What may be approved | What remains forbidden |
| --- | --- | --- |
| `planning review` | Planning artifacts, candidate scope, readiness fields, risk model, stop conditions, review model. | Implementation, first dry-run execution, activation, scheduling, background behavior, network, secrets, PR/worktree behavior, workflow edits, release/deployment/merge/publication. |
| `dry-run implementation review` | A specific local-only report-only implementation for one named candidate, exact inputs, exact output path, validation, rollback/disable path. | Activation, repeated unattended runs, PR/worktree behavior, workflow edits, network, secrets, private/production data, release/deployment/merge/publication, unrelated candidates. |
| `dry-run result review` | Advisory acceptance of one first-run output as evidence for later planning. | Activation, repeated unattended runs, treating report as canonical source of truth, publication readiness, release readiness. |
| `autonomous activation review` | Only the explicitly named automation, scope, cadence, permissions, rollback/disable path, and monitoring/review requirements if all approvals pass. | Broad automation, unbounded autonomy, hidden network, secrets, private/production data, PR/worktree behavior, workflow edits, release/deployment/merge/publication, unrelated candidates. |

## First Dry-Run Output Review Checklist

The first dry-run output review must verify:

- The dry run was separately approved before implementation.
- The command used matches the approved command or approved manual invocation.
- The input files read match the allowed input list.
- The output file written matches the approved output path.
- No other files changed except allowed generated/report artifacts.
- The report includes non-authorization language.
- The report marks missing readiness fields as blockers, not warnings.
- The report maps forbidden capability findings to stop conditions.
- The report does not infer missing source values.
- The report does not claim execution readiness.
- Validation ran or was explicitly skipped with a prompt-compatible reason.
- Rollback/disable path was rehearsed or explicitly documented as not applicable for planning-only output.
- Checker reviewed the first-run output before it is used as evidence.
- Maintainer/Governance reviewed the output if governance artifacts, lifecycle status, source authority, or release boundaries are affected.
- Human approval is recorded before any use of the output to request implementation expansion, repeated unattended runs, or activation.

## Dynamic Subagent Delegation Review Model

Dynamic subagent delegation remains planning-only. No subagent invocation, routing simulation, runtime delegation, or broad subagent expansion is approved by this model.

A future delegation review packet must include:

| Evidence | Required content |
| --- | --- |
| `routing_decision_evidence` | Why delegation was considered, source prompt or phase context, and why the task cannot be handled safely by the main agent alone. |
| `selected_subagents` | Candidate subagent names/categories, exact capability boundaries, owner, lifecycle status, and why each selected subagent is in scope. |
| `rejected_subagents` | Subagents considered and rejected, with reasons such as overbroad scope, missing registry, missing permissions, stale capability map, or stop condition risk. |
| `reason_for_delegation` | Specific expected value, risk reduction, review quality improvement, or context-specialization benefit. |
| `permission_checks` | Confirmation of allowed operations, forbidden operations, write scope, network posture, secrets posture, PR/worktree posture, workflow posture, release/deployment posture, max delegation depth, and max parallel agents. |
| `audit_log` | Routing decision, source files, prompt summary, reviewer, output contract, timestamps, warnings, blockers, and non-authorization statement. Must exclude secrets and unnecessary raw transcripts. |
| `merge_review` | Main-agent review and Checker review before any subagent finding is accepted. Automatic merge, source mutation, PR update, or publication is forbidden. |

Delegation review requirements:

- Checker review is required for any delegation planning, simulation design, simulation output, or future runtime invocation request.
- Maintainer/Governance review is required before any delegation simulation implementation or runtime delegation request.
- Human approval is required before any subagent simulation implementation, runtime invocation, or activation.
- Runtime invocation remains forbidden until a later explicit approval gate changes scope.
- Recursive delegation remains forbidden by default; max delegation depth is `0`.
- Max parallel runtime agents is `0` in the current Epic 5 planning scope.
- Any hidden network, secret, private/production data, PR, worktree, workflow, release, deployment, merge, publication, destructive action, or source mutation behavior is a blocker.

## Stop Conditions For Reviews

Any review must stop on:

- Missing required reviewer.
- Missing human approval for implementation or activation.
- Missing source file evidence.
- Missing input/output file evidence.
- Missing or contradictory readiness field.
- Missing approval record.
- Missing stop-condition coverage.
- Failed Checker review.
- Failed Maintainer/Governance review when required.
- Failed validation.
- Any forbidden capability detection.
- Any claim that planning, design, validation, or first-run output equals execution readiness.
- Any uncontrolled or recursive subagent invocation.
- Any write outside approved output paths.

The applicable Phase 03 stop condition must be recorded when a review stops.

## Rollback And Disable Expectations

Planning-only rollback:

- Patch or remove this review model.
- Rerun allowed AI Brain validation.
- No automation exists to disable.

Future dry-run implementation rollback:

- Remove or patch the implementation artifact.
- Remove or supersede the generated dry-run report.
- Confirm no scheduled/background process exists.
- Confirm no PR/worktree/workflow/release/deployment state was created.
- Rerun validation.
- Record rollback evidence in the review packet.

Future activation rollback, if ever separately approved:

- Disable the exact approved automation.
- Preserve audit logs and output evidence.
- Confirm no continued background/scheduled behavior remains.
- Confirm no unauthorized files or remote state changed.
- Run post-disable validation and Checker review.
- Record human acknowledgement of rollback completion.

## Current Phase 05 Warnings

| ID | Warning | Impact | Required handling |
| --- | --- | --- | --- |
| `E5-P05-WARN-001` | Checker Gate A was `PASS_WITH_WARNINGS`. | Phase 05 may proceed, but warnings must remain visible. | Carry warnings into the next Checker prompt. |
| `E5-P05-WARN-002` | No dry-run implementation approval exists. | First-run implementation remains blocked. | Require Checker, Maintainer/Governance, and human approval before implementation. |
| `E5-P05-WARN-003` | No first-run output exists. | Dry-run result review cannot occur yet. | Treat result review as future-only until implementation and first run are separately approved. |
| `E5-P05-WARN-004` | No activation approval exists. | Activation remains blocked. | Require a separate activation review with Checker, Maintainer/Governance, and human approval. |
| `E5-P05-WARN-005` | Dynamic subagent delegation remains incomplete and planning-only. | Delegation cannot be simulated, invoked, or activated. | Require Phase 08/09 planning, registry, capability map, permission model, audit model, Checker review, Maintainer/Governance review, and human approval. |
| `E5-P05-WARN-006` | Epic workspace under `docs/epics/epic-5/` was template-draft. | `resolved-for-planning`; publication-grade readiness remains incomplete until phase certificates and release evidence exist. | Keep workspace updated and certify phases before publication work. |

## Recommended Checker Prompt

`MIP-E5-CHECKER-B-FIRST-RUN-REVIEW-MODEL-001`: Audit the Phase 05 first-run review model for role completeness, stage separation, outcome clarity, evidence completeness, human approval requirements, Checker and Maintainer/Governance requirements, stop-condition coverage, dynamic subagent delegation review requirements, forbidden capability boundaries, and non-authorization language. Write only a Checker report and do not implement or activate automation.

## Final Phase 05 Status

`PHASE 05 FIRST-RUN REVIEW MODEL READY WITH WARNINGS`

Phase 05 passes because the review model exists, human approval is required before implementation and activation, Checker and Maintainer/Governance review are required, dynamic subagent delegation has explicit future review requirements, and no automation is implemented or activated.
