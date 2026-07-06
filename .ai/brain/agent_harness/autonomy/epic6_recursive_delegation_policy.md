# Epic 6 Recursive Delegation Policy

## Metadata

| Field | Value |
| --- | --- |
| id | `epic6-recursive-delegation-policy` |
| artifact_class | `delegation-policy` |
| lifecycle_status | `active-draft` |
| owner | AI Brain Maintainers |
| epic | `epic-6` |
| phase | `phase-02-autonomy-constitution-authority-model` |
| prompt_id | `MIP-E6-PHASE02-AUTONOMY-CONSTITUTION-001` |
| build_loop_mode | `autonomy-governance-and-authority-model` |
| created | `2026-07-06` |
| last_reviewed | `2026-07-06` |
| review_after | `2026-08-06` |

## Purpose

This policy defines bounded recursive subagent creation for Epic 6. Recursive delegation is in scope, but only under explicit authority, limits, registry controls, audit, review, stop conditions, and rollback/disable paths.

This policy does not activate runtime subagent execution by itself.

## Initial Limits

| Limit | Value |
| --- | --- |
| Max delegation depth | `2` |
| Max total agents per task | `12` |
| Max child agents per parent | `4` |
| Max developer agents per task | `4` |
| Max creator agents per task | `2` |
| Max remote-tool-enabled agents per task | `2` |
| Max secret-capable agents per task | `0` by default |

## Delegation Modes

| Mode | Minimum authority | Description |
| --- | --- | --- |
| Recommendation-only | `L1` | Main agent or subagent recommends another agent without invoking it. |
| Local artifact delegation | `L2` | Agent writes a delegation plan, audit record, or advisory output. |
| Local implementation delegation | `L3` | Developer/Creator subagent writes approved local paths. |
| Local validation delegation | `L4` | Agent runs approved local checks. |
| Local autonomous loop delegation | `L5` | Bounded loop delegates within local limits. |
| Remote-tool delegation | `L6-L7` | Delegated agent uses connector/API/MCP with approval. |
| Secret-capable delegation | `L8` | Disabled by default; requires broker approval. |

## Authority Inheritance

Child authority is the minimum of:

- Parent authority.
- Task approval authority.
- Registry maximum authority.
- Capability map maximum authority.
- Tool permission maximum authority.
- Data exposure approval.
- Human approval record.

Child agents cannot escalate authority. Escalation requests must return to the main agent and human approval path.

## Required Registry Fields

Every parent and child subagent must have:

- Agent ID.
- Name.
- Owner.
- Purpose.
- Allowed inputs.
- Allowed outputs.
- Maximum authority level.
- Tool permissions.
- File permissions.
- Network posture.
- Secrets posture.
- Child delegation permission.
- Max child count.
- Review requirements.
- Expiration or review date.

## Required Audit Fields

Every recursive delegation event must record:

- Delegation ID.
- Parent agent ID.
- Child agent ID.
- Depth.
- Authority level.
- Approval ID.
- Reason for child creation.
- Accepted and rejected alternatives.
- Input and output paths.
- Tool permissions.
- Stop-condition check.
- Reviewer requirements.
- Completion outcome.
- Rollback or disable path.

## Stop Conditions

Stop recursive delegation immediately when:

- Max depth is exceeded.
- Max total agents is exceeded.
- Max child agents per parent is exceeded.
- Developer, Creator, remote-tool-enabled, or secret-capable limits are exceeded.
- Child requests higher authority than parent.
- Registry entry is missing or stale.
- Capability map entry is missing.
- Approval is missing, fake, broad, expired, or ambiguous.
- Audit log cannot be written.
- Child attempts unapproved network, MCP, API, secret, multi-repo, PR, release, deployment, workflow, or destructive action.
- Child output contains raw secrets or private/production data.
- Checker, Maintainer/Governance, or human reviewer blocks delegation.

## Rollback And Disable

Rollback recursive delegation by:

1. Stopping the parent and all active children.
2. Preserving audit logs.
3. Revoking child authority.
4. Reverting or superseding child outputs.
5. Reverting local writes if approved rollback requires it.
6. Disabling connector/broker/retrieval access if used.
7. Recording blocker and required review.

## Checker Requirements

Checker review is required:

- Before moving from recommendation-only to runtime recursive delegation.
- Before any child agent writes local source/test/docs artifacts.
- Before any remote-tool-enabled child agent is used.
- Before any authority limit increase.
- After any recursive delegation stop condition.

## Policy Status

`ACTIVE-DRAFT`

Bounded recursive delegation is defined but not activated by this artifact.
