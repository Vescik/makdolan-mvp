# Goal Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-goal-contract` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines required fields and stop rules for non-trivial Makdolan agent goals before work begins. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

Every non-trivial Makdolan agent task must start from an explicit goal contract before implementation, review, certification, or publication-readiness claims. The contract makes objective, done criteria, scope, required reads, validation, stop conditions, review, memory, and handoff expectations visible before work begins.

This is a local SDLC contract only. It does not create product runtime AI behavior, autonomous SDLC behavior, scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, or vector databases.

## Required Goal Contract Fields

| Field | Required | Meaning |
| --- | --- | --- |
| `id` | Yes | Stable goal contract record ID. |
| `class` | Yes | Source class for the goal contract record; goal contracts are canonical when accepted by the active epic or governance source. |
| `status` | Yes | Lifecycle status such as `draft`, `active`, `superseded`, or `archived`. |
| `authority` | Yes | What claim or workflow boundary the goal contract may govern. |
| `owner_role` | Yes | Role accountable for the goal contract and unresolved decisions. |
| `created_at` | Yes | Creation timestamp or date. |
| `updated_at` | Yes | Latest update timestamp or date. |
| `schema_version` | Yes | Goal contract schema version; use `1.0` for Phase 02 contracts. |
| `goal_id` | Yes | Stable identifier for the task or phase goal. |
| `prompt_id` | When available | Prompt or issue identifier that authorized the work. |
| `objective` | Yes | Concrete outcome to achieve. |
| `task_type` | Yes | One of the task type classifications below. |
| `epic` | Yes | Current epic ID or explicit non-epic reason. |
| `phase` | Yes | Current phase ID or explicit non-phase reason. |
| `done_when` | Yes | Observable criteria that prove completion. |
| `done_criteria` | Yes | Alias-compatible done criteria for schema consumers that require this field name. |
| `allowed_scope` | Yes | Files, behaviors, commands, and decisions the goal may change or rely on. |
| `forbidden_scope` | Yes | Files, behaviors, commands, and decisions the goal must not change or claim. |
| `required_source_reads` | Yes | Canonical, generated/advisory, and supporting sources that must be inspected before editing. |
| `epic3_context_intake` | Yes for non-trivial work | Required Epic 3 search, context, and impact commands or explicit skipped reasons. |
| `required_context_intake` | Yes | Alias-compatible Epic 3 intake record for schema consumers that require this field name. |
| `direct_source_inspection` | Yes | Source files that must be read after generated Epic 3 output is used. |
| `validation_commands` | Yes | Commands/checks that must run or be explicitly skipped with reasons. |
| `required_validation` | Yes | Alias-compatible validation list for schema consumers that require this field name. |
| `stop_conditions` | Yes | Conditions that require stopping, owner review, or scope approval. |
| `human_review_triggers` | Yes | Conditions requiring checker, owner, external, or human review. |
| `memory_update_requirement` | Yes | Whether memory must be updated, where, and with what evidence. |
| `memory_update_required` | Yes | Alias-compatible memory requirement for schema consumers that require this field name. |
| `handoff_requirement` | Yes | What must be handed to checker, next phase, maintainer, or release owner. |
| `handoff_required` | Yes | Alias-compatible handoff requirement for schema consumers that require this field name. |
| `approval_requirements` | Yes | Approvals needed before edits, scope expansion, publication, release, restricted work, or done claims. |
| `assumptions` | Yes | Assumptions allowed only after source inspection; use empty array if none. |
| `assumptions_not_allowed` | Yes | Assumptions that must never be made without explicit source evidence or owner approval. |
| `security_privacy_constraints` | Yes | Secret, credential, private data, payment, production data, and destructive-operation constraints. |
| `platform_impact` | Yes | iOS, Android, Web, native build, CI, and runtime impact statement. |
| `tbd_or_unknowns` | Yes | Unknowns, `TBD` values, missing metadata, stale evidence, weak evidence, blocked evidence, and unresolved decisions. |
| `source_metadata` | Yes | Source metadata carried from direct reads and generated Epic 3 outputs. |
| `contradictions` | Yes | Contradictions relevant to the goal, even when unresolved. |
| `gaps` | Yes | Knowledge gaps relevant to the goal, even when unresolved. |
| `freshness` | Yes | Freshness/staleness evidence for sources used in the goal. |
| `confidence` | Yes | Confidence evidence for sources used in the goal. |
| `validation_status` | Yes | Validation status for sources and generated outputs used in the goal. |
| `source_evidence` | Yes | Paths and commands that support the goal. |
| `review_requirement` | Yes | Required checker or owner review before done. |

## Task Type Classification

Use exactly one primary `task_type` and optional secondary tags.

