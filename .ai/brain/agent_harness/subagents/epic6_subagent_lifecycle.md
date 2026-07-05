# Epic 6 Subagent Lifecycle

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-subagent-lifecycle` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines lifecycle states, transitions, evidence, expiry, cancellation, and revocation behavior for Epic 6 subagents. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This lifecycle model makes subagent state explicit from proposal through closure. A lifecycle state never grants authority by itself. Authority comes only from the active Epic 6 authority model, named approval records when required, complete registry fields, budget availability, and review gates.

## Lifecycle States

| State | Meaning | Required evidence | Allowed next states |
| --- | --- | --- | --- |
| `proposed` | Main agent or parent output identified a possible subagent. | Reason, task class, candidate type, scope, authority request, budget request, and source evidence. | `created`, `cancelled`, `expired`, `revoked`. |
| `created` | A registry entry or task-specific profile exists with required fields. | Complete registry fields, input/output contracts, stop conditions, expiry, audit path. | `authorized`, `cancelled`, `expired`, `revoked`. |
| `authorized` | Profile passed authority, approval, budget, and review prechecks. | Approval ID if required, authority result, budget reservation, review requirement, audit open event. | `active`, `cancelled`, `expired`, `revoked`. |
| `active` | A future approved runtime mode may allow the subagent to perform bounded work. | Dispatch record, allowed scope, permissions, budget, stop conditions. | `completed`, `failed`, `cancelled`, `expired`, `revoked`. |
| `completed` | Subagent returned output and closed within scope. | Output contract, validation evidence, warnings/blockers, audit closure. | None except archival/supersession. |
| `failed` | Required validation, output contract, budget, or safety rule failed. | Failure reason, stop condition if any, preserved audit record. | None except replacement proposal. |
| `cancelled` | Main agent, human, policy, or parent task stopped work before completion. | Cancellation actor, reason, time, remaining side effects, audit closure. | None except new proposal. |
| `expired` | Profile, approval, or request passed its expiry boundary. | Expiry value and time of expiry. | None except re-proposal. |
| `revoked` | Kill switch or governance action removed authorization. | Revocation reason, actor, affected agents, disable path, audit closure. | None except governance-reviewed re-proposal. |

## Phase 03 State Boundary

Phase 03 may define `proposed`, `created`, and schema-level `authorized` semantics for future use, but it does not activate live runtime dispatch. Any use of `active` is future-gated and requires later approval.

## Transition Rules

| Transition | Rule |
| --- | --- |
| `proposed` to `created` | Required fields must be complete and the profile must not hit prohibited triggers. |
| `created` to `authorized` | Authority check, approval check, recursive policy check, budget reservation, and audit-open event must pass. |
| `authorized` to `active` | Requires a future runtime invocation approval. Phase 03 does not grant this. |
| Any nonterminal state to `cancelled` | Main agent, human approver, or governance reviewer may cancel. |
| Any nonterminal state to `expired` | Expiry boundary automatically prevents reuse. |
| Any nonterminal state to `revoked` | Kill switch, fake approval, scope drift, secret exposure, or forbidden capability attempt revokes. |
| `active` to `completed` | Output contract, validation, audit, and review requirements must pass. |
| `active` to `failed` | Missing output, invalid authority, budget breach, stop condition, or validation failure. |

## Expiry Rules

| Profile/request type | Default expiry |
| --- | --- |
| Permanent registry entry | `review_after` date or explicit revocation. |
| Task-specific profile | End of current task or phase, whichever comes first. |
| Child subagent request | End of parent task, parent cancellation, or phase boundary. |
| Delegation budget reservation | End of active task, cancellation, failure, or completion. |
| Approval-bound profile | Approval expiration date or earlier revocation. |

## Cancellation Behavior

Cancellation must:

- Stop new child requests.
- Stop output merge until current evidence is reviewed.
- Release unused budget.
- Preserve audit evidence.
- Mark affected requests `cancelled`.
- Report any partial outputs as advisory and incomplete.
- Require main-agent review before any replacement proposal.

## Revocation Behavior

Revocation must:

- Mark affected profiles and requests `revoked`.
- Disable reuse immediately.
- Trigger audit closure with reason.
- Trigger Maintainer/Governance review for governance-impacting revocations.
- Trigger security review if secrets, private data, production data, network, or connector misuse is suspected.
- Prevent promotion of revoked output into source-of-truth, memory, release readiness, approval, or certification evidence.

## Failure Behavior

Failure must:

- Preserve evidence without exposing secrets or private data.
- Identify whether the failure is local validation, output contract, authority, approval, budget, stop condition, or runtime failure.
- Block acceptance when P0/P1 findings or unresolved authority conflicts exist.
- Require a new proposal or narrowed task if retry is appropriate.

## Lifecycle Audit Requirements

Each state transition must create or update an audit event with:

- Timestamp.
- Actor.
- Agent ID.
- Parent ID if any.
- Previous state.
- New state.
- Authority level.
- Budget state.
- Approval ID if required.
- Reason.
- Evidence links.
- Stop conditions checked.
- Warnings and blockers.
