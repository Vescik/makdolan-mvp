# Safe Autonomous PR Lifecycle Example

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-safe-autonomous-pr-lifecycle-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example only; does not define current project state or grant action authority. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Scenario

A human approves Release Autonomy Level 3 for an epic branch after local phase certificates pass.

## Allowed Flow

1. Read release goal contract and approval profile.
2. Run local certificate and release-readiness aggregation checks.
3. Generate release candidate packet and PR body.
4. Push only the certified branch if the PR gate passes.
5. Open or update PR.
6. Monitor CI.
7. If CI fails inside approved scope, apply the smallest repair and rerun validation.
8. Stop when PR is green and report merge remains gated.

## Required Boundary Statement

This example does not authorize merge, final certification, final certificate storage, GitHub Release, deployment, native release, branch protection changes, or secret access.
