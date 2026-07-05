# Release Orchestrator Schema

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-release-orchestrator-schema` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines shared metadata, release authority, evidence, and safety expectations for Release Orchestrator artifacts. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-01-IMPLEMENT` |

## Purpose

This schema defines common expectations for Release Orchestrator documents and evidence. The machine-readable companion is `RELEASE_ORCHESTRATOR_SCHEMA.yaml`.

Phase 01 defines contracts only. It does not implement automation, release execution, remote services, workflow dispatch, deployment, or GitHub Release creation.

## Required Document Metadata

New Release Orchestrator Markdown contracts should include:

| Field | Required | Meaning |
| --- | --- | --- |
| `id` | yes | Stable lowercase artifact identifier. |
| `class` | yes | Source class from AI Brain governance. |
| `owner` | yes | Role accountable for review and maintenance. |
| `status` | yes | `draft`, `active`, `needs-review`, `superseded`, or `archived`. |
| `authority` | yes | What the artifact may decide. |
| `domain` | yes | Release orchestration domain. |
| `created` | yes | Creation date. |
| `last_reviewed` | yes | Last review date. |
| `review_after` | yes | Freshness review date. |
| `source_prompt` | no | Prompt or decision that created the artifact. |

## Shared Release Evidence Fields

Release evidence artifacts should preserve:

| Field | Required | Meaning |
| --- | --- | --- |
| `epic_id` | yes | Epic workspace ID. |
| `release_goal_id` | yes | Release goal contract ID. |
| `autonomy_profile_id` | yes | Approved autonomy profile ID. |
| `autonomy_level` | yes | Release autonomy level 0 through 7. |
| `target_branch` | yes | Branch targeted by the release step. |
| `source_branch` | conditional | Source branch when PR lifecycle work is involved. |
| `target_sha` | conditional | Target SHA inspected or certified. |
| `preconditions` | yes | Required facts before action. |
| `gate_results` | yes | Gate names, verdicts, evidence, and blockers. |
| `actions_requested` | yes | Actions planned or requested by the release goal. |
| `actions_allowed` | yes | Actions allowed by the autonomy profile. |
| `actions_forbidden` | yes | Actions forbidden or deferred. |
| `post_action_verification` | yes | Checks required after each allowed action. |
| `rollback_or_stop_path` | yes | Disable, rollback, or stop action. |
| `audit_log_ref` | yes | Audit log path or ID. |
| `source_evidence` | yes | Direct source files inspected. |
| `readiness_boundaries` | yes | What the evidence does not prove. |

## Remote Action Invariant

Every remote action must have all of the following before execution:

1. Approved release goal contract.
2. Approved autonomy profile.
3. Explicitly allowed action for the current autonomy level.
4. Preconditions satisfied.
5. Required gate result.
6. Action log entry.
7. Post-action verification plan.
8. Rollback, disable, or emergency stop path.
9. Source-of-truth evidence.
10. No active hard stop.

If any item is missing, the action is blocked.

## Source Protection Rules

Release Orchestrator artifacts must:

1. Prefer canonical files over generated, advisory, memory, archive, template, and example files.
2. Use active epic workspace files for active epic state.
3. Treat release candidate packets, action logs, audit logs, and aggregation reports as evidence, not authority.
4. Preserve contradictions, gaps, stale evidence, weak evidence, blocked evidence, unknowns, missing owners, and missing metadata.
5. Require direct source inspection before publication, merge, final certification, GitHub Release, deployment, or source-of-truth claims.
6. Stop when two active canonical sources conflict and the correct answer is not obvious.

## Readiness Boundary

A local Release Orchestrator validation pass does not approve merge, final certification, GitHub Release, deployment, production, native release, branch-protection changes, or secret access.
