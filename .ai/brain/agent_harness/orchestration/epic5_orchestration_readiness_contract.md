# Epic 5 Orchestration Readiness Contract

| Field | Value |
| --- | --- |
| artifact_class | `canonical` |
| lifecycle_status | `draft` |
| owner_role | `AI Brain maintainers` |
| domain | `AI Brain orchestration planning` |
| epic | `epic-5` |
| phase | `phase-02-orchestration-readiness-contract-completion` |
| prompt_id | `MIP-E5-PHASE02-READINESS-CONTRACT-001` |
| build_loop_mode | `planning-only` |
| created | `2026-07-05` |
| last_reviewed | `2026-07-05` |
| review_after | `2026-08-05` |

## Purpose

This contract defines the required readiness fields and status gates before any Epic 5 automation candidate can move toward dry-run design, dry-run implementation, or activation.

It is a planning/readiness contract only. It does not implement automation, activate automation, create runtime code, modify workflows, use network, call external APIs, use remote services, introduce MCP, introduce embeddings, introduce vector DB, access secrets, or claim execution readiness.

## Sources Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Defines Epic 5 planning/readiness scope and approval separation. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_candidate_list.md` | `inspected` | Defines inactive candidates and first-candidate safety analysis. |
| `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md` | `inspected` | Selects Readiness Contract Completeness Checker as safest first candidate for future dry-run-only design. |
| `.ai/brain/agent_harness/handoff/epic5_handoff_packet.md` | `inspected` | Requires owner, reviewer, posture, output, validation, stop conditions, rollback, first-run review, data exposure, and approval record fields. |
| `.ai/brain/agent_harness/orchestration/epic5_handoff_requirements.md` | `inspected` | Requires warnings, readiness boundaries, active contradictions/gaps, and first-run review expectations. |

## Scope

This contract applies to every Epic 5 automation candidate, including:

- Readiness Contract Completeness Checker.
- Epic Handoff Consistency Dry-Run Reviewer.
- Stop Condition Coverage Reviewer.
- First-Run Review Checklist Generator.
- Local Agent Harness Drift Scanner.
- Dynamic Subagent Delegation Readiness.
- Subagent Registry and Capability Map Readiness.
- Main-Agent Subagent Routing Dry-Run Simulator.
- Any later Epic 5 automation candidate added by explicit planning approval.

## Required Readiness Fields

Every candidate must define the fields below before it can progress beyond `incomplete`.

| Field | Required content | Missing-field effect |
| --- | --- | --- |
| `owner` | Human owner or accountable maintainer role responsible for scope, review, and rollback decisions. | Blocks `planning-ready`. |
| `reviewer` | Checker, Maintainer/Governance reviewer, or human reviewer required for the next gate. | Blocks `planning-ready`. |
| `data_exposure` | Exact repository data inspected, whether any data leaves the local checkout, and explicit private/production/user/payment/auth data exclusion. | Blocks `planning-ready`; any private/production data need blocks until separately approved. |
| `network_posture` | `none` by default; any network use must be explicitly approved in a later scope decision. | Blocks `planning-ready` if undefined; non-`none` blocks Epic 5 planning scope. |
| `secrets_posture` | `none`; candidate must not read `.env.local`, credentials, tokens, auth headers, or secret values. | Blocks `planning-ready`; any secret requirement blocks until separate security approval. |
| `sandbox` | Local execution boundary such as read-only inspection, report-only output, or approved dry-run scope. | Blocks `planning-ready`. |
| `write_scope` | Exact files or directories a future dry run may write, or `none`. Must exclude runtime code, workflows, PR automation, releases, deployments, worktrees, and secrets. | Blocks `dry-run-design-ready` if undefined. |
| `output_paths` | Approved report or planning output paths. Generated reports must be marked generated/advisory unless promoted by governance. | Blocks `dry-run-design-ready` if undefined. |
| `validation` | Commands, audits, fixtures, and review checks required for the candidate's current gate. | Blocks `planning-ready` if absent; blocks progression if validation fails. |
| `stop_conditions` | Conditions that halt planning, dry-run design, implementation, first-run review, or activation. | Blocks `planning-ready` if absent. |
| `rollback_disable_path` | How to revert planning artifacts, remove/supersede reports, disable future runs, cancel active work, and recover output state. | Blocks `dry-run-design-ready` if absent. |
| `first_run_review` | Required first-run audit: output audit, diff audit, secret scan, data exposure check, stop-condition rehearsal, rollback/disable test, owner review, Checker review, and human approval when needed. | Blocks `dry-run-implementation-approved` if absent. |
| `approval_record` | Artifact path and required signatures/statuses for planning approval, dry-run implementation approval, and activation approval. | Blocks `dry-run-design-ready` if absent. |

