# Epic 5

## Epic Identity

| Field | Value |
| --- | --- |
| Epic ID | `epic-5` |
| Epic title | Autonomous SDLC Orchestration Planning and Activation Readiness |
| Owner | AI Brain Maintainers |
| Target release version | `v0.5.0` |
| Target branch | `main` |
| Epic branch name | `epic/epic-5-agent-orchestration` |

## Business Goal

Prepare Makdolan's AI Brain and Agent Harness for carefully governed autonomous SDLC orchestration planning without implementing or activating automation. Epic 5 establishes readiness contracts, approval gates, risk models, stop conditions, dry-run design boundaries, and future dynamic subagent delegation readiness.

## Scope

| Item | Description | Owner | Status |
| --- | --- | --- | --- |
| Epic 5 planning package | Define autonomous SDLC orchestration planning boundaries and non-authorization language. | AI Brain Maintainers | `in-progress` |
| Automation candidate planning | Inventory inactive automation candidates and select the safest first dry-run-only candidate. | AI Brain Maintainers | `complete-for-planning` |
| Readiness contract | Define required readiness fields and delegation-specific readiness fields. | AI Brain Maintainers | `complete-for-planning` |
| Risk and stop-condition model | Track critical automation and delegation risks with explicit hard stops. | AI Brain Maintainers | `complete-for-planning` |
| Dry-run-only design | Design the safest first candidate as local-only and report-only without implementation. | AI Brain Maintainers | `complete-for-planning` |
| First-run review model | Define review roles, stages, outcomes, and evidence requirements. | AI Brain Maintainers | `complete-for-planning` |
| Activation gate and approval model | Separate planning, dry-run implementation, one-time execution, and activation approvals. | AI Brain Maintainers | `complete-for-planning` |
| Dynamic subagent delegation readiness | Plan future main-agent initiated delegation while keeping runtime invocation disabled. | AI Brain Maintainers | `complete-for-planning` |
| Subagent runtime reliability planning | Define future reliability requirements, states, promotion gates, and handoff items. | AI Brain Maintainers | `complete-for-planning` |
| Warning analysis and workspace cleanup | Classify Epic 5 warnings and fix safe planning/documentation gaps. | AI Brain Maintainers | `in-progress` |

## Non-Goals

| Non-goal | Reason |
| --- | --- |
| Automation implementation | Epic 5 planning artifacts do not authorize code, runners, scripts, scheduled jobs, or executable automation. |
| Automation activation | Activation requires separate evidence, review, and human approval. |
| Runtime subagent invocation | Dynamic subagent delegation remains planning-only and disabled. |
| Recursive subagent delegation | Max delegation depth remains `0` unless a later explicit approval changes it. |
| PR, worktree, workflow, release, deployment, merge, publication, or GitHub Release behavior | These actions are outside Epic 5 planning scope and remain governed by repository release policy. |
| Network, external API, remote service, remote retrieval, MCP, embeddings, vector DB, or secrets usage | Current Epic 5 work is local planning/governance only. |
| Product runtime feature changes | Epic 5 is AI Brain governance and orchestration planning, not MVP product behavior. |

## Success Measures

| Measure | Target | Evidence |
| --- | --- | --- |
| Candidate planning complete | Safest first candidate selected and ranked candidate inventory exists. | `.ai/brain/agent_harness/orchestration/epic5_automation_candidate_list.md`; `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md` |
| Readiness gates defined | Required readiness fields, statuses, blockers, and delegation-specific fields exist. | `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` |
| Risk and stop conditions defined | Critical forbidden capabilities have explicit risks and stop conditions. | `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md`; `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` |
| Approval separation preserved | Planning approval does not authorize implementation or activation. | `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md`; `.ai/brain/agent_harness/orchestration/epic5_approval_record_template.md` |
| Dynamic delegation remains gated | Delegation readiness exists but runtime invocation remains disabled and future-gated. | `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md`; `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md` |
| Warning analysis completed | Expected warnings are preserved and fix-required planning/documentation gaps are addressed. | `.ai/brain/agent_harness/validation/epic5_warning_analysis_report.md` |

## Source Links

| Source | Purpose |
| --- | --- |
| `AGENTS.md` | Repository rules and Codex workflow. |
| `.ai/brain/governance/source-of-truth-map.md` | AI Brain artifact authority and classification. |
| `.ai/brain/governance/security-preflight.md` | Security, secrets, automation, and session safety. |
| `.ai/brain/governance/validation-profiles.md` | Validation profile selection. |
| `docs/epic-branch-policy.md` | Epic branch, certificate, PR, and release policy. |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | Epic 5 primary planning artifact. |
| `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` | Epic 5 local planning-start boundary. |

## Current Status

| Field | Value |
| --- | --- |
| Status | `active-draft` |
| Current phase | `warning-analysis-and-planning-cleanup` |
| Last updated | `2026-07-05` |
| Last reviewed by | AI Brain Maintainers |

## Notes

- This workspace is populated for planning and no longer template-only.
- Publication, PR update, merge, and GitHub Release readiness are not established.
- Local phase certificates must pass for the current phase-work SHA before any PR publication step.
- Missing dry-run implementation, one-time execution, activation, and dynamic delegation approvals remain expected blockers.
