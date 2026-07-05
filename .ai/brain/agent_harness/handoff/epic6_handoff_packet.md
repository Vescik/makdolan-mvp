# Epic 6 Handoff Packet

## Metadata

| Field | Value |
| --- | --- |
| id | `epic6-handoff-packet` |
| artifact_class | `handoff` |
| lifecycle_status | `draft` |
| owner | AI Brain Maintainers |
| source_epic | `epic-5` |
| target_epic | `epic-6` |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |

## Purpose

This packet hands off Epic 5 planning/readiness outcomes to Epic 6. It preserves the boundaries that Epic 5 established and identifies safe next directions.

This packet does not authorize implementation, automation activation, scheduled/background behavior, worktree orchestration, PR behavior, workflow modification, deployment, release, publication, merge, GitHub Release creation, network use, external APIs, remote services, MCP, embeddings, vector DB, remote retrieval, secrets access, private/production data access, runtime subagent invocation, recursive delegation, or automatic invocation.

## Epic 5 Outcome Summary

Epic 5 produced the planning/readiness foundation for future autonomous SDLC orchestration:

- Automation candidate inventory and ranking.
- Safest first candidate selection.
- Orchestration readiness contract.
- Automation risk register.
- Stop-condition model.
- Dry-run-only design for the first candidate.
- First-run review model.
- Activation gate and approval record template.
- Dynamic subagent delegation readiness plan.
- Subagent runtime reliability and expansion plan.
- Warning analysis and active-draft Epic 5 workspace.
- Checker Gate A-D reports.
- Final validation summary.

Epic 5 did not implement or activate automation.

## Source Evidence

| Evidence | Status | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/validation/epic5_final_validation_summary.md` | `created` | Final Epic 5 planning validation and handoff summary. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_a_scope_readiness_risk_report.md` | `PASS_WITH_WARNINGS` | Scope, readiness, and risk audit. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_b_dry_run_review_report.md` | `PASS_WITH_WARNINGS` | Dry-run design and first-run review audit. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_c_activation_gate_report.md` | `PASS_WITH_WARNINGS` | Activation gate audit; Phase 07 blocked until approval exists. |
| `.ai/brain/agent_harness/validation/epic5_checker_gate_d_subagent_delegation_report.md` | `PASS_WITH_WARNINGS` | Dynamic delegation and expansion audit. |
| `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md` | `planning-ready-with-warnings` | Approval separation and blocking rules. |
| `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` | `planning-ready-with-warnings` | Initial delegation mode is disabled. |
| `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md` | `planning-ready-with-warnings` | Automatic invocation remains future-only. |

## Current State Entering Epic 6

| Area | State | Implication |
| --- | --- | --- |
| First candidate | `Readiness Contract Completeness Checker` selected and designed only. | Ready for approval discussion, not implementation. |
| Dry-run implementation | `not approved` and `not implemented`. | Phase 07-style implementation remains blocked. |
| One-time dry-run execution | `not approved` and `not run`. | No first-run output exists. |
| Autonomous activation | `not approved`. | No activation, scheduling, or background behavior may occur. |
| Dynamic subagent delegation | `disabled`; planning-only. | No runtime invocation, routing simulation, or automatic invocation. |
| Subagent registry | `not created/approved`. | Delegation simulation remains blocked. |
| Capability map | `not created/approved`. | Routing validation remains blocked. |
| Runtime permission enforcement | `not implemented`. | Runtime delegation remains not ready. |
| Publication readiness | `blocked`. | No phase certificates or PR publication gate evidence exists. |
| Release readiness | `blocked`. | No final release certificate or merge/release evidence exists. |

## Epic 6 Recommended Direction

Epic 6 should focus on autonomous delegation infrastructure readiness and gated capability expansion. The user-stated Epic 6 target capabilities are listed below as future targets for policy, readiness, approval, and staged validation. Listing them here does not authorize implementation, invocation, connector use, secret access, workflow mutation, deployment, release, or autonomous activation.

### User-Stated Epic 6 Target Capability Set

