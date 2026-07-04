# Epic 5 Handoff Packet

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 06 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-06-IMPLEMENT |
| handoff_target | Epic 5 planning |

## Purpose

This packet hands off the completed local Epic 4 Agent Harness contract set to future Epic 5 planning. It is a planning handoff only. It does not implement, activate, schedule, run, or approve Epic 5 automation.

## What Epic 4 Provides

Epic 4 provides a local Agent Harness layer for safe agent work:

- Source-boundary and shared harness metadata contracts.
- Goal and Epic 3 context intake contracts.
- Maker, Checker, Maintainer, Planner, Reviewer, and Orchestrator placeholder role contracts.
- Local tool-use permission and subagent usage rules.
- Maker/Checker loop, handoff packet, validation loop, and acceptance gate contracts.
- Escalation, stop-condition, automation-boundary, and orchestration-readiness contracts.
- Subagent category, capability, delegation, output, review, chain, escalation, dynamic profile, and proposal contracts.
- Final task-mode examples, validation checklist/report, and this Epic 5 planning handoff.

## Completed Agent Harness Contracts

| Area | Key artifacts | What Epic 5 may consume |
| --- | --- | --- |
| Foundation | `README.md`, `HARNESS_SCHEMA.md`, `HARNESS_SCHEMA.yaml`, `source_boundaries.md` | Source classification, metadata expectations, source authority, contradiction/gap preservation, and deferrals. |
| Goal/context intake | `contracts/goal_contract.md`, `goal_contract.schema.json`, `context_intake_contract.md`, `epic3_context_intake_checklist.md` | Goal model, task classification, required reads, Epic 3 search/context/impact intake, direct source inspection, validation, review, memory, and handoff requirements. |
| Roles and tools | `roles/`, `tool_use/` | Role responsibilities and local-first permissions for Maker, Checker, Maintainer, Planner, Reviewer, and non-executing Orchestrator placeholder. |
| Loops and gates | `loops/` | Maker/Checker state machine, handoff packet lifecycle, validation evidence model, and acceptance/readiness gate separation. |
| Escalation and readiness | `escalation/`, `orchestration/`, `risk_register.md` | Stop conditions, escalation severity, automation boundary, orchestration readiness prerequisites, Epic 5 handoff requirements, and risk tracking. |
| Subagents | `subagents/` | Bounded local subagent categories, capability levels, delegation packets, output contracts, review levels, no-chain policy, escalation rules, and dynamic profile rules. |
| Examples and final validation | `examples/`, `validation/`, `handoff/` | Task-mode examples, final validation checklist/report, and Epic 5 planning packet. |

## Validation Evidence

| Evidence | Status |
| --- | --- |
| Phase 06 required file audit | PASS; required examples, validation files, and handoff packet exist. |
| Example coverage audit | PASS; all five Phase 06 examples cover required task modes and safety topics without product/domain facts. |
| Phase 06 future/scope audit | PASS; no forbidden app runtime, package, script, workflow, native, Epic 2, or Epic 3 source-of-truth changes detected. |
| `npm run brain:index` | PASS; generated AI Brain index refreshed after Phase 06 artifacts and workspace updates. |
| `npm run brain:health` | PASS; AI Brain health checks passed with 0 errors and 0 warnings. |
| `git diff --check` | PASS; diff hygiene check passed. |
| `bash scripts/diff-gate.sh` | PASS; full local confidence gate passed. |

Local validation evidence supports local handoff readiness only. It does not prove PR, merge, production, public, native, final release, or GitHub Release readiness.

## Role Contracts

| Role | Epic 5 planning use | Hard boundary |
| --- | --- | --- |
| Maker | Performs approved phase-scoped implementation with source reads, validation, memory, and handoff. | Does not expand scope, automate, publish, deploy, release, or override sources. |
| Checker | Reviews diff/artifacts/evidence and returns PASS, CONDITIONAL PASS, or FAIL. | Does not certify, publish, merge, deploy, release, or approve automation by itself. |
| Maintainer | Maintains memory, indexes, lifecycle metadata, source classification, and epic workspace consistency. | Does not expand product/runtime scope or promote generated output without accepted governance. |
| Planner | Produces advisory plans, validation matrices, risk/rollback notes, and phased scope. | Does not implement. |
| Reviewer | Produces independent advisory findings for correctness, platform, tests, security, release/build, accessibility, and source evidence. | Does not approve gates alone. |
| Orchestrator placeholder | Records future orchestration prerequisites. | No execution authority in Epic 4; Epic 5 must define any real orchestration. |

