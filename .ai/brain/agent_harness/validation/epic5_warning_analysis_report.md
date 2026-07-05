# Epic 5 Warning Analysis Report

## Metadata

| Field | Value |
| --- | --- |
| id | `epic5-warning-analysis-report` |
| class | `advisory-validation` |
| owner | AI Brain Maintainers |
| status | `active-draft` |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |
| branch | `epic/epic-5-agent-orchestration` |
| scope | Epic 5 warnings across planning, orchestration, checker, and workspace artifacts |

## Purpose

This report gathers Epic 5 warnings, classifies each warning as expected, resolved, deferred, or still fix-required, and records the fixes applied during warning analysis.

This report is planning and validation documentation only. It does not implement automation, activate automation, create approvals, invoke subagents, create scheduled/background behavior, create worktrees, create PR behavior, modify workflows, use network, call external APIs, use remote services, introduce MCP, introduce embeddings, introduce vector DB, access secrets, deploy, release, publish, merge, or claim runtime readiness.

## Context Analysis

Epic 5 is intentionally warning-heavy because it is building governance around future automation and delegation. Many warnings are not defects; they are explicit blockers that prevent premature implementation, dry-run execution, autonomous activation, broad subagent expansion, release behavior, and hidden infrastructure.

The warning audit found two safe fix-required planning/documentation gaps:

1. `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` was referenced before it existed.
2. `docs/epics/epic-5/` existed but still contained template placeholders.

Both gaps were safe to fix because they are local documentation/planning artifacts and do not grant approval or activate behavior.

The following warning categories remain expected and must not be fixed without later explicit approval:

- Missing dry-run implementation approval.
- Missing one-time dry-run execution approval.
- Missing first-run output.
- Missing autonomous activation approval.
- Approval template is intentionally non-operative.
- Dynamic subagent delegation is incomplete and planning-only.
- Initial delegation mode is disabled.
- No approved subagent registry exists.
- No approved capability map exists.
- No runtime permission enforcement exists.
- No routing or reliability fixture pack exists.
- Developer/Creator implementation-style subagents are deferred.
- Release/deployment subagents are forbidden/deferred.
- Automatic invocation remains future-only.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Primary Epic 5 planning source and non-authorization boundary. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_candidate_list.md` | `inspected-and-updated` | Readiness gap status updated to distinguish resolved planning gaps from active approval blockers. |
| `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md` | `inspected-and-updated` | Planning-start source status updated to `available-post-audit`. |
| `.ai/brain/agent_harness/orchestration/epic5_dry_run_design.md` | `inspected-and-updated` | Stale planning-start and template-workspace warnings marked resolved for future planning. |
| `.ai/brain/agent_harness/orchestration/epic5_first_run_review_model.md` | `inspected-and-updated` | Template-workspace warning marked resolved for planning. |
| `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md` | `inspected-and-updated` | Template-workspace warning marked resolved for planning. |
| `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` | `inspected-and-updated` | Template-workspace warning marked resolved for planning. |
| `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md` | `inspected` | Phase 09 warnings classified as expected future-gated blockers. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_a_scope_readiness_risk_report.md` | `inspected-and-updated` | Historical missing planning-start and template-workspace warnings marked resolved after gate. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_b_dry_run_review_report.md` | `inspected-and-updated` | Historical missing planning-start and template-workspace warnings marked resolved after gate. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_c_activation_gate_report.md` | `inspected-and-updated` | Historical template-workspace warning marked resolved after gate. |
| `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` | `created` | New planning-start artifact resolving missing source-list drift going forward. |
| `docs/epics/epic-5/` | `inspected-and-updated` | Workspace populated from template placeholders into active Epic 5 planning workspace. |

## Fixes Applied

| Fix | Files changed | Result |
| --- | --- | --- |
| Created planning-start artifact. | `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` | Missing source-list warning resolved for future planning. |
| Populated Epic 5 workspace. | `docs/epics/epic-5/EPIC.md`, `PHASES.md`, `ACCEPTANCE.md`, `RISK_REGISTER.md`, `RELEASE_NOTES.md`, `ROLLBACK.md` | Template placeholder warning resolved for planning; publication readiness remains blocked until certification. |
| Updated stale source and readiness status. | `epic5_automation_candidate_list.md`, `epic5_candidate_selection_record.md` | Current artifacts no longer describe resolved planning gaps as active missing sources. |
| Updated stale warning text. | Phase 04, Phase 05, Phase 06, Phase 08, Gate A, Gate B, Gate C artifacts | Fixed planning-start and workspace warnings now show resolved or historical status. |
| Preserved approval and activation blockers. | Activation, review, delegation, and reliability artifacts | No implementation, execution, runtime delegation, or activation approval was created. |

## Warning Classification

