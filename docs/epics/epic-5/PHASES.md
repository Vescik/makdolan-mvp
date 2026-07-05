# Epic 5 Phases

Use this file to track Epic 5 planning phases, checker gates, blocked implementation decisions, and local certification status.

## Phase Index

| Phase number | Phase name | Goal | Expected files/components | Acceptance criteria | Required tests | Local certificate status | GitHub PR status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `phase-00` | `planning-overview` | Create the Epic 5 planning package and non-authorization boundary. | `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | Planning scope and forbidden capabilities defined. | `npm run brain:health`; `git diff --check` | `certificate-required` | `not-opened` |
| `phase-01` | `automation-candidate-planning` | Inventory automation candidates and recommend the safest first dry-run-only candidate. | `epic5_automation_candidate_list.md`; `epic5_candidate_selection_record.md` | Candidate inventory exists; safest first candidate recommended; all candidates inactive. | `npm run brain:health`; `git diff --check` | `certificate-required` | `not-opened` |
| `phase-02` | `readiness-contract` | Define readiness contract and delegation-specific fields. | `epic5_orchestration_readiness_contract.md` | Missing fields block progression; planning-ready is not execution-ready. | `npm run brain:health`; `git diff --check` | `certificate-required` | `not-opened` |
| `phase-03` | `risk-stop-conditions` | Define automation risk register and stop-condition model. | `epic5_automation_risk_register.md`; `epic5_stop_conditions.md` | Critical risks and forbidden capability stops exist. | `npm run brain:health`; `git diff --check` | `certificate-required` | `not-opened` |
| `checker-a` | `scope-readiness-risk-audit` | Audit phases 01-03. | `epic5_checker_gate_a_scope_readiness_risk_report.md` | Gate A passes or blocks Phase 04. | `npm run brain:health`; `git diff --check` | `checker-report-created` | `not-opened` |
| `phase-04` | `dry-run-design` | Design the safest first candidate as dry-run-only. | `epic5_dry_run_design.md` | Design is local-only, report-only, and non-executing. | `npm run brain:health`; `git diff --check` | `certificate-required` | `not-opened` |
| `phase-05` | `first-run-review-model` | Define review model before any first dry-run implementation or activation. | `epic5_first_run_review_model.md` | Checker, Maintainer/Governance, and human approval are required before implementation or activation. | `npm run brain:health`; `git diff --check` | `certificate-required` | `not-opened` |
| `checker-b` | `dry-run-review-audit` | Audit dry-run design and first-run review model. | `epic5_checker_gate_b_dry_run_review_report.md` | Gate B passes or blocks Phase 06. | `npm run brain:health`; `git diff --check` | `checker-report-created` | `not-opened` |
| `phase-06` | `activation-gate` | Define activation gate and approval record model. | `epic5_activation_gate.md`; `epic5_approval_record_template.md` | Approval types are separated; template is not approval. | `npm run brain:health`; `git diff --check` | `certificate-required` | `not-opened` |
| `checker-c` | `activation-gate-audit` | Audit activation gate and approval model. | `epic5_checker_gate_c_activation_gate_report.md` | Phase 07 is blocked without named human approval. | `npm run brain:health`; `git diff --check` | `checker-report-created` | `not-opened` |
| `phase-07` | `limited-dry-run-implementation-gate` | Check whether valid approval exists before implementation. | No implementation files written; blocked status only. | Missing approval blocks implementation. | Source inspection; no implementation validation required. | `certificate-required` | `not-opened` |
| `phase-08` | `dynamic-subagent-delegation-readiness` | Plan future dynamic subagent delegation while keeping runtime invocation disabled. | `epic5_dynamic_subagent_delegation_readiness.md` | Delegation planned; runtime invocation not implemented; recursive delegation forbidden. | `npm run brain:health`; `npm run brain:index`; `git diff --check` | `certificate-required` | `not-opened` |
| `phase-09` | `subagent-runtime-reliability-expansion-planning` | Plan future subagent runtime reliability and expansion. | `epic5_subagent_runtime_reliability_expansion_plan.md` | Expansion planning-only; runtime invocation not implemented; automatic invocation future-gated. | `npm run brain:health`; `npm run brain:index`; `git diff --check` | `certificate-required` | `not-opened` |
| `phase-10` | `warning-analysis-and-planning-cleanup` | Gather warnings, classify expected vs fix-required, and fix safe planning/documentation gaps. | `epic5_planning_start.md`; `epic5_warning_analysis_report.md`; `docs/epics/epic-5/*` | Expected blockers preserved; fix-required documentation gaps resolved. | `npm run brain:health`; `npm run brain:index`; `git diff --check` | `certificate-required` | `not-opened` |

## Current Gate Summary

| Gate | Result | Notes |
| --- | --- | --- |
| Checker Gate A | `PASS_WITH_WARNINGS` | Allowed Phase 04 planning. |
| Checker Gate B | `PASS_WITH_WARNINGS` | Allowed Phase 06 planning. |
| Checker Gate C | `PASS_WITH_WARNINGS` | Blocks Phase 07 until named human approval exists. |
| Phase 07 implementation | `blocked` | No valid human approval record exists. |

## Active Blockers

| Blocker | Impact | Resolution path |
| --- | --- | --- |
| No dry-run implementation approval | Blocks any implementation of the first dry-run candidate. | Candidate-specific approval record with Checker, Maintainer/Governance, and human approval. |
| No one-time dry-run execution approval | Blocks first dry-run execution even if implementation is later approved. | Separate one-time execution approval after implementation approval. |
| No autonomous activation approval | Blocks activation, scheduling, background behavior, and runtime delegation. | Full activation evidence and human approval. |
| Dynamic subagent delegation incomplete | Blocks simulation, runtime invocation, and automatic invocation. | Registry, capability map, permission model, audit model, review gates, and explicit approval. |
| Local phase certification gate | Blocks PR publication readiness until certificates pass for the current phase-work SHA. | Certify each phase after local review and validation. |

## Certification Status

| Field | Value |
| --- | --- |
| Workspace status | `active-draft` |
| Phase certificates | `required-before-publication` |
| Final release certificate | `not-created` |
| Publication readiness | `blocked` |
| Release readiness | `blocked` |

## Phase Notes

- Planning warnings around missing `epic5_planning_start.md` were addressed by creating that artifact on 2026-07-05.
- The Epic 5 workspace was populated from template placeholders on 2026-07-05.
- Approval and activation blockers are expected and must not be bypassed.
