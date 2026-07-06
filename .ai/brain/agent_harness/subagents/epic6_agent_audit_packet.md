# Epic 6 Agent Audit Packet

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-agent-audit-packet` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the audit packet required for Developer, Creator, and developer/creator-capable agent work in Epic 6. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Every Developer or Creator agent action must be traceable. The audit packet records authority, approval, sources, permissions, outputs, validation, child requests, merge decisions, and stop checks.

This packet does not authorize runtime invocation by itself.

## Audit Packet Required Fields

| Field | Required | Meaning |
| --- | --- | --- |
| `audit_packet_id` | Yes | Stable local ID. |
| `agent_id` | Yes | Developer/Creator-capable agent ID. |
| `agent_type` | Yes | Developer, Creator, Refactor, Test, QA, Architecture, Docs, Prompt/Brain Design, Governance, or Release Readiness. |
| `delegation_request_id` | Yes | Link to delegation request. |
| `parent_agent_id` | Conditional | Required for child requests. |
| `current_epic` | Yes | `epic-6`. |
| `current_phase` | Yes | Current phase. |
| `authority_level` | Yes | Authority used. |
| `approval_id` | Conditional | Required for `L2+` when approval model requires it. |
| `allowed_inputs` | Yes | Input paths/evidence. |
| `allowed_outputs` | Yes | Output paths/artifact types. |
| `allowed_write_scope` | Yes | Exact paths or `none`. |
| `forbidden_actions` | Yes | Forbidden tools/actions/data. |
| `network_posture` | Yes | `none` unless later approved. |
| `secrets_posture` | Yes | `none` unless broker-approved in later phase. |
| `data_exposure` | Yes | What data was read or written. |
| `budget` | Yes | Agent, depth, child, command, write, and time budget. |
| `child_requests` | Yes | Child requests made or `none`. |
| `outputs_produced` | Yes | Output contract IDs and paths. |
| `validation` | Yes | Commands run/requested/skipped and reasons. |
| `stop_conditions_checked` | Yes | Stop checks performed. |
| `warnings` | Yes | Warning IDs/text. |
| `blockers` | Yes | Blocking issues. |
| `merge_decision` | Yes | Main-agent acceptance/rejection/defer/block status. |
| `review_requirements` | Yes | Checker, Maintainer/Governance, human, security, release. |
| `rollback_or_supersession` | Yes | Disable, revert, or supersession path. |
| `created_at` | Yes | Date/time. |

## Event Types

| Event | Meaning |
| --- | --- |
| `developer_agent_selected` | Main agent selected Developer-capable profile. |
| `creator_agent_selected` | Main agent selected Creator-capable profile. |
| `authority_checked` | Authority and approval were checked. |
| `permissions_checked` | File/tool/data permissions were checked. |
| `budget_reserved` | Delegation budget was reserved. |
| `output_contract_selected` | Output contract was selected. |
| `proposal_created` | Plan, patch, test, docs, artifact, or checklist proposal created. |
| `artifact_written` | Approved artifact write occurred. |
| `source_write_blocked` | Source write was blocked due to missing gate. |
| `child_request_created` | Child request produced for main-agent review. |
| `validation_requested` | Validation requested through main agent. |
| `validation_recorded` | Validation result recorded. |
| `stop_triggered` | Stop condition triggered. |
| `merge_decision_recorded` | Main agent merge decision recorded. |
| `cancelled` | Work cancelled. |
| `failed` | Work failed. |
| `completed` | Work completed and audited. |

## Audit Packet Review

Main agent review is always required. Additional review is required when:

- Governance or source-of-truth artifacts are changed.
- Memory or knowledge artifacts are changed.
- Source/test/docs writes occur.
- Validation fails or is skipped.
- Child agents are requested.
- Release, security, workflow, connector, secret, multi-repo, or deployment risks appear.
- Output contains warnings or blockers.

## Redaction Rules

Audit packets must not include:

- Secret values.
- `.env.local` contents.
- Tokens, passwords, refresh tokens, auth headers, payment data, or private user data.
- Production data.
- Raw private transcripts.
- Unnecessary full source dumps.

Environment variable names may be mentioned only without values.

## Merge Decision Values

| Value | Meaning |
| --- | --- |
| `accept` | Output is source-backed, reviewed, and within authority. |
| `accept-with-warnings` | Output usable with documented non-blocking warnings. |
| `partial-accept` | Main agent accepts only named portions. |
| `defer` | More evidence, approval, or review needed. |
| `reject` | Output fails contract or scope. |
| `block` | Stop condition or P0/P1 issue blocks continuation. |

## Packet Failure

An audit packet fails when required fields are missing, authority is overstated, approval is unsupported, paths are broad or outside allowlist, validation is missing for writes, secret/private/production data appears, child request limits are exceeded, or output attempts forbidden behavior.
