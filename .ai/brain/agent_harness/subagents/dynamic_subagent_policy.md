# Dynamic Subagent Creation Policy

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05.6 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-6-IMPLEMENT |

## Purpose

This policy defines how the build-loop may create temporary, phase-local dynamic subagent profiles during discovery when a real capability gap is not covered by the registered categories in `subagent_registry.md`.

Dynamic subagent profiles improve local specialization. They are not persistent agents, autonomous runtime agents, schedules, background scans, worktree orchestrators, automatic PR agents, remote services, MCP tools, embedding systems, vector database clients, deployment automation, release automation, or Epic 5 automation.

## When Creation Is Allowed

Dynamic subagent creation is allowed only when all conditions are true:

1. The current task is an approved phase-scoped build-loop, checker-gate, validation-gate, full-gate, phase implementation, phase checker, or local certification-preparation task.
2. Creation happens during discovery or immediately after discovery reveals a real capability gap.
3. The gap is not covered by existing registered categories, capability levels, or a narrower delegation packet.
4. The proposed profile stays inside the current epic, current phase, current goal, and current allowed file set.
5. The profile has a completed proposal that conforms to `dynamic_subagent_proposal.schema.json` before use.
6. The profile inherits all hard limits from this directory, `../tool_use/permission_matrix.md`, `../tool_use/subagent_usage_rules.md`, `../escalation/stop_conditions.md`, `../escalation/escalation_matrix.md`, and `../orchestration/automation_boundary.md`.
7. The main agent remains accountable for source inspection, integration, validation, reporting, and final acceptance.

## Capability Gap Requirement

A capability gap is real only when the main agent can name:

- The current phase task that needs the specialization.
- The existing registered categories considered and why each is insufficient.
- The exact local sources or artifacts the temporary profile must inspect.
- The expected findings the profile can produce.
- Why the work cannot be handled safely by a normal registered category with a narrower delegation packet.

Convenience, speed, preference, parallelism alone, or a desire to bypass review is not a capability gap.

## When Creation Is Forbidden

Dynamic subagent creation is forbidden when the proposed profile would:

- Expand phase scope, start a future phase, or implement a future epic.
- Activate Epic 5 automation or create autonomous SDLC behavior.
- Create schedules, timers, background scans, queues, daemons, worktree orchestration, or automatic PR behavior.
- Access secrets, `.env.local`, credentials, tokens, authorization headers, private data, payment data, production data, or auth data.
- Push, create or update PRs, merge, deploy, release, rotate credentials, run migrations, rewrite history, or perform destructive operations.
- Add dependencies, CI/release changes, remote services, external APIs, MCP, embeddings, vector DB, or remote retrieval behavior.
- Promote generated, advisory, context, impact, memory, review, or subagent output to canonical source-of-truth.
- Resolve contradictions, gaps, stale evidence, weak evidence, blocked evidence, unknowns, or missing owners by assumption.
- Avoid Checker review, Maintainer/Governance acceptance, phase certificates, publication gates, remote checks, branch protection, or human review.

Any forbidden condition is a hard stop and must be reported through `subagent_escalation_rules.md`.

## Phase-Local Lifecycle

| State | Meaning | Required control |
| --- | --- | --- |
| `gap_detected` | Discovery identifies a real uncovered capability gap. | Record sources inspected and existing categories considered. |
| `proposal_drafted` | Main agent drafts a dynamic subagent proposal. | Proposal must match `dynamic_subagent_proposal.schema.json`. |
| `proposal_reviewed` | Main agent checks scope, hard limits, inputs, outputs, expiry, and validation method. | Reject if any hard limit or future-scope risk appears. |
| `temporary_profile_active` | Profile may be used for the current phase-local task. | Use a normal delegation packet and output contract. |
| `output_under_checker_review` | Findings are reviewed by Checker or main agent acting as Checker. | Blocker/warning split and direct source inspection required. |
| `expired` | Profile is no longer valid. | Default at end of current phase, task, or earlier expiry condition. |
| `promotion_proposed` | Profile is proposed for permanent registry inclusion. | Requires Checker review and Maintainer/Governance acceptance. |
| `rejected` | Profile is unsafe, unnecessary, stale, unsupported, or out of scope. | Do not use except as a recorded warning. |

## Required Proposal Before Use

Before a dynamic profile is used, the main agent must create a proposal containing:

- Proposed subagent ID and human-readable name.
- Reason detected and capability gap.
- Current epic, current phase, and phase-local scope.
- Allowed scope and forbidden scope.
- Required inputs and allowed outputs.
- Inherited hard limits.
- Expected findings.
- Validation method.
- Expiry condition.
- Checker review requirement.
- Promotion path.
- Source-of-truth constraints.
- Automation boundary statement.
- Metadata, creation time, and generating role.

The proposal schema is `dynamic_subagent_proposal.schema.json`.

## Required Inputs

Dynamic profiles may receive only local, non-sensitive inputs that are needed for the current phase:

- Current goal or phase prompt.
- Allowed file list or directory list.
- Required source reads.
- Existing registered categories considered.
- Relevant local diffs or command output that does not contain restricted data.
- Stop conditions and hard limits.
- Expected output contract and review level.