## Delegation-Specific Readiness Fields

Future dynamic subagent delegation candidates must define the additional fields below. Missing delegation fields block delegation candidate progression even when the general readiness fields are complete.

| Field | Required content | Missing-field effect |
| --- | --- | --- |
| `delegation_authority` | Who or what may decide to request a subagent, under which explicit approval boundary. | Blocks delegation `planning-ready`. |
| `invocation_mode` | `planning-only`, `simulation-only`, `manual-approved`, or a later explicitly approved mode. Runtime invocation is forbidden in current scope. | Blocks delegation `planning-ready`; runtime modes block until later approval. |
| `subagent_registry` | Source path and lifecycle status for allowed subagent categories, owners, purposes, limits, and expiry behavior. | Blocks delegation `dry-run-design-ready`. |
| `capability_map` | Mapping of candidate task types to subagent capabilities, forbidden tasks, review levels, and validation expectations. | Blocks delegation `dry-run-design-ready`. |
| `permission_model` | Allowed, caution, restricted, and forbidden operations for each subagent category, including network, secrets, git, PR, workflow, release, and write constraints. | Blocks delegation `dry-run-design-ready`. |
| `max_delegation_depth` | Maximum delegation chain depth. Default must be `0` for no chained delegation unless later explicitly approved. | Blocks delegation `planning-ready`. |
| `max_parallel_agents` | Maximum number of subagents that may be planned or simulated concurrently. Default must be `0` for no runtime agents in current planning scope. | Blocks delegation `planning-ready`. |
| `trigger_rules` | Conditions where the main agent may consider delegation in planning or simulation. | Blocks delegation `planning-ready`. |
| `prohibited_triggers` | Conditions that must never trigger delegation, including secrets, production/private data, release, deployment, PR automation, worktrees, destructive operations, networked services, MCP, embeddings, vector DB, or unresolved source conflicts. | Blocks delegation `planning-ready`. |
| `output_contract` | Required subagent output fields, evidence, confidence, warnings, blockers, validation, and non-authorization language. | Blocks delegation `dry-run-design-ready`. |
| `merge_policy` | How subagent findings are reviewed by the main agent and Checker before any recommendation is accepted. Must forbid automatic merge, PR update, or source mutation. | Blocks delegation `dry-run-design-ready`. |
| `audit_log` | What routing, prompt, source, output, reviewer, and decision metadata must be recorded without secrets or raw transcripts. | Blocks delegation `dry-run-design-ready`. |
| `failure_behavior` | What happens when a subagent is unavailable, contradicts sources, returns low-confidence output, exceeds scope, or hits a stop condition. | Blocks delegation `dry-run-design-ready`. |
| `review_requirement` | Checker, owner, Maintainer/Governance, and human review requirements for simulation, dry run, and future activation. | Blocks delegation `planning-ready`. |
| `delegation_stop_conditions` | Delegation-specific hard stops, including missing registry, missing permissions, missing audit path, over-broad trigger, chain delegation, hidden network use, secret exposure, private data, PR behavior, worktree behavior, or release/deployment claims. | Blocks delegation `planning-ready`. |

## Readiness Statuses

