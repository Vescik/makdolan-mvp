# Epic 4 Planning Package: Agent Harness And Orchestration

Metadata:

| Field | Value |
| --- | --- |
| id | `mip-e4-planning-agent-harness` |
| class | `advisory` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Planning package for Epic 4 only; not canonical source of truth unless explicitly accepted in a later governance decision. |
| domain | AI Brain agent harness |
| prompt_id | `MIP-E4-PLANNING` |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## PROMPT ID

`MIP-E4-PLANNING`

## PROMPT NAME

Epic 4 Planning - Agent Harness and Orchestration

## ROLE

Makdolan Senior AI Project Maintainer and Agent Harness Architect.

## MISSION

Plan Epic 4 Agent Harness and Orchestration so Maker, Checker, Maintainer, Planner, Reviewer, and future SDLC agents can consume Epic 3 Intelligence Layer outputs safely, repeatably, and source-aware.

Epic 4 prepares the repository for Epic 5 Autonomous SDLC, but it must not implement Epic 5 automation, scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector databases, or autonomous SDLC behavior.

## CONTEXT

Epic 2 Knowledge Domains are complete enough for routing, source inventory, source-of-truth resolution, contradiction tracking, and knowledge-gap tracking. Epic 3 Intelligence Layer is locally certified for source-aware retrieval, authority-aware ranking, structured Maker/Checker context packets, impact/dependency reports, search-evolution artifacts, and an Epic 4 handoff packet.

Epic 3 outputs are local SDLC support. They do not replace product, architecture, source code, tests, governance, active epic workspace files, or release evidence. Epic 4 must preserve source path, source ID, source class, authority, confidence, freshness, owner role, domain, validation status, contradictions, gaps, lifecycle status, and generation metadata.

## INPUTS INSPECTED

- `AGENTS.md`
- `package.json`
- `.ai/brain/intelligence/handoff/epic_4_handoff_packet.md`
- `.ai/brain/intelligence/context/context_packet.schema.json`
- `.ai/brain/intelligence/retrieval/retrieval_record.schema.json`
- `.ai/brain/intelligence/impact/impact_report.schema.json`
- `.ai/brain/intelligence/validation/epic_3_certification_report.md`
- `.ai/brain/intelligence/validation/intelligence_capability_matrix.md`
- `.ai/brain/intelligence/validation/epic_3_acceptance_report.md`
- `.ai/brain/governance/build-loop-subagent-policy.md`
- `.ai/brain/governance/source-of-truth-map.md`
- `.ai/brain/governance/retrieval-contracts.md`
- `.ai/brain/domains/domain_registry.yaml`
- `.ai/brain/domains/source_inventory.json`
- `.ai/brain/domains/source_of_truth_resolver.json`
- `.ai/brain/domains/contradiction_report.md`
- `.ai/brain/domains/knowledge_gap_report.md`

## OPERATING RULES

1. Planning only.
2. Do not implement Epic 4 feature code in this package.
3. Do not implement Epic 5 automation.
4. Do not introduce autonomous SDLC behavior.
5. Do not introduce scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, or vector DB.
6. Do not overwrite Epic 2 or Epic 3 source-of-truth artifacts.
7. Do not promote generated planning artifacts to canonical source of truth unless explicitly accepted later.
8. Preserve contradictions, gaps, TBDs, stale markers, weak evidence, blocked evidence, and unknowns.
9. Use the Makdolan prompt-envelope convention until a canonical prompt convention file exists.
10. Keep Epic 4 focused on contracts, harnesses, validation loops, handoffs, tool-use rules, escalation, and Epic 5 readiness.

## Epic 4 Overview

Epic 4 creates the local Agent Harness layer for AI Brain. It defines how agents start work, ingest Epic 3 intelligence outputs, plan scope, execute within approved boundaries, request review, validate outcomes, hand off work, and stop when evidence is weak or unsafe.

Epic 4 is a governance and workflow-contract epic. It is not a product runtime feature and not an automation epic. Its deliverables should be human-readable Markdown contracts, optional machine-readable schemas, examples, validation checklists, and report-only validation commands where appropriate.

