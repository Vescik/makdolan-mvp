# Maker/Checker Loop Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `agent-harness-maker-checker-loop` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local Maker/Checker loop states, responsibilities, handoff behavior, blocker handling, and acceptance transitions for Agent Harness work. |
| prompt | `MIP-E4-PHASE-04-IMPLEMENT` |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

The Maker/Checker loop gives local agents a repeatable review workflow for non-trivial planning, implementation, governance, validation, and release-sensitive work.

The loop coordinates local work only. It does not grant authority to push, open or update pull requests, merge, deploy, release, access secrets, run background automation, schedule agents, orchestrate worktrees, call remote services, use MCP, create embeddings, use vector databases, or implement Epic 5 automation.

## Required States

| State | Meaning | Exit condition |
| --- | --- | --- |
| `goal_defined` | A goal contract or equivalent task statement exists with objective, scope, validation, stop conditions, review requirement, memory requirement, and handoff expectation. | Required source and context intake can begin. |
| `context_intake_complete` | Required Epic 3 search, context, impact, governance, memory, and task-specific intake has been completed or skipped with a documented reason. | Direct source inspection can begin. |
| `source_inspection_complete` | The Maker inspected canonical source files, active governance, affected code/docs, tests, and active epic workspace evidence needed to verify generated output. | Maker work can begin. |
| `maker_work_in_progress` | Maker is changing files or preparing required artifacts inside the allowed scope. | Work is complete enough for local validation and handoff. |
| `maker_handoff_ready` | Maker has prepared a handoff packet with source evidence, changed files, commands, validation evidence, assumptions, blockers, warnings, risks, and next action. | Checker accepts the packet for review or rejects it as stale/incomplete. |
| `checker_review_in_progress` | Checker is reviewing goal, source evidence, diff, validation, blockers, warnings, source authority, and stop conditions. | Checker emits pass, conditional pass, fail, maintainer review, or blocked state. |
| `checker_pass` | Checker found no blocking issues for the scoped local task and validation evidence is sufficient for local acceptance. | Maintainer or task owner may accept local completion. |
| `checker_conditional_pass` | Checker found no blocking issue, but identified explicitly bounded follow-up, warning, or unavailable evidence that does not block the scoped local task. | Maintainer or task owner may accept local completion only if conditions are recorded and acceptable. |
| `checker_fail` | Checker found one or more blocking findings, missing required validation, scope violations, stale evidence, unsafe assumptions, or source-of-truth conflicts. | Maker rework is required, or task becomes blocked. |
| `maker_rework_required` | Maker must fix checker blockers, refresh evidence, rerun required checks, and update the handoff packet. | Return to `maker_work_in_progress` or `maker_handoff_ready`. |
| `maintainer_review_required` | A Maintainer or human owner must review memory/index/source classification, lifecycle status, policy, release-sensitive implications, or ambiguous authority. | Maintainer accepts, requests rework, or blocks. |
| `accepted` | The scoped local task is accepted with validation evidence, handoff evidence, and required memory/workspace updates. | Phase checker or certification may proceed when separately requested. |
| `blocked` | The task cannot safely proceed because required source, authority, approval, validation, environment, or human decision is missing. | Resume only after blocker evidence changes or owner approval is recorded. |

## State Flow

Typical flow:

1. `goal_defined`
2. `context_intake_complete`
3. `source_inspection_complete`
4. `maker_work_in_progress`
5. `maker_handoff_ready`
6. `checker_review_in_progress`
7. `checker_pass`, `checker_conditional_pass`, `checker_fail`, `maintainer_review_required`, or `blocked`
8. `accepted` only after all required local acceptance evidence exists

Rework flow:

1. `checker_fail`
2. `maker_rework_required`
3. `maker_work_in_progress`
4. `maker_handoff_ready`
5. `checker_review_in_progress`

Maintainer flow:

1. `maintainer_review_required`
2. Maintainer reviews source classification, memory, index, lifecycle, policy, release-sensitive language, and evidence.
3. Maintainer returns to `checker_review_in_progress`, requests `maker_rework_required`, accepts conditions, or marks `blocked`.

## Maker Responsibilities

The Maker must:

- Start from the goal contract or accepted task prompt.
- Preserve allowed scope and forbidden scope.
- Complete required context intake before changing files.
- Inspect direct source after generated Epic 3 output and before making source-of-truth claims.
- Keep generated/advisory output as evidence routing, not canonical authority.
- Record contradictions, gaps, `TBD`, stale evidence, weak evidence, blocked evidence, low-confidence evidence, and missing metadata.
- Make focused changes only to the files required by the phase or task.
- Avoid implementing future phases, automation, remote integrations, dependency changes, CI changes, release changes, deployments, or product runtime behavior unless explicitly approved in the goal.
- Run required validation or document exact skipped reasons.
- Update durable memory and active epic workspace files when meaningful workflow, governance, or implementation context changes.
- Prepare a handoff packet before Checker review.

## Checker Responsibilities

The Checker must review:

- Goal contract completeness and scope compliance.
- Context intake completeness and source-aware evidence.
- Direct source inspection evidence after generated output.
- Diff scope and changed files.
- Validation commands, result states, key output, skipped reasons, and follow-up.
- Source-of-truth classification and generated/advisory boundaries.
- Contradictions, gaps, freshness, confidence, missing metadata, and stop conditions.
- Blocker and warning separation.
- Security/privacy, release-sensitive, automation, and publication risks.
- Whether Maintainer or human review is required before acceptance.

