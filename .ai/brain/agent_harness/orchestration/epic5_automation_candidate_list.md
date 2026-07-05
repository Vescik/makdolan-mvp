# Epic 5 Automation Candidate Inventory

| Field | Value |
| --- | --- |
| artifact_class | `advisory` |
| lifecycle_status | `draft` |
| owner_role | `AI Brain maintainers` |
| domain | `AI Brain orchestration planning` |
| epic | `epic-5` |
| phase | `phase-01-automation-candidate-planning` |
| prompt_id | `MIP-E5-PHASE01-CANDIDATE-PLANNING-001` |
| build_loop_mode | `planning-only` |
| created | `2026-07-05` |
| last_reviewed | `2026-07-05` |
| review_after | `2026-08-05` |

## Purpose

This inventory records inactive Epic 5 automation candidates for planning and readiness analysis. It does not implement, activate, schedule, deploy, run, or approve automation.

All candidates remain inactive until a later explicit approval gate authorizes a specific next step. Planning approval does not authorize dry-run implementation, and dry-run implementation approval does not authorize autonomous activation.

## Sources Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Primary Epic 5 planning package. |
| `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` | `available-post-audit` | Created during 2026-07-05 warning analysis to resolve missing source-list drift going forward; this inventory preserves that earlier Phase 01 did not infer missing content. |
| `.ai/brain/agent_harness/handoff/epic5_handoff_packet.md` | `inspected` | Canonical Epic 4 to Epic 5 handoff. |
| `.ai/brain/agent_harness/orchestration/epic5_handoff_requirements.md` | `inspected` | Defines required Epic 5 handoff sections and warnings. |

## Operating Boundaries

- Planning only.
- No automation implementation.
- No automation activation.
- No scheduled or background behavior.
- No worktrees.
- No automatic PR behavior.
- No workflow edits.
- No network, external APIs, remote services, MCP, embeddings, vector DB, or secrets.
- All candidates are inactive.
- No execution readiness claim is made.

## Ranking Criteria

Candidates are ranked by:

1. Local-only feasibility.
2. Report-only feasibility.
3. No-network and no-secret posture.
4. No source-code, workflow, PR, worktree, release, or deployment mutation.
5. Determinism and reversibility.
6. Low chance of being mistaken for autonomous activation.
7. Direct usefulness as a readiness gate for later phases.

## Candidate Inventory

### 1. Readiness Contract Completeness Checker

| Field | Value |
| --- | --- |
| Name | `Readiness Contract Completeness Checker` |
| Purpose | Check whether a future automation readiness contract includes required fields before any implementation or activation discussion proceeds. |
| Desired value | Prevents missing owner, reviewer, trigger, cadence, sandbox, network, secrets, output path, write scope, validation, stop conditions, rollback/disable path, first-run review, data exposure, approval record, source boundaries, or Checker requirements. |
| Risk level | `low` |
| Data exposure | Repository planning docs only; no private, production, user, payment, auth, or secret data. |
| Network posture | `none` |
| Secrets posture | `none`; must not read `.env.local` or secret values. |
| Sandbox | Local read-only inspection plus optional report-only output path if later approved. |
| Write scope | Planning phase: this inventory only. Future dry-run candidate: one report under an approved `.ai/brain/agent_harness/orchestration/` or `.ai/brain/release_orchestrator/validation/` path. |
| Output paths | Planned report path to be defined in Phase 02 or Phase 04; no report generated in Phase 01. |
| Reversibility | High; planning docs can be patched or reverted. A future report-only output can be deleted or superseded. |
| Validation method | `npm run brain:health`, `git diff --check`, and a future deterministic fixture/report audit if implementation is explicitly approved. |
| Approval requirement | Planning approval now; separate explicit dry-run implementation approval later; separate autonomous activation approval after successful dry-run evidence. |
| Safe as first candidate? | `yes`; safest because it is local-only, report-only, non-mutating, no-network, no-secret, and directly enforces readiness boundaries. |

### 2. Epic Handoff Consistency Dry-Run Reviewer

