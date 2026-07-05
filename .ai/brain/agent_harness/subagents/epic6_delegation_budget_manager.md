# Epic 6 Delegation Budget Manager

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-delegation-budget-manager` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines delegation budget dimensions, limits, reservation, denial, release, and audit behavior for Epic 6 subagents. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Delegation budget prevents broad subagent execution from becoming unbounded autonomy. Every main-agent selection, task-specific subagent creation, and child subagent request must pass budget checks before it can be authorized.

Budget approval does not authorize runtime invocation by itself.

## Budget Dimensions

| Dimension | Default Phase 03 posture | Notes |
| --- | --- | --- |
| Max delegation depth | `2` from Phase 02 policy | Counts root-to-child depth; direct child requests only through main agent. |
| Max total agents per task | `12` | Includes proposed, created, active, failed, cancelled, and child agents unless explicitly released. |
| Max child agents per parent | `4` | A parent may request children only if policy allows. |
| Max developer agents | `4` | Developer agents are proposal-first unless later approved for local writes. |
| Max creator agents | `2` | Creator agents are proposal-first unless later approved for creation/writes. |
| Max remote-tool-enabled agents | `0` in Phase 03 | Phase 02 allows future caps, but Phase 03 forbids remote use. |
| Max secret-capable agents | `0` by default | Secret broker phase required before any nonzero value. |
| File read scope | Exact allowed paths only | Broad repo reads require task justification. |
| File write scope | Denied unless approved | Phase 03 writes only approved governance artifacts and schemas. |
| Command budget | Local validation only | Commands must be documented and non-destructive. |
| Time/iteration budget | Explicit per task | No background or unattended loops. |
| Token/context budget | Explicit when relevant | Prevents oversized task fanout. |

## Budget Reservation Flow

1. Main agent calculates requested budget.
2. Budget manager checks current task usage.
3. Budget manager checks recursive depth and parent-child limits.
4. Budget manager checks authority, permission, network, secrets, and data exposure posture.
5. Budget manager reserves budget if allowed.
6. Audit log records reservation.
7. On completion, cancellation, failure, expiry, or revocation, unused budget is released and audit log closes the reservation.

## Budget Request Fields

| Field | Required | Meaning |
| --- | --- | --- |
| `budget_id` | Yes | Stable local budget record ID. |
| `delegation_request_id` | Yes | Request tied to this budget. |
| `agent_id` | Yes | Agent requesting or receiving budget. |
| `parent_agent_id` | Conditional | Required for child requests. |
| `requested_depth` | Yes | Target delegation depth. |
| `requested_agent_count` | Yes | Number of agents requested. |
| `requested_child_count` | Yes | Children requested by parent. |
| `requested_authority_level` | Yes | Highest authority level needed. |
| `requested_tool_posture` | Yes | Tool classes requested. |
| `requested_file_reads` | Yes | Allowed reads. |
| `requested_file_writes` | Yes | Allowed writes, if any. |
| `network_posture` | Yes | `none`, `future-gated`, or explicitly approved posture. |
| `secrets_posture` | Yes | `none`, `future-gated`, or broker-approved posture. |
| `validation_budget` | Yes | Commands or checks allowed. |
| `expiry` | Yes | Budget expiration. |

## Denial Conditions

Budget must be denied when:

- Requested depth exceeds max depth.
- Requested total agent count exceeds task cap.
- Requested child count exceeds per-parent cap.
- Requested authority exceeds parent, task, phase, or approval ceiling.
- Requested developer, creator, remote-tool-enabled, or secret-capable count exceeds cap.
- Requested file scope is vague, overly broad, secret-bearing, private/production, unrelated, or protected.
- Requested writes lack explicit approval.
- Requested network, MCP, remote service, external API, embeddings, vector DB, remote retrieval, or secrets posture is not approved.
- The request would create background behavior, scheduled behavior, automatic PR behavior, workflow mutation, deployment, release, publication, merge, or GitHub Release behavior.
- Audit path, output contract, expiry, or stop conditions are missing.

## Budget Release Conditions

Budget is released when:

- Output is completed and reviewed.
- Work is cancelled.
- Work fails.
- Request expires.
- Kill switch revokes the request.
- Main agent rejects the proposal before authorization.

Released budget must not be reused by an expired, failed, revoked, or cancelled request. A new request must reserve budget separately.

## Budget Audit Summary

Each final audit must include:

- Initial budget.
- Reserved budget.
- Consumed budget.
- Released budget.
- Denied budget requests.
- Child request count.
- Depth reached.
- Authority used.
- File and tool scope used.
- Stop conditions triggered.
- Warnings and blockers.

## Phase 03 Budget Result

Phase 03 uses budget manager artifacts as design and schema scaffolding. No runtime invocation budget is consumed because no subagents are activated.