## Permission Matrix

Epic 5 may consume the permission matrix for local operation categories:

- Allowed: local source reads, documented local AI Brain commands, git inspection, approved docs/contract writes.
- Caution: source/test changes, subagent use, bounded implementation with validation.
- Restricted: scripts/tooling, governance, dependencies, git stage/commit, push/PR/merge, network/remote calls, deployment/release, destructive operations.
- Forbidden in Epic 4 and still unapproved for Epic 5 until a new goal accepts them: secrets access, autonomous automation, scheduling, background scans, worktree orchestration, automatic PRs, MCP, embeddings, vector DB, and remote retrieval.

## Goal Model

Epic 5 planning must start from an approved goal contract that includes objective, task type, epic, phase, done criteria, allowed scope, forbidden scope, required source reads, Epic 3 context intake, direct source inspection, validation commands, stop conditions, human review triggers, memory update requirement, handoff requirement, approval requirements, assumptions, disallowed assumptions, security/privacy constraints, platform impact, source metadata, contradictions, gaps, freshness, confidence, validation status, source evidence, and review requirement.

## Context Intake Model

Epic 5 may use Epic 3 commands for local context:

- `brain:search --json` for source-aware discovery.
- `brain:context --json --mode=maker|checker` for task-start context packets.
- `brain:impact --json` for shared governance, workflow, validation, security, automation, release, or broad multi-file impact.

Generated outputs remain advisory and require direct source inspection before implementation, approval, publication, release, source-of-truth, or automation claims.

## Handoff Model

Epic 5 handoffs should follow the Phase 04 handoff packet contract:

- Record objective, state, source files read, generated outputs used, decisions, assumptions, files changed, commands run, validation evidence, blockers, warnings, unresolved contradictions, gaps, weak/stale evidence, risks, next action, stop conditions, human review, approval requirements, and acceptance status.
- Exclude secrets, credentials, private data, payment data, production data, raw transcripts, and unnecessary full source dumps.
- Refresh stale handoffs before acceptance, certification, publication, merge, release, or follow-up work.

## Validation Model

Epic 5 must use the validation loop and validation profiles:

- Start with the smallest profile that fully covers the change.
- Escalate to full confidence for broad governance, automation, security, release-sensitive, validation-gate, or full-gate work.
- Record command, result, key output, scope covered, skipped reason, expected failure reason, follow-up, owner, and timestamp.
- Treat skipped required checks and relevant failures as blockers unless accepted by the right owner with narrowed claims.

## Acceptance Gate Model

Epic 5 must preserve the distinction between:

- Local task done.
- Phase acceptance.
- Checker acceptance.
- Conditional pass.
- Fail/rework.
- PR/publication readiness.
- Merge readiness.
- Release readiness.
- GitHub Release readiness.

Local validation or Checker PASS cannot authorize publication, merge, production, native release, final release, or GitHub Release creation.

## Escalation And Stop-Condition Matrix

Epic 5 must stop or escalate for source conflicts, generated/canonical conflicts, contradictions, knowledge gaps, stale evidence, weak evidence, missing metadata, missing owners, security/privacy risk, secrets, production/private data, payment/auth, destructive operations, dependency/runtime changes, CI/release/deployment changes, remote services, MCP, embeddings, vector DB, automation/scheduled/background/worktree/automatic PR behavior, future-scope expansion, failed validation, stale certificates, and release-readiness overclaims.

Every escalation must name severity, owner/reviewer role, unblock evidence, allowed temporary action, prohibited action, handoff notation, and memory/update requirements.

## Automation Boundary

Epic 4 may define readiness. Epic 4 must not execute orchestration. Epic 5 owns any future autonomous SDLC automation. Epic 7 owns scale infrastructure.

Epic 5 must not activate automation until a future approved Epic 5 goal defines and validates:

- Owner and reviewer.
- Trigger and cadence.
- Sandbox and write scope.
- Network posture.
- Secrets posture.
- Output path.
- Validation and dry-run evidence.
- Stop conditions and escalation path.
- Rollback/disable path.
- First-run human and Checker review.
- Data exposure statement.
- Approval record.

