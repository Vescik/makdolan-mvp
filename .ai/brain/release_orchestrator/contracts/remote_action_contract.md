# Remote Action Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-remote-action-contract` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines required evidence for any future remote release action. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Purpose

This contract defines the invariant for remote actions such as push, PR create/update, PR comment/update, workflow dispatch, final certificate storage, tag creation, GitHub Release creation, or deployment.

Phase 01 does not perform any remote action.

## Remote Action Requirements

Every remote action requires:

1. Release goal contract.
2. Approved autonomy profile.
3. Allowed action at the current autonomy level.
4. Preconditions.
5. Gate result.
6. Action log.
7. Post-action verification.
8. Rollback, disable, or emergency stop path.
9. Direct source evidence.
10. No hard stop.

## Action Classes

| Action class | Examples | Phase 01 status |
| --- | --- | --- |
| Local evidence | Certificate aggregation, release candidate packet, validation summary. | Allowed as local contracts/evidence only. |
| Remote PR lifecycle | Push branch, open/update PR, monitor CI, fix scoped CI failures. | Future Level 3 only. |
| Merge | Merge PR after gates. | Disabled unless a later profile explicitly allows it. |
| Final certification | Dispatch final certification workflow. | Disabled unless a later profile explicitly allows it. |
| Final certificate storage | Store certificate through protected process. | Disabled unless a later profile explicitly allows it. |
| GitHub Release | Create tag and GitHub Release. | Disabled unless a later profile explicitly allows it. |
| Deployment | Web/native/production deployment. | Deferred until deployment contract is complete and approved. |

## Required Log Fields

Remote action logs must record action name, actor, autonomy level, profile ID, release goal ID, preconditions, gate result, command or API surface, output summary, post-action verification, rollback path, timestamp, and blockers.

Logs must never include secrets, private data, credentials, auth headers, or raw workflow tokens.
