# Approval Profile Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-approval-profile-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines required approval profile fields before Release Orchestrator autonomy can be granted. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Purpose

An approval profile is the human-approved permission envelope for a release goal. It must be explicit, bounded, and revocable.

## Required Profile Fields

| Field | Required content |
| --- | --- |
| Profile ID | Stable ID. |
| Owner | Human owner or accountable role. |
| Reviewer | Required Checker or release reviewer. |
| Release goal ID | Goal contract this profile applies to. |
| Autonomy level | 0 through 7. |
| Allowed actions | Exact actions allowed. |
| Forbidden actions | Actions blocked even if technically possible. |
| Branch scope | Allowed branches and targets. |
| File/write scope | Allowed local file writes. |
| Remote scope | Allowed remote surfaces. |
| Secrets posture | Required secrets by name only or explicit none. |
| Data exposure | Data sent externally, if any. |
| Expiration | Date or event when approval expires. |
| Emergency stop | Who can stop and how. |
| Rollback/disable | How to undo or disable effects. |

## Default Deny

Any action not explicitly allowed is forbidden.

Merge, final certification dispatch, final certificate storage, GitHub Release, deployment, native release, production actions, branch protection, and secret access are disabled unless explicitly allowed by the approval profile and the corresponding gate passes.

RAL-3 design availability does not activate RAL-3 execution. A future RAL-3 run requires a separate approved release goal contract, a human-approved RAL-3 approval profile, final local preflight, a current gate pass, clean publication state, explicit execution prompt, and remote action logging. The approval profile must name allowed actions by exact operation; broad phrases such as "release prep approved" or "ready for release prep" are insufficient.
