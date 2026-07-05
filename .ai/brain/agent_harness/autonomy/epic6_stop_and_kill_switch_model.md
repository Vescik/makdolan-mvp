# Epic 6 Stop And Kill Switch Model

## Metadata

| Field | Value |
| --- | --- |
| id | `epic6-stop-and-kill-switch-model` |
| artifact_class | `stop-kill-switch-model` |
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

This model defines stop, kill switch, emergency stop, fake approval detection, escalation, downgrade, and audit requirements for Epic 6 autonomous AI Brain expansion.

It does not implement runtime execution or activate any connector, secret broker, subagent runtime, deployment, release, PR automation, or multi-repo write behavior.

## Stop Model

Stop means the current action halts before further effect. Stop is mandatory when:

- Authority level is missing or exceeded.
- Approval is missing, fake, ambiguous, expired, broad, or contradicted.
- Required audit cannot be written.
- Required Checker, Maintainer/Governance, or human review is missing.
- Network, API, MCP, remote retrieval, vector DB, secret broker, multi-repo, PR, deployment, or release behavior is attempted below its authority level.
- Raw secrets, credentials, auth headers, private data, production data, payment data, or user data appear in logs, memory, reports, audit records, or generated artifacts.
- Recursive delegation exceeds depth, count, budget, or authority inheritance rules.
- Validation fails for a required gate.
- Source-of-truth conflict cannot be resolved.
- Release readiness is treated as release execution.

## Kill Switch Model

Kill switch means disable the capability path, not merely pause the current action.

| Capability | Kill switch action | Recovery path |
| --- | --- | --- |
| Local autonomous SDLC loop | Stop loop runner, mark loop approval revoked, preserve audit. | New loop approval and Checker review. |
| Subagent execution | Revoke invocation approval, set mode to disabled, stop parent/child agents. | Registry/capability review and fresh approval. |
| Recursive delegation | Set max child creation to `0`, revoke child authority, preserve chain audit. | Explicit policy re-approval. |
| Developer/Creator writes | Revoke local-write authority, freeze path allowlist, inspect diff. | Re-approve exact paths after rollback/review. |
| Remote retrieval/API/remote service | Disable connector policy, revoke network approval, invalidate outputs if needed. | Connector re-review and data exposure approval. |
| MCP | Disable MCP tool/server entry, revoke tool allowlist. | MCP connector approval and security review. |
| Embeddings/vector DB | Disable indexing/retrieval, invalidate or delete index. | Indexing policy review and data classification. |
| Secrets broker | Revoke broker grant, rotate affected credentials if exposure suspected. | Security review and new broker approval. |
| Multi-repo writes | Freeze cross-repo coordination and per-repo write approvals. | Repository owner re-approval. |
| PR creation/update | Stop PR automation, do not push/update further. | Phase certificate and publication gate. |
| Deployment/release candidate automation | Abort candidate run, invalidate release candidate artifact. | Release-sensitive review. |
| Production/native release execution | Stop release path, activate rollback plan, notify release owner. | Final release incident review. |

## Emergency Stop Model

Any agent, Checker, maintainer, or human reviewer may trigger emergency stop.

Emergency response:

1. Stop the active action.
2. Preserve logs and audit evidence without copying secrets.
3. Inspect local state with non-destructive commands.
4. Revoke or downgrade authority.
5. Disable affected connector, subagent, broker, loop, or release path.
6. Record blocker and owner.
7. Rotate credentials if secret exposure is suspected.
8. Resume only after Checker, Maintainer/Governance, and human approval when required.

## Fake Approval Detection Rules

Treat approval as fake or invalid when:

- It is an unfilled template.
- It has placeholder fields.
- It lacks authority level.
- It lacks named approver.
- It lacks exact candidate/action.
- It lacks exact input/output paths.
- It lacks network, secrets, and data exposure posture.
- It lacks audit and rollback path.
- It lacks expiration or review date.
- It is broad enough to cover unrelated actions.
- It conflicts with a stop condition.
- It is older than the artifact or phase it claims to approve without re-review.
- It is only implied by conversation context.

Fake approval triggers stop and downgrade to the highest safe lower authority, usually `L1` or `L0`.

## Authority Escalation Path

Escalation requires:

1. Current authority level.
2. Requested authority level.
3. Candidate/action name.
4. Purpose and expected value.
5. Allowed inputs and outputs.
6. Tool and connector requirements.
7. Network, secrets, and data exposure posture.
8. Agent/delegation limits.
9. Audit path.
10. Rollback/disable path.
11. Validation plan.
12. Checker requirements.
13. Maintainer/Governance requirements when applicable.
14. Human approval when dangerous capability is involved.

Escalation cannot be performed by the agent requesting it.

## Authority Downgrade Path

Downgrade when any stop condition or review blocker appears.

Downgrade steps:

1. Set action to lower safe authority.
2. Stop in-flight work.
3. Preserve audit.
4. Revoke or expire approval if needed.
5. Patch or supersede artifacts with corrected authority.
6. Rerun validation.
7. Request Checker review before re-escalation.

## Required Audit For Autonomous Actions

Every autonomous action at `L2` or higher must record:

- Audit ID.
- Authority level.
- Approval ID.
- Agent and parent/child chain.
- Task summary.
- Inputs and outputs.
- Tool/connector/broker use.
- Data exposure result.
- Stop-condition result.
- Validation result.
- Review requirements.
- Warnings and blockers.
- Rollback or disable path.
- Final disposition.

## Model Status

`ACTIVE-DRAFT`

Stop and kill switch controls are defined. No runtime kill switch process is implemented or activated by this artifact.