## Scope

In scope:

- Agent harness directory and index under `.ai/brain/agent_harness/`.
- Shared harness metadata and file classification rules that reference existing source-of-truth governance.
- Goal contract requirements.
- Epic 3 context intake requirements for `brain:search --json`, `brain:context --json --mode=maker|checker`, and `brain:impact --json`.
- Agent role contracts for Maker, Checker, Maintainer, Planner, Reviewer, and future Orchestrator placeholder.
- Maker/Checker loop requirements.
- Handoff packet requirements.
- Validation loop and acceptance gate requirements.
- Tool-use permission matrix and subagent usage rules.
- Escalation and stop-condition rules.
- Orchestration readiness and Epic 5 handoff requirements.
- Examples and validation evidence for the contracts.
- Memory update and final planning/certification evidence for completed Epic 4 phases.

## Out Of Scope

- Product-facing AI chat or AI features.
- Runtime app behavior changes.
- Payment, ordering, auth, production scraping, delivery tracking, nutrition/macros, social features, or other MVP scope expansion.
- New dependencies unless a later phase proves existing tooling cannot validate the contracts.
- CI, release, deployment, branch protection, or GitHub Release changes.
- Scheduled automation, background scans, unattended build loops, automatic PR creation, or worktree orchestration.
- Runtime search feedback logging unless separately approved and explicitly kept local, opt-in, and side-effect controlled.
- Remote services, external APIs, MCP, embeddings, vector DB, semantic search, or enterprise integrations.
- Treating local validation as native, public, production, PR, merge, or release readiness.
- Marking active contradictions or gaps as resolved.

## Phase Plan

### Phase 01 - Harness Foundations And Source Contract

Goal: create the Agent Harness home, shared vocabulary, source boundaries, and contract metadata expectations.

User stories:

- `E4-P01-US01`: As an AI Brain maintainer, I want a clear Agent Harness directory and README so future agents know where harness contracts live.
  - Acceptance criteria:
    - `.ai/brain/agent_harness/README.md` exists.
    - README states that Agent Harness is local SDLC support, not product runtime AI.
    - README links to Epic 3 handoff, source-of-truth map, retrieval contracts, security preflight, validation profiles, and build-loop subagent policy.
    - README preserves Epic 5 and Epic 7 deferrals.
- `E4-P01-US02`: As a future agent, I want shared harness metadata rules so contracts identify class, authority, status, freshness, source evidence, validation status, contradictions, and gaps.
  - Acceptance criteria:
    - Shared harness schema docs define required metadata fields.
    - Schema docs reference Epic 3 shared metadata instead of inventing conflicting fields.
    - Generated, advisory, memory, template, adapter, and canonical distinctions remain intact.
- `E4-P01-US03`: As a checker, I want source-of-truth protections embedded in harness foundations so generated outputs cannot override canonical files.
  - Acceptance criteria:
    - Foundation docs state canonical conflict resolution rules.
    - Foundation docs require direct source inspection before implementation, approval, publication, or release claims.
    - Active contradictions and knowledge gaps remain blocking or cautionary evidence as documented.

Deliverables:

- `.ai/brain/agent_harness/README.md`
- `.ai/brain/agent_harness/HARNESS_SCHEMA.md`
- `.ai/brain/agent_harness/HARNESS_SCHEMA.yaml`
- `.ai/brain/agent_harness/source_boundaries.md`
- Phase 01 local certificate under the future Epic 4 workspace once the epic workspace exists.

Validation:

- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- `bash scripts/diff-gate.sh` if Phase 01 changes canonical governance or executable validation behavior.

### Phase 02 - Goal Contracts And Epic 3 Context Intake

Goal: define the contract that every non-trivial agent task must follow and the required intake path from Epic 3 intelligence outputs.

User stories:

- `E4-P02-US01`: As a Maker or Planner, I want a goal contract so objective, done criteria, scope, validation, stop conditions, review, and memory requirements are explicit before work begins.
  - Acceptance criteria:
    - Goal contract requires objective, done criteria, allowed scope, forbidden scope, required reads, validation commands, stop conditions, review requirement, memory requirement, and handoff requirement.
    - Goal contract states when work is planning-only, implementation, checker-only, validation-gate, release-sensitive, or restricted.
    - Goal contract blocks scope expansion without explicit approval.
- `E4-P02-US02`: As an agent consuming Epic 3 output, I want context intake rules so search, context packets, and impact reports are used in a predictable order.
  - Acceptance criteria:
    - Intake contract requires `brain:search --json` for source-aware evidence when context is scattered.
    - Intake contract requires Maker or Checker context packets for meaningful implementation or review work.
    - Intake contract requires `brain:impact --json` for shared domain logic, navigation, persistence, API, CI, release, security, automation, or broad AI Brain changes.
    - Intake contract requires direct source inspection after generated output.
- `E4-P02-US03`: As a checker, I want context intake to preserve uncertainty so weak, stale, blocked, contradictory, and low-confidence evidence cannot be hidden.
  - Acceptance criteria:
    - Intake contract requires contradictions, gaps, freshness, confidence, missing metadata, owner role, and validation status to be carried forward.
    - Generated packets/reports remain advisory.
    - `safe_to_proceed=false` and `human_review_required=true` must be honored unless source inspection and validation explicitly resolve the concern.

Deliverables:

- `.ai/brain/agent_harness/contracts/goal_contract.md`
- `.ai/brain/agent_harness/contracts/goal_contract.schema.json`
- `.ai/brain/agent_harness/contracts/context_intake_contract.md`
- `.ai/brain/agent_harness/contracts/epic3_context_intake_checklist.md`
- `.ai/brain/agent_harness/examples/goal_contract_example.md`
- `.ai/brain/agent_harness/examples/context_intake_example.md`

Validation:

- JSON parse check for any schema files.
- `npm --silent run brain:search -- "Epic 4 Agent Harness goal contract" --json`
- `npm --silent run brain:context -- "Epic 4 Agent Harness context intake" --json --mode=maker --intent=planning --limit=5`
- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`

### Phase 03 - Agent Role Contracts And Tool-Use Permissions

Goal: define each agent role, responsibility boundary, required inputs, allowed outputs, tool permissions, and escalation triggers.

User stories:

- `E4-P03-US01`: As a Maker Agent, I want a role contract so I can implement only approved scope with source-backed context and validation evidence.
  - Acceptance criteria:
    - Maker contract requires goal contract, source reads, context intake, implementation scope, validation plan, and handoff notes.
    - Maker contract forbids resolving contradictions by assumption.
    - Maker contract requires memory updates for meaningful changes.
- `E4-P03-US02`: As a Checker Agent, I want a role contract so I can review work against evidence, acceptance criteria, validation, and source-of-truth rules.
  - Acceptance criteria:
    - Checker contract requires goal contract, diff or artifact, source evidence, validation evidence, and stop-condition review.
    - Checker output separates blocking findings, non-blocking notes, accepted risks, and required fixes.
    - Checker blocks publication/release claims from local validation alone.
- `E4-P03-US03`: As a Maintainer Agent, I want a role contract so memory, indexes, lifecycle metadata, and handoff artifacts are updated without changing product scope.
  - Acceptance criteria:
    - Maintainer contract routes memory updates to the correct memory file.
    - Maintainer contract requires generated artifacts to remain generated/advisory unless source-of-truth policy says otherwise.
    - Maintainer contract forbids copying secrets or raw transcripts into AI Brain.
- `E4-P03-US04`: As a Planner Agent, I want a role contract so plans include phases, affected files, validation, risks, rollback, and done criteria before execution.
  - Acceptance criteria:
    - Planner contract requires source inspection and source-of-truth classification.
    - Planner contract requires vertical phase slices and validation profiles.
    - Planner contract records assumptions that need verification.
- `E4-P03-US05`: As a Reviewer Agent, I want a role contract so review prioritizes correctness, platform regressions, missing tests, security, release/build risks, and accessibility.
  - Acceptance criteria:
    - Reviewer contract follows repository review priorities.
    - Reviewer contract references files, lines, commands, and source evidence where possible.
    - Reviewer contract does not treat advisory reports as accepted policy unless registry status supports it.
- `E4-P03-US06`: As a future Orchestrator placeholder, I want a non-executing role contract so Epic 5 can plan automation without Epic 4 enabling it.
  - Acceptance criteria:
    - Placeholder states it cannot schedule, scan, spawn unattended work, create worktrees, open PRs, or publish.
    - Placeholder defines Epic 5 prerequisite evidence only.
    - Placeholder includes explicit stop conditions for automation activation.
- `E4-P03-US07`: As any agent, I want a tool permission matrix so read, write, network, subagent, git, release, credential, and destructive boundaries are explicit.
  - Acceptance criteria:
    - Matrix defines allowed, caution, restricted, and forbidden operations.
    - Matrix maps operations to required approval and validation evidence.
    - Matrix references security preflight and build-loop subagent policy.

Deliverables:

- `.ai/brain/agent_harness/roles/maker_agent.md`
- `.ai/brain/agent_harness/roles/checker_agent.md`
- `.ai/brain/agent_harness/roles/maintainer_agent.md`
- `.ai/brain/agent_harness/roles/planner_agent.md`
- `.ai/brain/agent_harness/roles/reviewer_agent.md`
- `.ai/brain/agent_harness/roles/orchestrator_placeholder.md`
- `.ai/brain/agent_harness/tool_use/permission_matrix.md`
- `.ai/brain/agent_harness/tool_use/subagent_usage_rules.md`

Validation:

- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- Targeted review against `.ai/brain/governance/security-preflight.md` and `.ai/brain/governance/build-loop-subagent-policy.md`

### Phase 04 - Maker/Checker Loop, Handoff, And Validation Gates

Goal: define the repeatable operating loop for making, checking, handing off, and validating work.

User stories:

- `E4-P04-US01`: As a Maker and Checker pair, I want a loop contract so creation and review have predictable inputs, outputs, and stop conditions.
  - Acceptance criteria:
    - Loop requires goal contract, context intake, source reads, implementation or artifact summary, validation evidence, checker findings, and resolution notes.
    - Loop defines when separate checker review is required and when it may be skipped with justification.
    - Loop prohibits checker approval when P0/P1 issues, secret exposure, stale certificates, source conflicts, or failing required validation remain.
- `E4-P04-US02`: As a task owner, I want a handoff packet contract so paused or transferred work can resume without losing source context.
  - Acceptance criteria:
    - Handoff requires task, phase, sources read, decisions, assumptions, changed files, commands, validation, unresolved risks, next action, and stop conditions.
    - Handoff identifies whether generated outputs were used and which canonical sources were inspected.
    - Handoff avoids secrets, raw transcripts, and unnecessary full source dumps.
- `E4-P04-US03`: As a verifier, I want a validation loop model so command evidence is selected from the applicable validation profile and recorded consistently.
  - Acceptance criteria:
    - Validation loop records command, result, key output, scope reason, skipped checks, and follow-up.
    - Validation loop distinguishes docs-only, AI Brain governance, domain logic, UI/screens, navigation/routes, scripts/tooling, security/privacy, release-sensitive, and full confidence profiles.
    - Validation loop prevents app validation skips when app behavior changed.
- `E4-P04-US04`: As a release-conscious reviewer, I want an acceptance gate model so local completion, publication readiness, and release readiness are not conflated.
  - Acceptance criteria:
    - Acceptance gate separates local task done, phase certificate, PR publication, merge, final release certification, and GitHub Release.
    - Acceptance gate references `scripts/check-phase-certificate.sh` and `npm run epic:preflight` only as future publication gates, not planning evidence.
    - Acceptance gate states local checks do not prove native, production, public, merge, or release readiness.

Deliverables:

- `.ai/brain/agent_harness/loops/maker_checker_loop.md`
- `.ai/brain/agent_harness/loops/handoff_packet_contract.md`
- `.ai/brain/agent_harness/loops/handoff_packet.schema.json`
- `.ai/brain/agent_harness/loops/validation_loop.md`
- `.ai/brain/agent_harness/loops/acceptance_gate.md`
- `.ai/brain/agent_harness/examples/maker_checker_example.md`
- `.ai/brain/agent_harness/examples/handoff_packet_example.md`

Validation:

- JSON parse check for schema files.
- `npm run brain:context:validate`
- `npm run brain:impact:validate`
- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- Full `bash scripts/diff-gate.sh` if validation policy or helper scripts change.

### Phase 05 - Escalation, Stop Conditions, And Orchestration Readiness

Goal: define hard stops and the non-executing readiness model for future Epic 5 orchestration.

User stories:

- `E4-P05-US01`: As any agent, I want escalation rules so unsafe, ambiguous, stale, contradictory, or approval-sensitive work stops instead of proceeding by assumption.
  - Acceptance criteria:
    - Escalation rules cover source-of-truth conflicts, unresolved contradictions, blocking gaps, secrets, credentials, auth, payment, production data, deployment, release, destructive operations, dependencies, CI, remote services, MCP, embeddings, vector DB, and future phase work.
    - Rules identify who or what evidence can unblock work.
    - Rules require open-decision or memory updates when unresolved assumptions remain.
- `E4-P05-US02`: As a future Epic 5 planner, I want orchestration readiness requirements without enabling automation.
  - Acceptance criteria:
    - Readiness contract defines prerequisites for scheduled agents, background scans, worktrees, automatic PRs, and automation gates.
    - Readiness contract requires owner, trigger, cadence, sandbox, network, secrets, output path, write scope, validation, stop conditions, rollback, first-run review, data exposure, and approval record.
    - Readiness contract references automation activation validation without activating automation.
- `E4-P05-US03`: As a maintainer, I want an Epic 5 handoff packet so future automation work starts with clear boundaries.
  - Acceptance criteria:
    - Handoff lists Epic 4 completed contracts, validation evidence, unresolved risks, forbidden assumptions, and required approvals.
    - Handoff explicitly defers autonomous behavior to Epic 5.
    - Handoff preserves Epic 7 infrastructure deferrals.

Deliverables:

- `.ai/brain/agent_harness/escalation/stop_conditions.md`
- `.ai/brain/agent_harness/escalation/escalation_matrix.md`
- `.ai/brain/agent_harness/orchestration/orchestration_readiness_contract.md`
- `.ai/brain/agent_harness/orchestration/epic5_handoff_requirements.md`
- `.ai/brain/agent_harness/orchestration/automation_boundary.md`
- `.ai/brain/agent_harness/risk_register.md`

Validation:

- `npm run brain:automation:check` only if an activation-record example is created; it must remain report-only.
- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- Full `bash scripts/diff-gate.sh` for meaningful automation/security/release policy changes.

### Phase 06 - Examples, Review, Certification, And Epic 5 Handoff

Goal: complete local Epic 4 acceptance with examples, validation evidence, memory, phase certificates, and final handoff.

User stories:

- `E4-P06-US01`: As a future agent, I want examples for common task modes so contracts are usable without guessing.
  - Acceptance criteria:
    - Examples cover planning-only, Maker implementation, Checker review, validation-gate, handoff, and restricted/security-sensitive scenarios.
    - Examples show how Epic 3 outputs are referenced without becoming source of truth.
    - Examples include stop-condition behavior.
- `E4-P06-US02`: As a certifier, I want final validation evidence so Epic 4 can be accepted locally.
  - Acceptance criteria:
    - Final validation report lists files created, commands run, results, skipped checks, warnings, and known limitations.
    - Final validation includes `npm run brain:health`, `npm run brain:index`, `git diff --check`, and the smallest complete additional checks for changed files.
    - Full gate runs if governance, validation policy, scripts, automation policy, or release-sensitive files changed.
- `E4-P06-US03`: As an Epic 5 planner, I want a final handoff so autonomous SDLC planning can begin without re-deriving Epic 4 boundaries.
  - Acceptance criteria:
    - Final handoff states what Epic 5 may consume.
    - Final handoff states what remains forbidden without explicit approval.
    - Final handoff lists unresolved contradictions, gaps, and readiness risks.

Deliverables:

- `.ai/brain/agent_harness/examples/planning_only_example.md`
- `.ai/brain/agent_harness/examples/maker_task_example.md`
- `.ai/brain/agent_harness/examples/checker_review_example.md`
- `.ai/brain/agent_harness/examples/validation_gate_example.md`
- `.ai/brain/agent_harness/examples/restricted_task_example.md`
- `.ai/brain/agent_harness/validation/epic4_validation_checklist.md`
- `.ai/brain/agent_harness/validation/epic4_final_validation_report.md`
- `.ai/brain/agent_harness/handoff/epic5_handoff_packet.md`
- Future Epic 4 phase and final certificates in the active `docs/epics/epic-4/` workspace after the workspace exists.

Validation:

- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- `bash scripts/diff-gate.sh` for final local confidence unless the final phase is strictly docs-only and a narrower profile is explicitly justified.

## Proposed File Structure

```text
.ai/brain/agent_harness/
  README.md
  HARNESS_SCHEMA.md
  HARNESS_SCHEMA.yaml
  source_boundaries.md
  contracts/
    README.md
    goal_contract.md
    goal_contract.schema.json
    context_intake_contract.md
    epic3_context_intake_checklist.md
  roles/
    README.md
    maker_agent.md
    checker_agent.md
    maintainer_agent.md
    planner_agent.md
    reviewer_agent.md
    orchestrator_placeholder.md
  tool_use/
    README.md
    permission_matrix.md
    subagent_usage_rules.md
  loops/
    README.md
    maker_checker_loop.md
    handoff_packet_contract.md
    handoff_packet.schema.json
    validation_loop.md
    acceptance_gate.md
  escalation/
    README.md
    stop_conditions.md
    escalation_matrix.md
  orchestration/
    README.md
    orchestration_readiness_contract.md
    automation_boundary.md
    epic5_handoff_requirements.md
  validation/
    README.md
    epic4_validation_checklist.md
    epic4_final_validation_report.md
  examples/
    README.md
    goal_contract_example.md
    context_intake_example.md
    maker_checker_example.md
    handoff_packet_example.md
    planning_only_example.md
    maker_task_example.md
    checker_review_example.md
    validation_gate_example.md
    restricted_task_example.md
  handoff/
    epic5_handoff_packet.md
  risk_register.md