| Capability | Epic 6 treatment | Required gating before implementation or use |
| --- | --- | --- |
| Select and summon subagents without explicit prompt instructions. | Primary target capability; start with policy, registry, capability map, routing rules, dry-run simulation design, and audit model. | Named approval for routing simulation or runtime invocation, bounded permission model, Checker review, Maintainer/Governance review, and human approval. |
| Create new task-specific subagents when needed. | Target capability; begin with subagent template, lifecycle, owner, review, expiration, and registry admission criteria. | Explicit approval before any subagent is created for runtime use; no self-authorizing agent creation. |
| Allow subagents to create bounded child subagents. | High-risk target capability; recursive delegation remains forbidden until a bounded child model is separately approved. | Max depth, parent-child audit, permission inheritance limits, termination behavior, and explicit human approval. |
| Use Developer and Creator agents. | Target capability; Developer/Creator agents remain high-risk and gated because they may alter source, design, or generated assets. | Named role definitions, file/tool boundaries, review requirements, and implementation approval before source mutation. |
| Use knowledge update loops. | Target capability; plan memory and knowledge-update review loops first. | Memory integrity checks, source evidence requirements, no raw chat transcripts, no secrets/private data, and review before durable writes. |
| Use MCP-based tool/context integrations. | Target capability; MCP remains forbidden in Epic 5 and must start in Epic 6 as connector policy design. | Connector approval model, data exposure review, network posture approval, and explicit MCP introduction approval. |
| Use embeddings, vector DB, and remote retrieval. | Target capability; start with privacy, provenance, freshness, authority, and retrieval-contract planning. | Data classification, retention rules, source authority model, network/remote approval, and no secret/private data exposure. |
| Use remote services and external APIs through policy-gated connectors. | Target capability; define connector policy, audit, failure behavior, and allowed data boundaries. | Per-connector approval, network approval, external service risk review, and no unapproved API calls. |
| Work across multiple repositories. | Target capability; plan repository boundary, permission, ownership, and evidence model. | Explicit repository allowlist, write-scope approval, cross-repo audit trail, and no unapproved remote writes. |
| Prepare enterprise workflow infrastructure. | Target capability; plan governance, audit, identity, policy, and review model. | Workflow mutation approval, security review, rollback plan, and Checker/Maintainer/Governance review. |
| Prepare gated deployment and production/native release workflows. | Target capability; release/deployment behavior remains forbidden until separately approved. | Release governance approval, phase/final certification, protected-branch evidence, rollback plan, and no deployment without explicit approval. |
| Use secrets only through an approved secret-access broker. | Target capability; design broker contract only until approved. | Secret-access broker approval, least-privilege policy, no secret printing/persistence, audit log, and explicit secret access approval. |

### Epic 6 Non-Authorization Boundary

The Epic 6 target capability set is a scope direction, not an approval record. Epic 6 must begin by translating the target capabilities into readiness contracts, risk controls, stop conditions, approval gates, review evidence, and Checker prompts.

Until those gates exist and pass:

- Dynamic subagent delegation remains disabled or recommendation-only.
- Runtime subagent invocation remains blocked.
- Task-specific subagent creation remains planning-only.
- Child subagent creation remains forbidden.
- Developer/Creator agents remain deferred for source-changing work.
- MCP, embeddings, vector DB, remote retrieval, remote services, external APIs, and multi-repository writes remain blocked.
- Deployment, production/native release workflows, and secret access remain blocked.

### Carried-Forward Optional Track

The Epic 5 first dry-run candidate, `Readiness Contract Completeness Checker`, remains designed but not approved or implemented. Epic 6 may return to first-candidate dry-run approval readiness only if the user explicitly chooses that path and supplies named approval evidence. It is no longer the primary recommended Epic 6 direction after the user-stated autonomous delegation focus.

## Recommended Epic 6 Phase 01 Prompt

`MIP-E6-PHASE01-AUTONOMOUS-DELEGATION-INFRASTRUCTURE-SCOPE-AND-GATES-001`

Mission:

Translate the user-stated Epic 6 target capability set into a readiness and gating plan for autonomous delegation infrastructure. Classify each target as planning-only, dry-run-design candidate, gated implementation candidate, or forbidden until later approval. Define required contracts for registry, capability map, task-specific subagent creation, bounded child delegation, Developer/Creator agents, knowledge update loops, MCP/connectors, embeddings/vector DB/remote retrieval, remote services/external APIs, multi-repository work, enterprise workflow infrastructure, deployment/release workflows, and secret-access broker use. Do not implement, invoke, connect, activate, deploy, release, access secrets, or use network services.

Required source files:

- `.ai/brain/agent_harness/validation/epic5_final_validation_summary.md`
- `.ai/brain/agent_harness/handoff/epic6_handoff_packet.md`
- `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md`
- `.ai/brain/agent_harness/orchestration/epic5_dry_run_design.md`
- `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md`
- `.ai/brain/agent_harness/orchestration/epic5_approval_record_template.md`
- `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md`
- `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md`
- `.ai/brain/agent_harness/validation/epic5_warning_analysis_report.md`
- `.ai/brain/agent_harness/validation/epic5_checker_gate_c_activation_gate_report.md`
- `.ai/brain/agent_harness/validation/epic5_checker_gate_d_subagent_delegation_report.md`

## Epic 6 Entry Requirements