The Checker must not approve:

- Work that expands scope without approval.
- Local validation as production, public, native, merge, release, or GitHub Release readiness.
- Generated or advisory artifacts as canonical source of truth.
- Stale phase certificates, certificate mismatches, or missing required validation.
- Work containing secrets, credentials, authorization headers, private user data, payment data, production data, raw transcripts without approval, or unnecessary full source dumps.

## Maintainer Involvement

Maintainer review is required when work touches:

- AI Brain memory, index, lifecycle, governance, source classification, retrieval contracts, validation profiles, or artifact lifecycle.
- Epic workspace state that affects phase acceptance, certification, publication, merge, or release language.
- Ambiguous canonical/generated/advisory authority.
- Stale, weak, missing, or contradictory source evidence that affects acceptance.
- Security, privacy, automation, release, deployment, CI, or publication policy.

Maintainer review may result in acceptance, conditional acceptance, rework, a blocked state, or a required human owner decision.

## Prerequisites

Before Maker work starts, the task must have:

- Objective and done criteria.
- Allowed scope and forbidden scope.
- Required source reads.
- Required validation commands.
- Stop conditions.
- Review requirement before done.
- Memory update requirement.
- Handoff requirement.

If the task is broad, ambiguous, security-sensitive, release-sensitive, automation-related, AI Brain governance-related, or multi-file, use the applicable goal contract and security preflight before work begins.

## Context Intake And Source Inspection

Generated Epic 3 outputs can identify relevant sources, contradictions, gaps, and risks, but the Maker and Checker must inspect the underlying sources before acting on claims.

Direct source inspection is required before:

- Implementing behavior.
- Changing canonical governance or workflow contracts.
- Accepting a task as done.
- Certifying a phase.
- Publishing a branch or updating a PR.
- Claiming production, public, native, merge, release, or GitHub Release readiness.
- Resolving contradictions or gaps.

## Blockers And Warnings

Blocking findings stop acceptance. Examples:

- Required source is missing or contradictory.
- Required validation failed or was skipped without an acceptable reason.
- `safe_to_proceed=false` is not handled.
- `human_review_required=true` is ignored.
- Scope expands into a forbidden area.
- Generated output is treated as canonical truth.
- Secrets or private/protected data appear in artifacts.
- Local validation is overclaimed as remote, production, merge, native, public, or release readiness.
- Phase certificate is stale or mismatched.

Warnings do not stop local acceptance when they are explicitly scoped, non-blocking, assigned follow-up, and do not undermine the done criteria. A warning becomes a blocker when it affects safety, correctness, source authority, validation sufficiency, scope, certification, publication, merge, or release claims.

## Conditional Pass

`checker_conditional_pass` is allowed only when:

- No blocking findings remain.
- Required validation has passed, or unavailable checks are irrelevant or explicitly documented with follow-up.
- Conditions are concrete, bounded, and do not invalidate the local done criteria.
- Publication, merge, release, production, public, native, and GitHub Release readiness are not claimed from the conditional pass.
- The Maintainer or task owner accepts the conditions when required.

## Fail And Rework

`checker_fail` requires:

- Specific blocking findings.
- File/path references where applicable.
- Required fixes or evidence.
- Required validation reruns.
- Handoff packet update after rework.

The Maker must not mark the work accepted while any blocker remains unresolved.

## Final Acceptance

`accepted` means the local scoped task is done. It does not mean a phase is certified, a branch can be pushed, a PR can be updated, a PR can be merged, production is ready, native releases are ready, a final release is ready, or a GitHub Release is allowed.

Phase certification, publication, merge, final release certification, and GitHub Release creation are separate gates governed by the epic branch policy and active repository workflows.

## Stop Conditions

Stop and request Maintainer or human review when:

- The goal is missing, ambiguous, or contradictory.
- Required canonical source cannot be inspected.
- Generated evidence conflicts with direct source.
- Required validation cannot run and the skipped reason affects acceptance.
- Security/privacy-sensitive data may be exposed.
- The task would require secrets, credentials, production data, external services, deployment, release, dependency changes, CI changes, automation, scheduled agents, background scans, worktree orchestration, automatic PRs, MCP, embeddings, vector databases, or remote APIs without explicit approval.
- The task would resolve Product, Business, Operations, Architecture, Design, Testing, or UX gaps without owner evidence.

## Subagent Usage

Subagents may support the local loop only within the repository's build-loop subagent policy and role/tool-use permissions.

- Subagents must receive a bounded task, allowed scope, forbidden scope, and expected output.
- Subagents must not access secrets, deploy, release, push, open or update PRs, call external services, run background automation, or resolve source-of-truth contradictions.
- Subagent findings are advisory until the main agent or Checker inspects relevant source evidence.
- Subagent usage, findings, and limitations must be recorded in the handoff packet when material.

## Source-Of-Truth Protections

- Canonical source wins for its own facts.
- Source code and tests win for shipped behavior and executable validation evidence.
- Active epic workspace files win for current epic state until superseded by certification, merge, or release evidence.
- Generated context, impact, retrieval, handoff, review, and advisory reports route attention but do not decide truth.
- Memory records durable context but does not override canonical docs, source code, tests, governance, or active epic state.
- Archive files are historical unless explicitly restored by owner decision.
