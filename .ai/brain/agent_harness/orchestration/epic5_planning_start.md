# Epic 5 Planning Start

## Metadata

| Field | Value |
| --- | --- |
| id | `epic5-planning-start` |
| class | `advisory-planning` |
| owner | AI Brain Maintainers |
| status | `active-draft` |
| phase | `epic-5-planning-start` |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Purpose

This artifact records the local planning-start boundary for Epic 5 after warning analysis found that earlier Epic 5 prompts referenced `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` before the file existed.

This file resolves the current missing-artifact warning going forward. Earlier Checker reports may still retain historical notes that the file was missing at the time of those checks.

## Epic Identity

| Field | Value |
| --- | --- |
| Epic ID | `epic-5` |
| Epic title | Autonomous SDLC Orchestration Planning and Activation Readiness |
| Target version | `v0.5.0` |
| Branch | `epic/epic-5-agent-orchestration` |
| Base branch | `main` |
| Current local HEAD at creation | `0fee3a255afc242033a1a2e685be095e04bb89b1` |

## Planning Scope

Epic 5 is scoped to AI Brain planning, governance, readiness contracts, risk modeling, dry-run design, approval gates, warning analysis, and future subagent delegation readiness.

Epic 5 may plan:

- Automation candidate inventories.
- Readiness contracts.
- Risk registers and stop conditions.
- Dry-run-only designs.
- First-run review models.
- Approval and activation gate models.
- Dynamic subagent delegation readiness.
- Subagent runtime reliability and expansion planning.
- Local epic workspace documentation.

## Non-Authorization Boundary

This planning-start artifact does not authorize:

- Automation implementation.
- Automation activation.
- Runtime subagent invocation.
- Dynamic subagent automatic invocation.
- Scheduled or background behavior.
- Worktree orchestration.
- PR creation, update, comments, commits, pushes, or publication behavior.
- Workflow changes.
- Network, external API, remote service, remote retrieval, MCP, embeddings, vector DB, or secrets usage.
- Deployment, release, publication, merge, tag creation, branch protection changes, or GitHub Release creation.
- Claims of execution, activation, release, deployment, or autonomous readiness.

## Source Context

| Source | Status | Relevance |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `available` | Primary Epic 5 planning source. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_candidate_list.md` | `available` | Candidate inventory and first-candidate planning. |
| `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` | `available` | Readiness fields and blocker model. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` | `available` | Risk register for forbidden capability drift. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `available` | Stop-condition model. |
| `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md` | `available` | Approval separation and activation blocking model. |
| `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` | `available` | Dynamic delegation planning boundary. |
| `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md` | `available` | Future subagent reliability planning boundary. |
| `docs/epics/epic-5/` | `available` | Local epic workspace for durable scope, phase, acceptance, risk, release-note, and rollback tracking. |

## Current Planning State

| Area | State | Notes |
| --- | --- | --- |
| Candidate planning | `complete-for-planning` | Candidate list and selection record exist. |
| Readiness contract | `complete-for-planning` | Missing readiness fields block progression. |
| Risk and stop conditions | `complete-for-planning` | Forbidden capabilities have stop conditions. |
| Dry-run design | `design-only` | No implementation approval exists. |
| First-run review model | `planning-ready` | No first-run output exists. |
| Activation gate | `planning-ready` | No implementation, execution, or activation approval exists. |
| Limited dry-run implementation | `blocked` | Blocked by missing explicit human approval. |
| Dynamic subagent delegation | `planning-only` | Initial mode remains `disabled`. |
| Subagent reliability expansion | `planning-only` | Runtime invocation remains not ready. |
| Epic workspace | `active-draft` | Workspace is populated for planning, but no phase certificates exist yet. |

## Active Expected Warnings

The following warnings are expected and should not be fixed without later explicit approval:

- Missing dry-run implementation approval.
- Missing one-time dry-run execution approval.
- Missing autonomous activation approval.
- Missing first-run output.
- Dynamic subagent delegation is incomplete and planning-only.
- Initial delegation mode is disabled.
- No approved subagent registry exists.
- No approved capability map exists.
- No runtime permission enforcement exists.
- No routing or reliability fixture pack exists.
- Developer/Creator implementation-style agents are deferred.
- Release/deployment subagents are forbidden/deferred.
- Automatic invocation remains future-only.
- Full app/export validation may remain intentionally skipped for no-secrets planning prompts when the export path loads `.env.local`.

## Resolved Warning Context

| Warning source | Current resolution |
| --- | --- |
| Missing `.ai/brain/agent_harness/orchestration/epic5_planning_start.md` | Resolved for future planning by this artifact. Earlier reports remain historical. |
| `docs/epics/epic-5/` template placeholders | Resolved for planning by the populated Epic 5 workspace. Publication remains blocked until phase certificates and final release evidence exist. |

## Recommended Next Checker Prompt

`MIP-E5-CHECKER-WARNING-ANALYSIS-001`: Audit the Epic 5 warning analysis, planning-start artifact, and epic workspace update for accurate expected-vs-fix-required classification, preservation of approval blockers, planning-only scope, and forbidden capability boundaries.