| Warning ID | Source | Classification | Current analysis | Action |
| --- | --- | --- | --- | --- |
| `E5-GATE-A-WARN-001` | Gate A | `resolved-for-future-planning` | `epic5_planning_start.md` was missing when Gate A ran. It now exists. | Fixed by creating planning-start artifact. |
| `E5-GATE-A-WARN-002` | Gate A | `resolved-for-planning` | Phase 01 candidate inventory had stale readiness gaps after later phases completed. | Fixed by updating readiness gap status in candidate inventory and workspace. |
| `E5-GATE-A-WARN-003` | Gate A | `resolved-for-planning` | Epic 5 workspace was template-draft. It is now populated for planning. | Fixed workspace; certification still pending. |
| `E5-P04-WARN-001` | Phase 04 | `expected-historical` | Gate A passed with warnings. Some warning causes are now resolved, but the historical verdict remains valid. | Preserve. |
| `E5-P04-WARN-002` | Phase 04 | `resolved-for-future-planning` | Planning-start source was missing earlier. | Fixed by creating planning-start artifact. |
| `E5-P04-WARN-003` | Phase 04 | `expected-blocker` | Future report path was design-only, not implementation-approved. | Preserve; implementation remains blocked without approval. |
| `E5-P04-WARN-004` | Phase 04 | `resolved-for-planning` | Epic workspace was template-draft. | Fixed workspace; certification still pending. |
| `E5-P05-WARN-001` | Phase 05 | `expected-historical` | Gate A passed with warnings. | Preserve as gate history. |
| `E5-P05-WARN-002` | Phase 05 | `expected-blocker` | No dry-run implementation approval exists. | Preserve; do not fix without human approval. |
| `E5-P05-WARN-003` | Phase 05 | `expected-blocker` | No first-run output exists. | Preserve; output requires approved implementation and one-time execution. |
| `E5-P05-WARN-004` | Phase 05 | `expected-blocker` | No activation approval exists. | Preserve; activation remains blocked. |
| `E5-P05-WARN-005` | Phase 05 | `expected-deferred` | Dynamic subagent delegation is incomplete and planning-only. | Preserve; future-gated. |
| `E5-P05-WARN-006` | Phase 05 | `resolved-for-planning` | Epic workspace was template-draft. | Fixed workspace; certification still pending. |
| `E5-GATE-B-WARN-001` | Gate B | `expected-historical` | Gate A was `PASS_WITH_WARNINGS`. | Preserve as gate history. |
| `E5-GATE-B-WARN-002` | Gate B | `resolved-for-future-planning` | Planning-start source was missing earlier. | Fixed by creating planning-start artifact. |
| `E5-GATE-B-WARN-003` | Gate B | `expected-blocker` | No dry-run implementation approval, first-run output, or activation approval exists. | Preserve. |
| `E5-GATE-B-WARN-004` | Gate B | `resolved-for-planning` | Epic workspace was template-draft. | Fixed workspace; certification still pending. |
| `E5-GATE-B-WARN-005` | Gate B | `expected-validation-boundary` | Full app/export validation was intentionally skipped under no-secrets checker constraints. | Preserve; use AI Brain docs checks for no-secrets planning prompts. |
| `E5-P06-WARN-001` | Phase 06 | `expected-historical` | Gate B passed with warnings. | Preserve as gate history. |
| `E5-P06-WARN-002` | Phase 06 | `expected-blocker` | No dry-run implementation approval exists. | Preserve. |
| `E5-P06-WARN-003` | Phase 06 | `expected-blocker` | No one-time dry-run execution approval or first-run output exists. | Preserve. |
| `E5-P06-WARN-004` | Phase 06 | `expected-blocker` | No autonomous activation approval exists. | Preserve. |
| `E5-P06-WARN-005` | Phase 06 | `expected-safeguard` | Approval record template is not approval. | Preserve. |
| `E5-P06-WARN-006` | Phase 06 | `expected-deferred` | Dynamic subagent delegation is incomplete and planning-only. | Preserve. |
| `E5-P06-WARN-007` | Phase 06 | `resolved-for-planning` | Epic workspace was template-draft. | Fixed workspace; certification still pending. |
| `E5-GATE-C-WARN-001` | Gate C | `expected-historical` | Gate B was `PASS_WITH_WARNINGS`. | Preserve as gate history. |
| `E5-GATE-C-WARN-002` | Gate C | `expected-blocker` | No named human approval record exists for Phase 07. | Preserve; Phase 07 remains blocked. |
| `E5-GATE-C-WARN-003` | Gate C | `expected-blocker` | No one-time dry-run execution approval or first-run output exists. | Preserve. |
| `E5-GATE-C-WARN-004` | Gate C | `expected-blocker` | No autonomous activation approval exists. | Preserve. |
| `E5-GATE-C-WARN-005` | Gate C | `expected-safeguard` | Approval template is intentionally non-operative. | Preserve. |
| `E5-GATE-C-WARN-006` | Gate C | `expected-deferred` | Dynamic subagent delegation is incomplete and planning-only. | Preserve. |
| `E5-GATE-C-WARN-007` | Gate C | `resolved-for-planning` | Epic workspace was template-draft. | Fixed workspace; certification still pending. |
| `E5-P08-WARN-001` | Phase 08 | `expected-historical` | Gate C passed with warnings. | Preserve as gate history. |
| `E5-P08-WARN-002` | Phase 08 | `expected-blocker` | Initial delegation mode is disabled. | Preserve; do not enable delegation without approval. |
| `E5-P08-WARN-003` | Phase 08 | `expected-deferred` | No subagent registry artifact exists. | Preserve; registry requires future planning approval. |
| `E5-P08-WARN-004` | Phase 08 | `expected-deferred` | No capability map artifact exists. | Preserve; capability map requires future planning approval. |
| `E5-P08-WARN-005` | Phase 08 | `expected-blocker` | No approval exists for routing simulation, manual invocation, or automatic invocation. | Preserve. |
| `E5-P08-WARN-006` | Phase 08 | `expected-deferred` | Developer Agent and Creator Agent are deferred. | Preserve. |
| `E5-P08-WARN-007` | Phase 08 | `resolved-for-planning` | Epic workspace was template-draft. | Fixed workspace; certification still pending. |
| `E5-P09-WARN-001` | Phase 09 | `expected-blocker` | Initial delegation mode remains disabled. | Preserve. |
| `E5-P09-WARN-002` | Phase 09 | `expected-deferred` | No approved subagent registry exists. | Preserve. |
| `E5-P09-WARN-003` | Phase 09 | `expected-deferred` | No approved capability map exists. | Preserve. |
| `E5-P09-WARN-004` | Phase 09 | `expected-deferred` | No runtime permission enforcement exists. | Preserve; runtime invocation remains not ready. |
| `E5-P09-WARN-005` | Phase 09 | `expected-deferred` | No routing fixture pack or reliability fixture pack exists. | Preserve. |
| `E5-P09-WARN-006` | Phase 09 | `expected-deferred` | Implementation subagents remain deferred. | Preserve. |
| `E5-P09-WARN-007` | Phase 09 | `expected-forbidden-deferred` | Release/deployment subagents remain forbidden/deferred. | Preserve. |
| `E5-P09-WARN-008` | Phase 09 | `expected-blocker` | Automatic invocation remains future-only. | Preserve. |

