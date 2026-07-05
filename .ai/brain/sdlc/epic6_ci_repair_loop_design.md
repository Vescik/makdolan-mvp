# Epic 6 CI Repair Loop Design

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-ci-repair-loop-design` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines CI repair as a gated future/limited track. It does not access remote CI, GitHub APIs, PRs, or workflows. |
| domain | AI Brain autonomous SDLC |
| epic | `epic-6` |
| phase | `phase-10-autonomous-sdlc-loop-v1` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

CI Repair Loop v1 diagnoses validation failures and proposes or performs bounded local repairs. Remote CI inspection, GitHub check access, PR updates, workflow edits, and automatic pushes are not authorized by this design.

## Modes

| Mode | Behavior | Authority |
| --- | --- | --- |
| `diagnosis-only` | Inspect local command output and propose cause. | `L1` |
| `local-repair-proposal` | Draft patch/test/docs repair proposal. | `L1-L2` |
| `bounded-local-repair` | Apply approved local repair and rerun validation. | `L3-L4` |
| `remote-ci-assisted` | Future only; inspect remote CI through approved connector. | `L6-L10` depending connector/PR action |

## Repair Policy

- Default max repair iterations: `2`.
- Max with explicit approval: `3`.
- Each iteration must record hypothesis, files changed, validation run, result, and rollback.
- Stop after iteration budget is exhausted.
- Stop if the fix requires workflow mutation, dependency installation, network access, secrets, private/production data, PR behavior, deployment, or release.

## Forbidden Repairs

- Deleting failing tests.
- Weakening assertions.
- Marking tests skipped/todo only to pass.
- Silencing lint/type errors without root-cause analysis.
- Editing CI workflow files to bypass checks.
- Hiding validation failure.
- Pushing automatic repair commits or PR updates without `L10` approval.

## Output

CI repair output must include:

- Failure summary.
- Root-cause hypothesis.
- Repair attempts.
- Commands run.
- Validation result.
- Remaining failures.
- Stop conditions.
- Rollback notes.
- Recommendation: pass, pass with warnings, defer, fail, or block.