## Orchestration Readiness Contract

Before future activation, Epic 5 must complete every readiness field from the orchestration readiness contract:

- Required owner.
- Trigger.
- Cadence.
- Sandbox.
- Network posture.
- Secrets posture.
- Output path.
- Write scope.
- Validation.
- Stop conditions.
- Rollback/disable path.
- First-run review.
- Data exposure statement.
- Approval record.
- Source-of-truth boundaries.
- Checker review requirements.

## Deferred Epic 5 Capabilities

These capabilities are deferred to Epic 5 planning and remain forbidden until explicitly approved:

- Scheduled agents.
- Background scans.
- Autonomous SDLC loops.
- Worktree orchestration.
- Automatic PR creation or automatic PR updates.
- Automation gates.
- First-run automation review.
- Automation activation records that trigger behavior.

## Deferred Epic 7 Capabilities

These capabilities remain deferred to Epic 7 or later explicit approval:

- MCP.
- Embeddings.
- Vector databases.
- Remote retrieval.
- Remote services.
- External APIs.
- Enterprise workflow infrastructure.
- Multi-repo scale infrastructure.

## Active Contradictions And Gaps

Epic 5 planning must preserve current unresolved evidence, including:

- Product/location scope and shipped behavior contradictions.
- Business public-readiness and monetization hypothesis conflicts.
- UX/Design accessibility and state evidence gaps.
- Design-system and development implementation authority gaps.
- Current-vs-future architecture and local-only implementation gaps.
- Testing route, rendered component, accessibility, visual, native, performance, and release evidence gaps.
- Operations deployment, observability, alerting, incident, secrets/access, backup, restore, native release, and production readiness gaps.
- Business KPI, monetization, compliance, support, provider-terms, and public-launch evidence gaps.
- Canonical prompt convention remains `TBD`.

These items must not be closed by assumption, generated output, local validation, or automation success alone.

## Human Approval Requirements Before Automation Activation

Human or owner approval is required before any Epic 5 work:

- Activates automation.
- Uses network or remote services.
- Reads or stores secrets.
- Touches private, production, payment, or auth data.
- Orchestrates worktrees.
- Creates or updates PRs automatically.
- Changes CI/release/deployment settings.
- Runs destructive operations.
- Claims publication, merge, production, public, native, final release, or GitHub Release readiness.

## First-Run Review Requirements

Before any future automation continues beyond dry run, Epic 5 must require:

- Dry-run evidence.
- Output audit.
- Diff audit.
- Secret scan.
- Data exposure check.
- Stop-condition rehearsal.
- Rollback/disable test.
- Owner review.
- Checker review.
- Human approval when security, release, production, or publication risk exists.

## Rollback And Disable Expectations

Epic 5 automation plans must include:

- Immediate disable path.
- Run cancellation.
- Output cleanup.
- Branch/worktree recovery.
- Artifact rollback.
- Log retention rules.
- Owner notification.
- Post-incident memory update.
- Revalidation before restart.

## Known Limitations

- Epic 4 handoff is local planning evidence only.
- Phase certificates and publication gates remain separate.
- Remote PR checks, remote Codex review, branch protection, human review, merge gates, final release certification, final certificate storage on `main`, and GitHub Release workflow checks are not satisfied by this handoff.
- Native production release readiness is not proven.
- Hosted deployment, observability, alerting, incident, secrets/access, backup, and restore readiness are not proven.
- Existing contradictions and gaps remain active inputs for future planning.

## Recommended Epic 5 Starting Point

Start Epic 5 with a planning-only goal that:

1. Defines the first automation candidate without implementation.
2. Uses this packet and the orchestration readiness contract as required inputs.
3. Names owner, reviewer, data exposure, network posture, secrets posture, sandbox, write scope, output paths, validation, stop conditions, rollback/disable path, first-run review, and approval record.
4. Produces an automation readiness plan and risk register.
5. Defers implementation until the plan receives Checker, Maintainer/Governance, and required human approval.

## Explicit Non-Authorization

This handoff does not authorize Epic 5 implementation, scheduled agents, background scans, autonomous SDLC loops, worktree orchestration, automatic PR behavior, remote services, external APIs, MCP, embeddings, vector DB, deployment, release, publication, merge, production access, private data access, secrets access, or GitHub Release creation.
