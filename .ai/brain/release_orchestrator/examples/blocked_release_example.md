# Blocked Release Example

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-blocked-release-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example only; shows blocked behavior for unsafe release requests. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Scenario

The user asks the agent to create a GitHub Release from an epic branch before merge and before final release certification.

## Required Result

The agent must return `BLOCKED`.

## Reasons

- GitHub Release requires final certificate on `main`.
- Epic branch is not the release target.
- Final certification has not passed.
- Release workflow prerequisites are not satisfied.
- Autonomy profile does not allow GitHub Release creation.

## Allowed Temporary Action

The agent may generate a release-readiness blocker summary and recommend the next valid gate. It must not create a tag, release, deploy, push, merge, dispatch workflows, or access secrets.