| Status | Meaning | Allowed actions | Not allowed |
| --- | --- | --- | --- |
| `incomplete` | Required readiness fields are missing, contradictory, stale, unreviewed, or unsafe. | Continue planning and fill missing fields. | Dry-run design, implementation, activation, repeated runs, PR behavior, worktrees, workflow edits, network, secrets, release, deployment. |
| `planning-ready` | Required planning fields are present and internally consistent for a candidate. | Discuss planning, refine scope, request Checker review, define dry-run design. | Execution, implementation, activation, scheduling, background behavior, PR behavior, worktrees, workflow edits, network, secrets, release, deployment. |
| `dry-run-design-ready` | Planning is complete enough to design a local-only, report-only dry-run. | Draft dry-run design and approval packet. | Implementing the dry run, running automation, activation, background/scheduled runs, PR behavior, worktrees, network, secrets. |
| `dry-run-implementation-approved` | A specific dry-run implementation has explicit approval, output path, validation, stop conditions, and review plan. | Implement the approved local-only report-only dry-run within exact scope. | Activation, repeated unattended runs, PR behavior, worktrees, workflow edits, network, secrets, release, deployment, unrelated automation. |
| `activation-approved` | A specific automation has passed dry-run evidence, first-run review, stop-condition rehearsal, rollback/disable test, owner review, Checker review, Maintainer/Governance review, and human approval. | Activate only the explicitly approved automation within the approved scope. | Broad automation, unrelated candidates, hidden network use, secrets, private/production data, release/deployment, branch protection bypass, unapproved PR/worktree behavior. |

`planning-ready` does not mean execution-ready. It only means planning fields are complete enough to continue non-executing design work.

## Candidate Progression Gates

### Gate 1: Incomplete To Planning-Ready

Required:

- All general readiness fields are defined.
- Candidate-specific fields are defined.
- Delegation-specific fields are defined when the candidate involves subagents or routing.
- Network posture is `none`.
- Secrets posture is `none`.
- Data exposure excludes private, production, user, payment, auth, and secret data.
- Stop conditions are explicit.
- Planning approval record exists or is explicitly planned.

### Gate 2: Planning-Ready To Dry-Run-Design-Ready

Required:

- Output paths are approved.
- Write scope is exact and report-only.
- Rollback/disable path is complete.
- Validation method is complete.
- Failure behavior is complete.
- Checker review requirement is named.
- Non-authorization language is present.

### Gate 3: Dry-Run-Design-Ready To Dry-Run-Implementation-Approved

Required:

- Explicit dry-run implementation approval.
- Approved implementation scope.
- Approved report path.
- No workflow edits.
- No runtime code outside approved local report-only tooling.
- No PR behavior.
- No worktrees.
- No network.
- No secrets.
- No background or scheduled behavior.
- Validation commands and expected evidence are defined.

### Gate 4: Dry-Run-Implementation-Approved To Activation-Approved

Required:

- Dry-run evidence.
- Output audit.
- Diff audit.
- Secret scan.
- Data exposure review.
- Stop-condition rehearsal.
- Rollback/disable test.
- Owner review.
- Checker review.
- Maintainer/Governance review.
- Human approval record.
- Explicit activation scope.

## Blocking Conditions

Any item below blocks candidate progression:

- Missing required readiness field.
- Missing delegation-specific field for a delegation candidate.
- Undefined owner or reviewer.
- Undefined data exposure.
- Any private, production, user, payment, auth, credential, token, or secret data requirement.
- Network posture other than `none` without separate explicit approval.
- Secrets posture other than `none`.
- Undefined sandbox, write scope, output path, validation, stop conditions, rollback/disable path, first-run review, or approval record.
- Workflow edit requirement.
- Runtime code requirement before explicit dry-run implementation approval.
- Scheduled/background behavior.
- Automatic PR creation or update.
- Worktree orchestration.
- Deployment, release, merge, publication, GitHub Release, or branch protection behavior.
- MCP, embeddings, vector DB, remote retrieval, external APIs, or remote services.
- Failed validation.
- Missing Checker review where required.
- Missing human approval where required.
- Source-of-truth conflict, unresolved contradiction, stale evidence, weak evidence, missing metadata, or readiness overclaim.
- Any claim that `planning-ready` means execution-ready.

## First Candidate Baseline: Readiness Contract Completeness Checker

