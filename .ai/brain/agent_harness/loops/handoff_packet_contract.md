# Handoff Packet Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `agent-harness-handoff-packet-contract` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines required local handoff packet fields, lifecycle, stale handling, source evidence, validation evidence, and forbidden content. |
| prompt | `MIP-E4-PHASE-04-IMPLEMENT` |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

A handoff packet gives a Checker, Maintainer, or later agent enough evidence to continue safely without relying on raw chat history or generated summaries as source of truth.

The packet is a local evidence carrier. It does not certify a phase, approve publication, approve merge, approve deployment, approve release, or create automation authority.

## When A Packet Is Required

A handoff packet is required for:

- Non-trivial implementation.
- Maker/Checker review.
- Validation gate work.
- Release-sensitive or publication-sensitive work.
- Multi-file AI Brain governance or workflow changes.
- Work that uses generated Epic 3 context, impact, retrieval, or advisory output.
- Work that stops due to blockers or human review needs.
- Work handed from Maker to Checker, Checker to Maker, Maker/Checker to Maintainer, or one agent session to another.

Tiny single-command answers and local exploratory reads may skip a packet when no durable work, review, or follow-up is needed.

## Creation And Update Triggers

Create or update the packet when:

- The goal contract is accepted or revised.
- Context intake completes.
- Direct source inspection completes.
- The Maker changes files.
- Validation commands run, fail, are skipped, or produce expected failures.
- Blockers, warnings, contradictions, gaps, weak evidence, stale evidence, or risks are discovered.
- Checker review starts or finishes.
- Maintainer review is requested or completed.
- Human approval becomes required.
- The next action changes.
- Work stops, pauses, or resumes.

## Stale Handling

A packet is stale when:

- Changed files no longer match the recorded file list.
- Validation evidence predates relevant source changes.
- Source files read are missing, renamed, materially changed, or contradicted by newer source.
- Generated output used has been superseded, failed validation, or conflicts with direct source.
- The current branch or `HEAD` changed in a way that affects the packet.
- The packet omits required metadata or required evidence.
- A blocker, warning, approval requirement, or stop condition changed.

Stale packets must be refreshed before Checker acceptance, phase certification, publication, merge, release, or handoff to another agent.

## Required Fields

The machine-readable schema is `handoff_packet.schema.json`. A valid packet must include:

| Field | Requirement |
| --- | --- |
| `id` | Stable packet identifier. |
| `class` | Artifact class such as `handoff_packet`. |
| `status` | Lifecycle status such as `draft`, `active`, `superseded`, `stale`, `blocked`, or `accepted`. |
| `authority` | Scope of authority and explicit local-only limits. |
| `owner_role` | Role responsible for maintaining the packet. |
| `created_at` | ISO 8601 timestamp or date. |
| `updated_at` | ISO 8601 timestamp or date. |
| `prompt_id` | Prompt or request identifier when available. |
| `task_id` | Local task, goal, phase, or checker identifier. |
| `objective` | Scoped objective. |
| `epic` | Epic identifier when applicable. |
| `phase` | Phase identifier when applicable. |
| `task_type` | Task classification. |
| `current_state` | Current Maker/Checker loop state. |
| `source_files_read` | Direct source files inspected and why they matter. |
| `generated_outputs_used` | Generated or advisory outputs used and their limits. |
| `direct_source_inspection_follow_up` | Follow-up reads required after generated output. |
| `decisions_made` | Decisions made with source evidence and owner role. |
| `assumptions` | Allowed assumptions with evidence and expiry/review needs. |
| `assumptions_not_allowed` | Assumptions explicitly forbidden for this task. |
| `files_changed` | Files changed and reason for each change. |
| `commands_run` | Commands run with result, key output, and follow-up. |
| `validation_evidence` | Validation profile, command/result evidence, skipped reasons, and expected failures. |
| `blockers` | Blocking findings that stop acceptance. |
| `warnings` | Non-blocking findings with follow-up. |
| `unresolved_contradictions` | Contradictions that remain visible. |
| `unresolved_gaps` | Knowledge gaps that remain visible. |
| `weak_evidence` | Evidence with low confidence or incomplete support. |
| `stale_evidence` | Evidence known or suspected to be outdated. |
| `risks` | Risks and mitigations. |
| `next_action` | Next concrete action and owner. |
| `stop_conditions` | Conditions that stop work or acceptance. |
| `human_review_required` | Whether human review is required and why. |
| `approval_requirements` | Approvals needed before proceeding. |
| `handoff_acceptance_status` | Whether the receiver accepted, rejected, conditionally accepted, or has not reviewed the packet. |
| `metadata_missing` | Missing metadata that affects trust or acceptance. |

## Validation Evidence Format

Every command entry should include:

- Command.
- Result state: `PASS`, `FAIL`, `SKIPPED`, or `EXPECTED_FAIL`.
- Key output or concise evidence.
- Scope covered.
- Skipped reason or expected-failure reason when applicable.
- Follow-up.
- Timestamp or run date.

## Acceptance Status

| Status | Meaning |
| --- | --- |
| `not_reviewed` | Packet exists but has not been accepted by the receiver. |
| `accepted` | Receiver accepts the packet as current enough for the scoped review or next action. |
| `conditionally_accepted` | Receiver accepts the packet with explicitly recorded conditions that do not block the scoped next action. |
| `rejected_stale` | Packet must be refreshed before use. |
| `rejected_incomplete` | Packet is missing required evidence or metadata. |
| `blocked` | Packet records an unresolved blocker that stops work or acceptance. |

## Forbidden Content

Handoff packets must not contain:

- Secrets.
- Credentials.
- Tokens.
- Authorization headers.
- Passwords.
- Private user data.
- Payment data.
- Production data.
- Raw chat transcripts unless explicitly approved for a narrow purpose.
- Unnecessary full source dumps.
- Sensitive environment values such as `.env.local` contents.

Use file paths, line references, short summaries, command names, and validation excerpts instead of copying sensitive or excessive content.

## Human Approval Requirements

Human approval is required before using a packet to proceed when:

- Security/privacy-sensitive data or secrets may be involved.
- Scope expands beyond the accepted goal.
- Product, Business, Operations, Architecture, Design, Testing, or UX unresolved gaps would be resolved by assumption.
- Publication, merge, deployment, production, public, native release, final release, or GitHub Release readiness is being claimed.
- Required validation cannot run and the missing validation affects acceptance.
- A certificate mismatch, stale certificate, or mixed certificate/source commit is detected.

## Source Protection

The packet must distinguish:

- Direct source evidence.
- Generated/advisory evidence.
- Memory evidence.
- Template/example evidence.
- Archive evidence.
- Unknown, weak, stale, missing, and contradictory evidence.

Generated and advisory evidence may guide follow-up, but only direct source inspection can support implementation, approval, certification, publication, merge, or release claims.