## Summary Counts

| Classification | Count | Meaning |
| --- | ---: | --- |
| `resolved-for-planning` / `resolved-for-future-planning` | 11 | Safe documentation/planning gaps were fixed without changing approval or runtime scope. |
| `expected-blocker` | 15 | Must remain blocked until explicit later approval and evidence exist. |
| `expected-deferred` / `expected-forbidden-deferred` | 12 | Future capability work remains deferred or forbidden/deferred. |
| `expected-historical` | 6 | Gate history remains accurate even after some warning causes were later resolved. |
| `expected-safeguard` | 2 | Warning is an intentional safety rule. |
| `expected-validation-boundary` | 1 | Validation was intentionally scoped to no-secrets planning constraints. |
| Total explicit warning IDs reviewed | 47 | All explicit Epic 5 warning IDs found in current Epic 5 warning tables were classified. |

## Remaining Expected Warnings

The remaining expected warnings are not defects. They are active safeguards or future-gated blockers:

- No dry-run implementation approval.
- No one-time dry-run execution approval.
- No first-run output.
- No autonomous activation approval.
- Approval template is not approval.
- Phase 07 remains blocked without named human approval.
- Dynamic subagent delegation remains incomplete, planning-only, and disabled.
- No approved subagent registry.
- No approved capability map.
- No runtime permission enforcement.
- No routing or reliability fixtures.
- Developer/Creator subagents are deferred.
- Release/deployment subagents are forbidden/deferred.
- Automatic invocation remains future-only.
- Local phase certificates and final release evidence do not exist.

## No-Fix Decisions

The following were intentionally not fixed:

- No approval records were created because no named human approval was supplied.
- No dry-run implementation was created because Phase 07 is blocked.
- No routing simulation was implemented because it requires explicit approval.
- No subagent registry or capability map was created because Phase 08 and Phase 09 keep those future-gated.
- No runtime permission enforcement was implemented because runtime invocation is not approved.
- No app/export validation was run during no-secrets planning/checker work because the export path may load `.env.local`.
- No local phase certificate was created because this warning analysis is not a phase certification gate.

## Recommended Checker Prompt

`MIP-E5-CHECKER-WARNING-ANALYSIS-001`: Audit the Epic 5 warning analysis report, planning-start artifact, updated candidate/readiness records, and populated epic workspace. Verify that resolved warnings were safe planning/documentation fixes, expected blockers remain active, no approval was created, no automation was implemented or activated, dynamic subagent delegation remains disabled, forbidden capabilities remain forbidden, and publication/release readiness is not claimed.