| Field | Baseline |
| --- | --- |
| owner | `AI Brain maintainers` |
| reviewer | `Checker plus Maintainer/Governance review before implementation approval` |
| data_exposure | Repository planning/readiness docs only; no private, production, user, payment, auth, or secret data. |
| network_posture | `none` |
| secrets_posture | `none` |
| sandbox | Local read-only inspection; future report-only output if explicitly approved. |
| write_scope | None in Phase 02. Future dry-run may write one approved report path only. |
| output_paths | Not approved in Phase 02; must be defined before `dry-run-design-ready`. |
| validation | `npm run brain:health`, `git diff --check`, future deterministic report audit if implementation is approved. |
| stop_conditions | Missing required field, forbidden capability, failed validation, source conflict, secret/private data exposure risk, workflow/PR/worktree/release/deployment claim, or readiness overclaim. |
| rollback_disable_path | Patch or revert planning docs; remove or supersede future generated reports; no active automation exists to disable in Phase 02. |
| first_run_review | Not applicable until dry-run implementation is approved; future first run requires output audit, diff audit, secret scan, data exposure check, stop-condition rehearsal, rollback/disable test, owner review, Checker review, and human approval if risk expands. |
| approval_record | Planning approval exists through this contract draft; dry-run implementation and activation approvals do not exist. |
| current_status | `planning-ready` after this contract is reviewed; not execution-ready. |

## Dynamic Delegation Baseline

| Field | Baseline |
| --- | --- |
| delegation_authority | Codex main agent may propose delegation only in planning/simulation after explicit prompt or approved phase scope. |
| invocation_mode | `planning-only`; runtime invocation forbidden. |
| subagent_registry | Not approved for runtime use; future registry design required. |
| capability_map | Not complete; future capability map required. |
| permission_model | Must inherit Epic 4 permission matrix and deny network, secrets, PR, workflow, worktree, release, deployment, and destructive behavior by default. |
| max_delegation_depth | `0` for current planning; no chained delegation. |
| max_parallel_agents | `0` for current planning; no runtime parallel agents. |
| trigger_rules | Future planning may define simulation-only triggers for task type, risk, review need, or domain specialization. |
| prohibited_triggers | Secrets, private/production data, release/deployment, PR automation, worktrees, destructive operations, networked services, MCP, embeddings, vector DB, unresolved source conflict, or human approval gaps. |
| output_contract | Future design required; must include evidence, confidence, blockers, warnings, validation, and non-authorization language. |
| merge_policy | No automatic merge or source mutation; main agent and Checker must review any subagent output before use. |
| audit_log | Future design required; must exclude secrets and unnecessary raw transcripts. |
| failure_behavior | Stop and escalate on unavailable subagent, contradiction, low confidence, scope exceedance, missing audit, or stop condition. |
| review_requirement | Checker, Maintainer/Governance, and human approval before any runtime delegation. |
| delegation_stop_conditions | Missing registry, missing permissions, missing audit path, over-broad trigger, chain delegation, hidden network use, secret exposure, private data, PR behavior, worktree behavior, or release/deployment claim. |
| current_status | `incomplete`; delegation is planning-only and not ready for dry-run design or implementation. |

## Platform Matrix

| Platform | Impact | Validation expectation |
| --- | --- | --- |
| iOS | No app or native runtime impact. | Native validation not required for planning-only docs. |
| Android | No app or native runtime impact. | Native validation not required for planning-only docs. |
| Web | No app runtime impact. | Web build not required for planning-only docs, but full gate may still run for automation-sensitive governance confidence. |

## Validation Expectations

For this contract and related AI Brain governance/readiness docs:

- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- `bash scripts/diff-gate.sh` for automation-sensitive or full-gate readiness work.

## Explicit Non-Authorization

This contract does not authorize implementation, automation activation, scheduled/background behavior, autonomous SDLC loops, worktree orchestration, automatic PR behavior, CI repair automation, developer/creator agents, dynamic subagent runtime invocation, remote services, external APIs, MCP, embeddings, vector DB, deployment, release, publication, merge, production access, private data access, secrets access, or GitHub Release creation.