| Field | Value |
| --- | --- |
| Name | `Epic Handoff Consistency Dry-Run Reviewer` |
| Purpose | Review whether an epic handoff preserves required source links, validation evidence, blockers, warnings, active contradictions, gaps, and explicit non-authorization language. |
| Desired value | Reduces stale or incomplete handoffs before phase planning or transfer to another agent. |
| Risk level | `low` |
| Data exposure | Repository handoff and planning docs only. |
| Network posture | `none` |
| Secrets posture | `none`; must not read secret files or values. |
| Sandbox | Local read-only inspection plus optional report-only output if later approved. |
| Write scope | Planning phase: none beyond this inventory. Future dry-run candidate: one consistency report. |
| Output paths | Candidate report under `.ai/brain/agent_harness/handoff/` or `.ai/brain/agent_harness/orchestration/`, exact path to be approved later. |
| Reversibility | High; report-only output can be removed or superseded. |
| Validation method | Targeted file audit, `npm run brain:health`, `git diff --check`; future fixture tests if scripted later. |
| Approval requirement | Requires dry-run design approval before any implementation because stale-handoff claims can affect planning confidence. |
| Safe as first candidate? | `possible but not first`; safe if report-only, but less foundational than readiness contract completeness. |

### 3. Stop Condition Coverage Reviewer

| Field | Value |
| --- | --- |
| Name | `Stop Condition Coverage Reviewer` |
| Purpose | Check whether planning and readiness artifacts include stop conditions for security, source conflicts, stale evidence, automation, PR, worktree, CI, release, remote service, and data exposure risks. |
| Desired value | Prevents unsafe work from moving forward without explicit blockers and unblock evidence. |
| Risk level | `low-to-medium` |
| Data exposure | Repository governance, planning, and risk docs only. |
| Network posture | `none` |
| Secrets posture | `none` |
| Sandbox | Local read-only inspection plus report-only output if later approved. |
| Write scope | Future report-only output only. |
| Output paths | Candidate report under `.ai/brain/agent_harness/orchestration/` or `docs/epics/epic-5/`. |
| Reversibility | High; reports can be patched, removed, or superseded. |
| Validation method | Stop-condition checklist audit, `npm run brain:health`, `git diff --check`; future fixtures if implemented. |
| Approval requirement | Requires Checker review because missing stop conditions may become phase blockers. |
| Safe as first candidate? | `not first`; valuable but it depends on readiness and risk artifacts that are not fully completed in Phase 01. |

### 4. First-Run Review Checklist Generator

| Field | Value |
| --- | --- |
| Name | `First-Run Review Checklist Generator` |
| Purpose | Produce a checklist template for reviewing a first dry-run output before repeated runs or activation discussions. |
| Desired value | Standardizes dry-run evidence review, including output audit, diff audit, secret scan, data exposure check, stop-condition rehearsal, rollback/disable test, owner review, Checker review, and human approval. |
| Risk level | `medium` |
| Data exposure | Planning docs only if template-only; future use may touch dry-run reports. |
| Network posture | `none` |
| Secrets posture | `none`; may require a secret-scan result name but not secret values. |
| Sandbox | Local docs/template generation only if approved. |
| Write scope | Future template or checklist document only. |
| Output paths | Candidate checklist under `.ai/brain/agent_harness/orchestration/` or `.ai/brain/templates/` if later approved. |
| Reversibility | High for template docs; medium if future runs depend on the checklist. |
| Validation method | Template metadata audit, `npm run brain:health`, `git diff --check`. |
| Approval requirement | Requires planning and Checker approval before use as a gate artifact. |
| Safe as first candidate? | `not first`; it is useful after the readiness contract fields and first candidate design are stable. |

### 5. Local Agent Harness Drift Scanner

| Field | Value |
| --- | --- |
| Name | `Local Agent Harness Drift Scanner` |
| Purpose | Compare Agent Harness planning artifacts against source-of-truth boundaries to detect stale language, missing non-authorization warnings, or drift from Epic 4 contracts. |
| Desired value | Helps keep Epic 5 planning aligned with Epic 4 Agent Harness constraints. |
| Risk level | `medium` |
| Data exposure | Repository AI Brain docs only. |
| Network posture | `none` |
| Secrets posture | `none` |
| Sandbox | Local read-only scan with optional report-only output if later approved. |
| Write scope | Future drift report only. No source edits. |
| Output paths | Candidate report under `.ai/brain/agent_harness/validation/` or `.ai/brain/agent_harness/orchestration/`. |
| Reversibility | High for reports; recommendations remain advisory until accepted. |
| Validation method | Source-path audit, generated/advisory classification audit, `npm run brain:health`, `git diff --check`. |
| Approval requirement | Requires Checker review because drift findings could be mistaken for mandatory policy changes. |
| Safe as first candidate? | `not first`; useful after Phase 02/03 artifacts exist, but broader than the contract completeness checker. |

