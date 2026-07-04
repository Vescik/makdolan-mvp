# Release Goal Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-release-goal-contract` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines required fields for a release goal before any Release Orchestrator action may be planned or executed. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Purpose

A release goal contract is the required owner-approved scope record for policy-bounded release work. No remote action may run from intent alone; it must be tied to a release goal contract and an autonomy profile.

## Required Fields

| Field | Meaning |
| --- | --- |
| `release_goal_id` | Stable ID for the release goal. |
| `epic_id` | Epic workspace being released or prepared. |
| `objective` | Exact release objective. |
| `requested_autonomy_level` | Requested release autonomy level, 0 through 7. |
| `autonomy_profile_id` | Approved profile that grants or denies actions. |
| `allowed_actions` | Explicitly allowed local and remote actions. |
| `forbidden_actions` | Actions that remain blocked regardless of convenience. |
| `required_gates` | Gate names that must pass before each action. |
| `source_files_required` | Canonical files that must be inspected directly. |
| `validation_commands` | Required local validation. |
| `remote_action_policy_ref` | Policy used for all remote actions. |
| `approval_profile_ref` | Approval profile governing action authority. |
| `emergency_stop_ref` | Emergency stop path. |
| `rollback_policy_ref` | Rollback or disable path. |
| `audit_log_path` | Where action/audit evidence is recorded. |
| `human_approvals` | Required human approvals, with owner role and scope. |
| `readiness_boundaries` | Claims that remain out of scope. |

## Required Boundaries

The contract must state that local validation is not production, native, public, merge, final certification, deployment, or GitHub Release readiness.

Merge, final certification workflow dispatch, final certificate storage, GitHub Release creation, deployment, and native release remain disabled unless the autonomy profile explicitly allows them and the matching gate passes.

## Stop Conditions

Stop when:

- The goal does not name an autonomy profile.
- Requested action is not explicitly allowed.
- Required gate result is missing or stale.
- Phase certificate, release aggregation, PR check, final certificate, or release evidence is stale.
- Secrets, credentials, private data, production data, or branch protection changes are required without approval.
- The work would introduce remote services, external APIs, MCP, embeddings, vector DB, scheduled agents, background scans, or worktrees without later explicit approval.
