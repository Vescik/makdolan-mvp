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

Approval profiles must not reinterpret missing future release artifacts as current-stage approval. Use `.ai/brain/release_orchestrator/policies/release_artifact_lifecycle_policy.md` to classify expected future artifacts, post-merge artifacts, and current blockers before deciding whether a requested action is inside the profile.

## Approval Modes

Approval may be granted at three different levels:

| Mode | Meaning | Allowed use |
| --- | --- | --- |
| Command-level approval | The agent asks before each remote write command. | Useful for RAL-2 or manually supervised remote writes. |
| Profile-level approval | A human approves a bounded release goal and autonomy profile before execution. | Required for RAL-3 and above. |
| Unattended profile approval | A human-approved profile explicitly allows listed RAL-3 PR lifecycle actions to run without per-command prompts in an environment configured for unattended execution. | Allowed only for RAL-3 PR lifecycle actions, never merge, final certification, release, deploy, secrets, branch protection, or RAL-4+. |

`AskApproval=Never` is valid only with profile-level approval that explicitly grants unattended execution for the requested RAL-3 actions. It must not be treated as a blanket permission to run remote commands.

Unattended profile approval must include:

- Exact allowed commands or mechanisms.
- Source branch and target branch.
- Remote repository or surface.
- Required local gates.
- Required remote action log path.
- Post-action verification requirements.
- Expiration or revocation condition.
- Emergency stop path.

If the environment blocks an approved unattended command anyway, the agent must stop and report `environment_policy_blocker`.