### 6. Dynamic Subagent Delegation Readiness

| Field | Value |
| --- | --- |
| Name | `Dynamic Subagent Delegation Readiness` |
| Purpose | Plan readiness for future main-agent-initiated subagent delegation without requiring explicit user prompt instructions for each subagent. |
| Desired value | Enables future routing decisions to specialized agents while preserving source authority, permissions, audit trail, and stop conditions. |
| Risk level | `high` |
| Data exposure | Planning docs only at this phase; future runtime may expose task context to subagents and requires stricter review. |
| Network posture | `none` in planning; future runtime must be separately approved. |
| Secrets posture | `none`; runtime delegation must never include secrets or private data without explicit approved handling. |
| Sandbox | Planning-only; future simulation may be local read-only and report-only. |
| Write scope | Planning docs only. No runtime invocation, no dynamic profile creation, no automatic spawning. |
| Output paths | Future policy, registry, routing simulation, and audit design docs under `.ai/brain/agent_harness/subagents/` or `.ai/brain/agent_harness/orchestration/`. |
| Reversibility | High for planning; lower for runtime behavior, which is why runtime remains forbidden. |
| Validation method | Policy review, permission model audit, stop-condition audit, Checker review, `npm run brain:health`, `git diff --check`. |
| Approval requirement | Planning approval only now; runtime requires separate dry-run simulation approval and later activation approval. |
| Safe as first candidate? | `no`; important but too broad and too easy to confuse with active subagent invocation. |

### 7. Subagent Registry And Capability Map Readiness

| Field | Value |
| --- | --- |
| Name | `Subagent Registry And Capability Map Readiness` |
| Purpose | Plan a future registry and capability map for specialized local subagents, including allowed tasks, permissions, review levels, and escalation triggers. |
| Desired value | Creates a stable basis for later routing simulation and main-agent delegation decisions. |
| Risk level | `medium-to-high` |
| Data exposure | Planning docs only at this phase. |
| Network posture | `none` |
| Secrets posture | `none` |
| Sandbox | Planning-only; future registry validation should be local read-only/report-only. |
| Write scope | Future planning docs only unless explicitly approved. |
| Output paths | Candidate registry docs under `.ai/brain/agent_harness/subagents/` or `.ai/brain/agent_harness/orchestration/`. |
| Reversibility | High for docs; runtime use requires separate gates. |
| Validation method | Registry completeness audit, permission review, Checker review, `npm run brain:health`, `git diff --check`. |
| Approval requirement | Planning and Checker approval before use by routing simulation; separate activation approval before runtime use. |
| Safe as first candidate? | `no`; foundational for subagent work but not as safe as a simple readiness completeness checker. |

### 8. Main-Agent Subagent Routing Dry-Run Simulator

| Field | Value |
| --- | --- |
| Name | `Main-Agent Subagent Routing Dry-Run Simulator` |
| Purpose | Simulate which subagent category the Codex main agent would choose for sample tasks without invoking subagents or executing delegated work. |
| Desired value | Tests routing policy quality before any dynamic delegation runtime behavior exists. |
| Risk level | `high` |
| Data exposure | Planning sample tasks only; must not include secrets, private data, production data, or raw transcripts. |
| Network posture | `none` |
| Secrets posture | `none` |
| Sandbox | Future simulation must be local-only, read-only, report-only, and fixture-based. |
| Write scope | Future simulation report only. No subagent invocation, no runtime delegation, no PR/worktree behavior. |
| Output paths | Candidate report under `.ai/brain/agent_harness/subagents/` or `.ai/brain/agent_harness/orchestration/`. |
| Reversibility | High for reports; runtime implications require strict non-authorization language. |
| Validation method | Fixture review, routing output audit, stop-condition audit, Checker review, `npm run brain:health`, `git diff --check`; full gate if scripted later. |
| Approval requirement | Requires prior delegation policy, registry, permission model, audit trail, and Checker approval. |
| Safe as first candidate? | `no`; should follow delegation readiness and registry planning because it can imply runtime routing if introduced too early. |

## Ranked Candidate List