| Type | Use when | Minimum review expectation |
| --- | --- | --- |
| `planning-only` | The task creates advisory planning, no implementation. | Source-of-truth review and validation of generated/advisory status. |
| `implementation` | The task changes product code, tests, docs, governance, scripts, or AI Brain contracts. | Maker evidence plus checker review when broad, shared, governance, security, release, or workflow behavior is affected. |
| `checker-only` | The task reviews an existing diff/artifact and returns PASS/CONDITIONAL PASS/FAIL. | No implementation edits except checker-report documentation if authorized. |
| `validation-gate` | The task runs local gates, certifies evidence, or prepares publication readiness. | Full validation evidence and strict source-of-truth review. |
| `release-sensitive` | The task affects publication, merge, deployment, native release, final certification, GitHub Release, branch protection, or production readiness. | Release owner or human review; local validation alone is insufficient. |
| `restricted` | The task touches secrets, credentials, auth, payment, production data, destructive operations, remote services, MCP, embeddings, vector DB, or deployment execution. | Explicit user approval before action; do not delegate restricted data. |

## Scope Rules

The goal contract must block scope expansion unless the user explicitly approves the expansion and the contract is updated.

Vague or incomplete goals must not proceed without clarification or explicitly bounded, reversible assumptions recorded in the contract. If the missing detail affects source authority, scope, validation, security/privacy, platform impact, publication, release, or human-review requirements, stop until the owner clarifies or approves the bounded assumption.

Allowed scope must name:

- Files, directories, or artifact classes that may change.
- Commands that may run.
- Source classes that may be used as evidence.
- Product, architecture, validation, release, or AI Brain claims that may be made.

Forbidden scope must name:

- Later epic phases not approved for the task.
- Product/runtime behavior that is out of scope.
- Generated/advisory artifacts that must not be promoted.
- Release, merge, PR, native, production, public, or GitHub Release claims not proven by the task.
- Secrets, credentials, `.env.local`, tokens, private user data, payment data, production data, and raw chat transcripts.

## Required Source Reads

For non-trivial work, read sources in this order:

1. `AGENTS.md` and relevant AI Brain adapter/startup contracts.
2. Active epic workspace files for the current epic.
3. Goal prompt, issue, acceptance criteria, or approved planning package.
4. Relevant canonical source-of-truth documents, source code, tests, scripts, and package commands.
5. Epic 2 domain sources for routing, contradiction, gap, owner, and dependency context.
6. Epic 3 generated/advisory outputs for local context packaging.
7. Memory only after checking status, source evidence, and supersession fields.
8. Advisory planning or review reports only after checking status and acceptance.

Generated Epic 3 output can identify likely sources, but it does not satisfy the direct source read requirement by itself.

## Epic 3 Context Intake Requirement

Use the companion `context_intake_contract.md` to decide whether to run:

- `npm --silent run brain:search -- "query" --json`
- `npm --silent run brain:context -- "task" --json --mode=maker|checker`
- `npm --silent run brain:impact -- "change" --json`

The goal contract must record commands used, output paths or relevant IDs, stop conditions, skipped reasons, and follow-up source reads.

## Stop Conditions

Stop before editing, approving, publishing, or claiming readiness when:

- Required Phase or goal scope is missing, stale, contradictory, or not approved.
- An Epic 3 output has `safe_to_proceed=false` or `human_review_required=true` and the concern is not resolved by direct source inspection plus validation.
- A material contradiction or blocking knowledge gap affects the claim.
- Two active canonical sources conflict and the correct answer is not obvious.
- Evidence is stale, weak, low-confidence, blocked, missing owner metadata, missing authority metadata, or marked `TBD` for the claim.
- The task would implement future phases, Epic 5 automation, scheduled/background agents, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector DB, or autonomous SDLC behavior.
- The task would touch secrets, credentials, private user data, payment data, production data, destructive operations, release execution, deployment, or branch protection without explicit approval.

## Human Review Triggers

Require checker, owner, or human review before done when the goal:

- Changes shared domain logic, navigation, persistence, API contracts, CI, release behavior, security/privacy behavior, validation policy, automation policy, AI Brain governance, or broad workflow contracts.
- Affects cross-platform iOS, Android, and Web behavior.
- Uses generated context that reports contradictions, blockers, `safe_to_proceed=false`, `human_review_required=true`, weak evidence, stale evidence, or missing metadata.
- Makes publication, merge, production, native, public, or release-readiness claims.
- Accepts risk instead of resolving it.

## Memory And Handoff Requirements

Meaningful implementation, workflow, validation, automation, architecture, release, or AI Brain changes require a memory update under `.ai/brain/memory/` using repository memory rules.

The handoff must include:

- Goal ID and task type.
- Files changed and files inspected.
- Epic 3 outputs used, if any.
- Direct source evidence read after generated output.
- Contradictions, gaps, assumptions, unknowns, and accepted risks.
- Validation commands, results, skipped checks, and follow-ups.
- Review result or required next checker step.

## Validation Expectations

The goal contract must list the smallest command set that fully covers the change and must escalate when `.ai/brain/governance/validation-profiles.md`, `AGENTS.md`, or the active epic workspace requires it. Local validation can support local completion only; it does not prove PR, merge, native, production, public, final release, or GitHub Release readiness.