| Requirement | Required before implementation? | Notes |
| --- | --- | --- |
| Named candidate | Yes | Default candidate is `Readiness Contract Completeness Checker`. |
| Named human approval | Yes | Required for any dry-run implementation or runtime delegation. |
| Checker review | Yes | Required before implementation or activation. |
| Maintainer/Governance review | Yes | Required for dry-run implementation approval, activation, and delegation simulation/runtime requests. |
| Exact input/output paths | Yes | Broad paths do not count. |
| Forbidden action list | Yes | Must include network, secrets, PR/worktree/workflow/release/deployment, runtime delegation, and activation boundaries. |
| Stop-condition map | Yes | Must include `E5-STOP-019`, `E5-STOP-022`, `E5-STOP-023`, and `E5-STOP-024` where delegation is relevant. |
| Rollback/disable path | Yes | Required before any implementation or activation discussion. |
| One-time execution approval | Yes, before execution | Separate from implementation approval. |
| Activation approval | Yes, before activation | Separate from implementation and execution approval. |

## Deferred Items Carried Into Epic 6

| Deferred item | Carry-forward status |
| --- | --- |
| First dry-run implementation | Blocked until named human approval exists. |
| First dry-run execution | Blocked until implementation exists and separate execution approval exists. |
| First-run output review | Blocked until a first-run output exists. |
| Autonomous activation | Blocked until full activation evidence and approval exist. |
| Dynamic subagent routing simulation | Target Epic 6 planning area; future-gated and requires registry, capability map, permission model, audit model, and approval. |
| Runtime subagent invocation | Future-gated; requires autonomous activation approval. |
| Automatic invocation | Future-only; not an Epic 6 starting assumption. |
| Task-specific subagent creation | Target Epic 6 planning area; blocked for runtime use until registry admission, lifecycle, permission, and approval models exist. |
| Bounded child subagents | Target Epic 6 planning area; recursive delegation remains forbidden until a bounded child model is separately approved. |
| Developer/Creator subagents | Target Epic 6 planning area; source-changing use remains deferred until permissions and approvals exist. |
| Knowledge update loops | Target Epic 6 planning area; durable writes require memory integrity and review controls. |
| MCP, embeddings, vector DB, remote retrieval, remote services, and external APIs | Target Epic 6 planning area; blocked until connector, network, data exposure, and approval models exist. |
| Multi-repository work | Target Epic 6 planning area; blocked until repository allowlist, write-scope, and audit controls exist. |
| Enterprise workflow infrastructure | Target Epic 6 planning area; workflow mutation remains blocked until approval. |
| Release/deployment subagents and production/native release workflows | Target Epic 6 planning area; forbidden/deferred until release governance approval exists. |
| Secret-access broker | Target Epic 6 planning area; no secret access until an approved broker and access policy exist. |
| Local phase certificates | Still required before publication readiness. |

## Required Stop Conditions For Epic 6

Epic 6 must stop immediately if any of these occur:

- Missing or ambiguous approval for implementation, execution, activation, simulation, or invocation.
- Attempt to implement without named human approval.
- Attempt to run a dry run without one-time execution approval.
- Attempt to activate automation.
- Scheduled/background behavior.
- Runtime subagent invocation before approval.
- Recursive subagent delegation.
- Network, external API, remote service, MCP, embeddings, vector DB, remote retrieval, connector use, or secrets without explicit approval.
- Private or production data access.
- Task-specific runtime subagent creation before approval.
- Child subagent creation before bounded child-delegation approval.
- PR creation/update, worktree creation, workflow modification, release, deployment, production/native release, publication, merge, tag, branch-protection change, or GitHub Release creation.
- Source-of-truth conflict or false execution-readiness claim.
- Failed Checker or Maintainer/Governance review.

## Validation Guidance

For planning-only Epic 6 artifacts:

- `npm run brain:health`
- `git diff --check`
- `npm run brain:index` when AI Brain files are added or changed.

For any later approved implementation:

- Use the applicable validation profile from `.ai/brain/governance/validation-profiles.md`.
- Run the smallest profile that covers the approved implementation.
- Do not run app/export validation under no-secrets prompts if the path may load `.env.local`.
- Do not claim execution, activation, publication, or release readiness from local planning validation alone.

## Handoff Warnings

- Epic 6 starts with no implementation approval.
- Epic 6 starts with no one-time execution approval.
- Epic 6 starts with no activation approval.
- The approval template is not approval.
- Dynamic subagent delegation starts disabled.
- Existing `.codex/agents/*` and build-loop subagent policy must not be treated as Epic 5 or Epic 6 automatic invocation approval.
- No subagent registry or capability map exists yet.
- The user-stated Epic 6 target capabilities are not approval to implement or activate them.
- MCP, embeddings, vector DB, remote retrieval, remote services, external APIs, multi-repository writes, workflow infrastructure, deployment/release workflows, and secret broker use require separate policy gates.
- Publication and release readiness are not established.

## Handoff Status

`EPIC 6 HANDOFF READY WITH WARNINGS`

Epic 6 may begin planning from this packet, but implementation, execution, activation, runtime delegation, automatic invocation, publication, and release remain blocked until their explicit gates are satisfied.