| Rank | Candidate | Safety rationale |
| --- | --- | --- |
| 1 | Readiness Contract Completeness Checker | Lowest risk, directly enforces prerequisite completeness, can remain local-only/report-only/non-mutating. |
| 2 | Epic Handoff Consistency Dry-Run Reviewer | Low risk and useful for handoff quality, but less foundational than readiness contract completeness. |
| 3 | Stop Condition Coverage Reviewer | Valuable safety check, but depends on risk and readiness artifacts that are still being planned. |
| 4 | Automation Risk Register Completeness Checker | Low implementation risk if report-only, but requires the Epic 5 risk register model to exist first. |
| 5 | Approval Record Completeness Checker | Low technical risk, but approval semantics must be defined before checking them. |
| 6 | First-Run Review Checklist Generator | Useful but should follow readiness and approval model completion. |
| 7 | Local Agent Harness Drift Scanner | Broader scope and more likely to produce advisory findings that need governance triage. |
| 8 | Subagent Registry And Capability Map Readiness | Important, but tied to future delegation architecture and permission complexity. |
| 9 | Dynamic Subagent Delegation Readiness | Strategically important but high risk if mistaken for runtime delegation. |
| 10 | Main-Agent Subagent Routing Dry-Run Simulator | Highest risk among dry-run candidates because it depends on unresolved registry, policy, audit, and approval design. |

## Recommended First Candidate

The recommended first candidate is the Readiness Contract Completeness Checker.

Reason: it is the narrowest candidate that directly improves safety for every later Epic 5 phase. It can be designed as local-only, report-only, no-network, no-secrets, no-source-code-edits, no-workflow-edits, no-PR-behavior, no-worktrees, no-background-execution, and no-activation.

## Dynamic Subagent Delegation Treatment

Dynamic subagent delegation remains a major future direction for Epic 5. It matters because future Codex work can become more effective if the main agent can identify when specialized local reviewers, planners, verifiers, or maintainers are needed.

It is not first because it requires more prerequisites than the readiness checker:

- Delegation policy.
- Subagent registry.
- Capability map.
- Permission model.
- Routing simulation design.
- Audit trail.
- Stop-condition coverage.
- Checker gate.
- Human approval path.

Runtime invocation remains forbidden.

## Broad Subagent Expansion Deferral

Broad subagent expansion is deferred because developer/creator agents, CI repair loops, knowledge update loops, implicit selection, and routing simulation can change how work is delegated and trusted. Those capabilities require stronger permission boundaries, review levels, audit evidence, failure handling, and approval records before they can be safely implemented or activated.

## Readiness Gap Status

Status as of 2026-07-05 warning analysis:

| Gap | Current status | Evidence or follow-up |
| --- | --- | --- |
| Requested source `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` was missing. | `resolved-for-future-planning` | `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` now exists. Earlier Checker reports remain historical. |
| Epic 5 workspace was template-draft. | `resolved-for-planning` | `docs/epics/epic-5/` has populated planning workspace files. Publication readiness still requires phase certificates. |
| Phase 02 readiness contract fields were not completed. | `resolved-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` exists. Missing fields still block future candidate progression. |
| Phase 03 risk register and stop-condition planning were not completed. | `resolved-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` and `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` exist. |
| Approval record template was not completed. | `resolved-for-planning` | `.ai/brain/agent_harness/orchestration/epic5_approval_record_template.md` exists and remains non-operative. |
| No dry-run report schema or approved output path exists yet. | `partially-resolved-for-design` | `.ai/brain/agent_harness/orchestration/epic5_dry_run_design.md` defines expected report format and design-only output paths; implementation approval remains missing. |
| No Checker review had certified Phase 01. | `resolved-for-planning` | Checker Gate A exists and passed with warnings. Local phase certificate still does not exist. |
| No automation candidate has dry-run implementation approval. | `active-expected-blocker` | Requires candidate-specific Checker, Maintainer/Governance, and human approval. |
| No automation candidate has activation approval. | `active-expected-blocker` | Requires separate autonomous activation approval with evidence and human approval. |

## Explicit Non-Authorization

This inventory does not authorize implementation, automation activation, scheduled/background behavior, autonomous SDLC loops, worktree orchestration, automatic PR behavior, CI repair automation, developer/creator agents, dynamic subagent runtime invocation, remote services, external APIs, MCP, embeddings, vector DB, deployment, release, publication, merge, production access, private data access, secrets access, or GitHub Release creation.
