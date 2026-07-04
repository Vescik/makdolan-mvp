# RAL-3 CI Repair Loop

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral3-ci-repair-loop` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines scoped CI repair boundaries for future RAL-3 PR lifecycle autonomy. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-04-IMPLEMENT` |

## Purpose

The RAL-3 CI repair loop allows a future approved agent to repair CI blockers that are caused by the current epic branch and are inside the approved release goal and file scope. Phase 04 defines the loop only; it does not monitor live CI or push repair commits.

## Loop

1. Read failing PR check names and summaries.
2. Classify each failure as in scope, out of scope, infrastructure, secret-gated, release-gated, or unknown.
3. Stop if any failure requires secrets, branch protection, repository settings, final certification, GitHub Release, deployment, native release, production access, or out-of-scope changes.
4. Inspect relevant local files.
5. Plan the smallest repair.
6. Apply repair only when future execution is approved and file scope permits it.
7. Run matching local validation.
8. Update local evidence and remote action logs.
9. Push the repair commit only when RAL-3 execution is approved and the PR lifecycle gate still passes.
10. Stop after two failed repair attempts for the same failure signature.

## Allowed Repair Scope

- TypeScript, lint, test, static analysis, documentation, or release-evidence fixes caused by the current epic branch.
- Workflow evidence alignment when the change does not weaken gates.
- Small fixes required to make existing checks pass while preserving acceptance criteria.

## Forbidden Repair Scope

- Disabling checks.
- Weakening lint, tests, build, branch protection, or release gates.
- Hiding failures.
- Rewriting unrelated product behavior.
- Changing dependencies unless explicitly approved.
- Reading or printing secrets.
- Touching `.env.local` or credential files.
- Dispatching workflows manually.
- Merging, releasing, tagging, deploying, or creating final certification evidence.

## Stop Conditions

- Same failure repeats after two repair attempts.
- Failure is outside approved release goal or file scope.
- Failure requires secret, production, deployment, native signing, or store access.
- Failure requires branch protection or repository settings changes.
- Repair would exceed RAL-3.
- Local validation cannot be run or fails after repair.
- Human reviewer or emergency stop policy blocks continuation.

## Evidence

Each future repair attempt must record:

- Check name.
- Failure signature.
- Classification.
- Files inspected.
- Files changed.
- Validation run.
- Result.
- Whether a push was planned or executed.
- Stop decision if not repaired.