```

## Agent Role Model

Maker Agent:

- Owns approved implementation or artifact creation inside a goal contract.
- Must inspect source files directly after generated context intake.
- Must preserve contradictions, gaps, and stop conditions.
- Must run or document validation.
- Must produce handoff notes and memory updates when meaningful.

Checker Agent:

- Owns acceptance review against source evidence, goal contract, diff/artifact, validation, and stop conditions.
- Prioritizes correctness, platform regression, missing tests, security/privacy, release/build risk, and accessibility.
- Blocks completion when required validation fails or source authority is unresolved.

Maintainer Agent:

- Owns memory, indexing, lifecycle metadata, source classifications, and durable handoff hygiene.
- Does not expand product/runtime scope.
- Keeps generated and advisory artifacts in their proper class.

Planner Agent:

- Owns phase decomposition, affected file mapping, validation matrix, risks, rollback, and definition of done.
- Must choose conservative vertical slices and use canonical governance.

Reviewer Agent:

- Owns independent review for risks, regressions, missing evidence, and source-of-truth conflicts.
- Does not accept advisory review findings unless the registry or task scope accepts them.

Future Orchestrator Agent placeholder:

- Exists only as a contract target for Epic 5.
- Cannot run scheduled work, background scans, worktrees, automatic PRs, remote calls, MCP, embeddings, vector DB, release actions, or autonomous SDLC behavior in Epic 4.

## Goal Contract Model

Required fields:

- Objective.
- Current phase and task type.
- Done when criteria.
- Allowed scope.
- Forbidden scope.
- Required source reads.
- Epic 3 context intake commands or reason for not using them.
- Validation commands.
- Review requirement.
- Stop conditions.
- Security/privacy constraints.
- Platform impact: iOS, Android, Web.
- Memory update requirement.
- Handoff requirement.
- Approval requirements.

## Context Intake Model

Required order for meaningful work:

1. Inspect canonical startup and governance sources.
2. Run `brain:search --json` when source context is scattered.
3. Run `brain:context --json --mode=maker` for implementation tasks.
4. Run `brain:context --json --mode=checker` for review tasks.
5. Run `brain:impact --json` for shared logic, navigation, persistence, API, scripts/tooling, security, release, automation, governance, or broad changes.
6. Inspect linked source files directly.
7. Carry forward contradictions, gaps, low confidence, stale markers, missing owners, validation status, stop conditions, and human review requirements.

## Maker/Checker Loop Model

1. Goal contract created or confirmed.
2. Context intake completed.
3. Maker performs approved work or prepares artifact.
4. Maker records source reads, assumptions, changed files, validation, and handoff notes.
5. Checker reviews against goal, source authority, diff/artifact, validation, contradictions, gaps, and stop conditions.
6. Maker fixes blockers or records explicit deferral/approval need.
7. Checker accepts only when blockers are cleared and validation evidence fits the change.
8. Maintainer updates memory/indexes when required.

## Handoff Model

Handoff packets must include:

- Prompt ID or task ID.
- Objective.
- Current SDLC phase.
- Source files read.
- Generated outputs used and their source-inspection follow-up.
- Decisions made.
- Assumptions and assumptions not allowed.
- Changed files.
- Commands run.
- Validation evidence.
- Unresolved contradictions, gaps, weak evidence, stale evidence, and risks.
- Next action.
- Stop conditions.
- Human approval requirements.

## Validation Loop Model

Validation evidence must include:

- Command.
- Result: `PASS`, `FAIL`, `SKIPPED`, or `EXPECTED FAIL`.
- Key output.
- Scope reason.
- Follow-up.

Default Epic 4 validation profiles:

- Docs-only for narrow Markdown planning/contracts that do not change governance or scripts.
- AI Brain Governance for `.ai/brain/agent_harness/` contracts that affect workflow, source classification, validation, or review behavior.
- Scripts/Tooling if future phases add validators.
- Security/Privacy or Release-Sensitive if a phase touches automation activation, credentials, release, deployment, or restricted operations.
- Full Confidence Gate for final certification, broad governance, automation/security/release policy, or uncertain scope.

## Tool-Use Model

Allowed without extra approval inside an approved phase:

- Read local source files.
- Use `rg`, `sed`, `find`, `node --check`, JSON parse checks, and documented npm scripts.
- Use `brain:search`, `brain:context`, `brain:impact`, `brain:index`, `brain:health`, and validation commands.
- Use local subagents in `phase-autonomous` or `full-gate` mode when delegation stays local, scoped, non-secret, and non-destructive.

Caution or explicit approval required:

- Dependency changes.
- CI or release workflow changes.
- Automation activation records.
- Publication-readiness or release-readiness claims.
- Broad source-of-truth governance changes.

Forbidden in Epic 4 unless separately approved:

- Reading or persisting secrets, `.env.local`, tokens, credentials, auth headers, payment data, private user data, or production data.
- Destructive operations.
- Push, PR creation/update, merge, deploy, release, branch protection changes, credential rotation, or migrations.
- Remote services, external APIs, MCP, embeddings, vector DB, background scans, scheduled agents, worktree orchestration, automatic PR creation, or autonomous SDLC behavior.

## Escalation Model

Stop and escalate when:

- Two canonical sources conflict and the correct resolution is not obvious.
- Generated output conflicts with canonical source evidence.
- A contradiction or blocking gap affects the work.
- Evidence is stale, low confidence, missing owner, or `TBD` for a required claim.
- The task would expand MVP product scope.
- The task touches security, credentials, auth, payment, production data, deployment, release, destructive operations, remote services, MCP, embeddings, vector DB, or automation.
- Required validation fails.
- A phase certificate is stale or mismatched.
- Local validation is being used to claim production, public, native, merge, PR, or release readiness.

## Orchestration Readiness Model

Epic 4 may define readiness requirements for Epic 5 but must not execute them.

Readiness prerequisites for Epic 5:

- Human owner.
- Purpose.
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

## Epic 5 Handoff Requirements

The final Epic 4 handoff must include:

- Completed Agent Harness contracts and their validation evidence.
- Role contracts and permission matrix.
- Goal/context/handoff/validation/acceptance gate models.
- Escalation and stop-condition matrix.
- Automation boundary and orchestration readiness contract.
- Explicit list of deferred Epic 5 capabilities.
- Explicit list of deferred Epic 7 capabilities.
- Active contradictions and gaps that future orchestration must preserve.
- Human approval requirements before any automation activation.

## Risk List

| Risk | Mitigation |
| --- | --- |
| Generated Epic 3 packets are treated as source of truth. | Require direct source inspection and source class preservation in every intake contract. |
| Epic 4 accidentally implements Epic 5 automation. | Keep orchestration docs non-executing and block scheduled/background/worktree/PR behavior. |
| Local validation is overclaimed as release readiness. | Acceptance gates must separate local done, phase certification, PR publication, merge, final release certification, and release. |
| Business hypotheses expand MVP scope. | Preserve `KC-003`, `KC-009`, `KG-BIZ-*`, and Product decision checks. |
| Future backend/API/auth/persistence assumptions leak into current harness work. | Preserve `KC-006`, `KC-010`, `KG-IMP-001`, `KG-IMP-002`, and Operations/security stop conditions. |
| Design/accessibility readiness is overclaimed. | Preserve `KC-004`, `KC-005`, `KG-DES-*`, and `KG-TEST-002`. |
| Prompt-envelope convention remains `TBD`. | Keep existing prompt-envelope pattern and do not invent canonical fields beyond current policy. |
| Schema validation remains scenario-based only. | Add JSON parse checks in early phases; consider stronger schema validation only in an approved hardening slice. |

## Recommended Execution Order

1. Start Epic 4 branch/workspace through the established epic policy after confirming base branch.
2. Phase 01: establish `.ai/brain/agent_harness/` foundation and schema.
3. Phase 02: define goal and context intake contracts.
4. Phase 03: define role contracts and tool permission matrix.
5. Phase 04: define Maker/Checker loop, handoff, validation loop, and acceptance gates.
6. Phase 05: define escalation, stop conditions, orchestration readiness, and Epic 5 handoff requirements.
7. Phase 06: add examples, final validation, memory, phase certification evidence, and Epic 5 handoff packet.

## Definition Of Done

Epic 4 is done when:

- All planned Agent Harness contracts exist under `.ai/brain/agent_harness/`.
- Every role contract is defined.
- Goal, context intake, Maker/Checker, handoff, validation, acceptance gate, tool-use, escalation, and orchestration readiness models are complete.
- Epic 3 source metadata and advisory/generated boundaries are preserved.
- Active contradictions and gaps remain visible.
- Epic 5 automation remains unimplemented.
- Epic 7 infrastructure remains deferred.
- Required validation commands pass or skips are justified by profile.
- Memory is updated.
- Phase certificates are created in the active Epic 4 workspace when the workspace exists.
- Final Epic 4 handoff to Epic 5 exists.

## Final Planning Decision

`READY FOR PHASE 01`

Planning blockers: none.

Readiness conditions before execution:

- Start a real Epic 4 branch/workspace through the epic policy before phase implementation.
- Keep this planning package advisory until explicitly accepted.
- Preserve current source-of-truth, generated artifact, security, validation, and subagent policies.
