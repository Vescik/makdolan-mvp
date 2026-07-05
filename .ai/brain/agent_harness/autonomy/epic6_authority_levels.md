# Epic 6 Authority Levels

## Metadata

| Field | Value |
| --- | --- |
| id | `epic6-authority-levels` |
| artifact_class | `authority-model` |
| lifecycle_status | `active-draft` |
| owner | AI Brain Maintainers |
| epic | `epic-6` |
| created | `2026-07-06` |
| review_after | `2026-08-06` |

## Purpose

This file defines the Epic 6 authority ladder. It converts Epic 5 blanket deferrals into gated authority levels for aggressive autonomous AI Brain expansion.

Authority levels are not approvals by themselves. A capability may use a level only when a named approval record authorizes that exact action and scope.

## Authority Ladder

| Level | Name | Summary | Required evidence |
| --- | --- | --- | --- |
| `L0` | Disabled | Capability is documented but inactive. | Source intake and scope statement. |
| `L1` | Recommendation only | Main agent may recommend subagents, connectors, or plans without invoking or writing. | Planning artifact, stop-condition check, non-authorization statement. |
| `L2` | Local dry-run simulation | Deterministic local simulation writes advisory report only. | Approved simulation design, output path, Checker review, rollback path. |
| `L3` | Manual local invocation | One manually approved local subagent invocation. | Registry, capability map, permission model, audit path, human approval. |
| `L4` | Gated local writes | Approved agent writes exact local files within scoped task. | Exact file allowlist, tests, diff review, rollback, Checker review, human approval. |
| `L5` | Policy-gated remote/context integration | Approved MCP/API/retrieval/vector/remote connector use. | Connector policy, data exposure review, network approval, audit, expiration. |
| `L6` | Bounded autonomous SDLC loop | Approved autonomous loop with max steps, agents, depth, writes, and review stops. | Lower-level evidence, loop contract, stop rehearsals, Maintainer/Governance review. |
| `L7` | Release/deployment execution | Approved production/native release or deployment action. | Final certification, release approval, branch protection compliance, rollback evidence. |

## Required Approval Fields

Every approval record for `L2` or higher must include:

- Approval ID.
- Authority level.
- Approver.
- Approval date.
- Candidate or capability name.
- Approved action.
- Approved mode.
- Allowed inputs.
- Allowed outputs.
- Allowed tools.
- Forbidden actions.
- Network posture.
- Secrets posture.
- Data exposure.
- Audit path.
- Rollback/disable path.
- Required reviewers.
- Expiration or review date.
- Evidence links.

## Promotion Rules

| Transition | Required gate |
| --- | --- |
| `L0` to `L1` | Planning approval and Checker review when governance-sensitive. |
| `L1` to `L2` | Dry-run simulation design approval. |
| `L2` to `L3` | Manual invocation approval with registry and permission evidence. |
| `L3` to `L4` | Local-write approval with exact file scope and validation plan. |
| `L4` to `L5` | Connector/indexing/network/security approval. |
| `L5` to `L6` | Autonomous loop approval with stop-condition rehearsal. |
| `L6` to `L7` | Release governance approval and final release certification evidence. |

## Deny Rules

- Missing approval denies the action.
- Ambiguous approval denies the action.
- Expired approval denies the action.
- Broad approval does not authorize a named high-risk action.
- Lower authority does not imply higher authority.
- Implementation approval does not imply execution approval.
- Execution approval does not imply repeated or autonomous activation.
- Release readiness does not imply release execution.
- Secret broker design does not imply secret access.
- Connector policy draft does not imply network access.

## Initial Epic 6 Limits

| Limit | Value |
| --- | --- |
| Max delegation depth | `2` |
| Max total agents per task | `12` |
| Max creator agents per task | `2` |
| Max developer agents per task | `4` |
| Max remote-tool-enabled agents per task | `2` |
| Max secret-capable agents per task | `0` by default |
| Production release execution | Approval-gated |
| Protected branch merge | Approval-gated |
| Destructive operations | Approval-gated |

## Stop Conditions

Stop immediately on:

- Unapproved authority escalation.
- Raw secret exposure.
- Connector use without approved policy.
- Vector indexing without approved policy.
- Child subagent creation beyond depth or count.
- Developer/Creator write outside approved paths.
- Remote write outside approved repository allowlist.
- Production/native release execution without release approval.
- Protected-branch merge or destructive operation without approval.
- Checker, Maintainer/Governance, or human approval gap.