Dynamic profiles must not receive secrets, credentials, `.env.local`, private data, payment data, production data, auth headers, remote tokens, or unnecessary full source dumps.

## Allowed Outputs

Dynamic profiles may output:

- Findings scoped to the proposal.
- Source references and files inspected.
- Capability-gap analysis.
- Validation evidence from allowed local commands.
- Blockers and warnings.
- Proposed follow-up delegation recommendations.
- Promotion recommendation or rejection rationale.

Dynamic profiles must not output secret values, private data, production data, raw private transcripts, readiness overclaims, publication approval, release approval, certification approval, or source-of-truth promotion claims.

## Inherited Hard Limits

Dynamic profiles inherit every limit from:

- `subagent_registry.md`
- `subagent_capability_matrix.md`
- `delegation_contract.md`
- `subagent_output_contract.md`
- `subagent_review_levels.md`
- `subagent_chain_policy.md`
- `subagent_escalation_rules.md`
- `../tool_use/permission_matrix.md`
- `../tool_use/subagent_usage_rules.md`
- `../escalation/stop_conditions.md`
- `../escalation/escalation_matrix.md`
- `../orchestration/automation_boundary.md`

The stricter rule wins when contracts overlap.

## Checker Review Requirement

Checker review is required before dynamic profile output can influence local acceptance, phase status, certification preparation, publication readiness evidence, memory, or durable governance.

The Checker must verify:

- A real capability gap existed.
- The proposal was complete before use.
- The profile stayed inside current phase scope.
- The profile inherited all hard limits.
- Required inputs excluded restricted data.
- Allowed outputs stayed advisory.
- Contradictions, gaps, stale evidence, weak evidence, blocked evidence, unknowns, `TBD`s, and missing owners remained visible.
- Local validation was not overclaimed as PR, merge, production, public, native, final release, or GitHub Release readiness.

## Expiry Rules

Dynamic profiles expire at the earliest of:

- End of the current phase.
- End of the current checker, validation, build-loop, or certification-preparation task.
- Completion of the delegated objective.
- A failed required validation that affects the profile output.
- Discovery of a P0/P1 stop condition.
- Source evidence becoming stale or mismatched to current `HEAD`.
- User, Checker, Maintainer, or Governance rejection.

Expired profiles must not be reused by later phases. Later use requires a new proposal or permanent promotion.

## Promotion Path

Temporary dynamic profiles may become permanent registry categories only through this path:

1. Checker reviews the proposal, output, hard-limit compliance, validation evidence, and unresolved risks.
2. Maintainer/Governance reviews source classification, lifecycle metadata, source-of-truth impact, registry fit, and whether a permanent category is needed.
3. Promotion is recorded as an explicit governance change to `subagent_registry.md` and related contracts.
4. AI Brain memory and indexes are updated.
5. Required validation passes, including `npm run brain:index`, `npm run brain:health`, `git diff --check`, and the full local gate when governance/automation-sensitive behavior changes.

No dynamic profile is permanent by use, repetition, popularity, or unchecked memory entry.

## Reporting Requirements

When a dynamic profile is proposed or used, the final report or handoff must include:

- Build-loop mode.
- Proposed profile ID and name.
- Capability gap and existing categories considered.
- Proposal file or inline proposal summary.
- Allowed scope and forbidden scope.
- Required inputs and allowed outputs.
- Expiry condition.
- Checker review status.
- Promotion status: temporary, rejected, or proposed for Maintainer/Governance review.
- Subagent outputs used, rejected, or superseded.
- Confirmation that hard limits, source-of-truth protections, and automation boundary were preserved.

## Source-Of-Truth Protections

Dynamic profile output is advisory. The main agent must inspect direct sources before accepting material claims. Generated, advisory, memory, search, context, impact, review, and subagent outputs do not override canonical sources.

Contradictions, gaps, `TBD`s, stale evidence, weak evidence, blocked evidence, unknowns, missing metadata, and missing owners must remain visible. Dynamic profiles must not resolve those issues by assumption.

## Automation Boundary

Dynamic profile creation is local task specialization only. It does not activate automation, create runtime agents, create schedules, run background scans, orchestrate worktrees, create PRs, call remote services, use MCP, create embeddings, query vector databases, deploy, release, or change product runtime behavior.

## Valid Use Examples

- A schema drift reviewer for the current phase when normal verifier output does not cover schema/reference drift between two local contracts.
- An automation boundary reviewer for a current governance diff that needs focused review against `automation_boundary.md`.
- A release-language safety reviewer for local docs that must avoid PR, merge, production, public, native, final release, or GitHub Release overclaims.
- A source conflict reviewer for current phase files when canonical and advisory sources appear to disagree.

## Invalid Use Examples

- A dynamic profile that starts Phase 06 final validation.
- A dynamic profile that prepares Epic 5 automation activation.
- A dynamic profile that reads `.env.local` or calls remote services.
- A dynamic profile that opens a PR, creates a branch, deploys, or releases.
- A dynamic profile that converts generated output into canonical policy without Checker and Maintainer/Governance acceptance.
