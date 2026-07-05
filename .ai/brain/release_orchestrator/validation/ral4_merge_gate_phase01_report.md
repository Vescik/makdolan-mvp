# RAL-4 Merge Gate Phase 01 Report

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-ral4-merge-gate-phase01-report` |
| class | `generated` |
| status | `complete_with_warnings` |
| date | 2026-07-05 |
| generated_by | Codex |
| source_prompt | `MIP-RO-RAL4-MERGE-GATE-PHASE-01-IMPLEMENT` |
| authority | Records RAL-4 merge gate contract and dry-run checker implementation evidence only; does not authorize or perform merge. |

## Files Inspected

- `.ai/brain/release_orchestrator/`
- `.ai/brain/release_orchestrator/gates/merge_gate.md`
- `.ai/brain/release_orchestrator/policies/release_autonomy_levels.md`
- `.github/workflows/epic-pr-review.yml`
- `.github/workflows/verify-mobile-web.yml`
- `docs/epic-branch-policy.md`
- `scripts/check-release-candidate-preflight.mjs`
- `scripts/build-release-candidate-packet.mjs`
- `package.json`

## Files Created

- `.ai/brain/release_orchestrator/activation/epic4_ral4_merge_autonomy_profile.md`
- `.ai/brain/release_orchestrator/gates/ral4_merge_gate.md`
- `.ai/brain/release_orchestrator/evidence/merge_eligibility_report.schema.json`
- `scripts/check-ral4-merge-eligibility.mjs`
- `.ai/brain/release_orchestrator/examples/ral4_merge_eligibility_example.md`
- `.ai/brain/release_orchestrator/validation/ral4_merge_gate_phase01_report.md`

## Files Changed

- `package.json`

## Merge Profile Summary

The Epic 4 RAL-4 profile defines a dry-run-only merge eligibility boundary for `epic/epic-4-agent-harness` targeting `main`. It requires verified PR identity, branch protection, required checks, remote Codex gate evidence, review evidence when applicable, and local release evidence with no blockers.

## Merge Gate Summary

The RAL-4 gate explicitly states that unknown branch protection or unverified required checks prevent proving merge eligibility. The gate allows dry-run assessment only and does not allow merge, push, PR update, workflow dispatch, GitHub Release, deployment, secrets, or branch protection changes.

## Script Behavior

`scripts/check-ral4-merge-eligibility.mjs`:

- Accepts `--epic epic-4`.
- Accepts optional `--pr <number-or-url>`.
- Accepts `--json`.
- Reads local release evidence.
- Uses read-only GitHub CLI calls when available to inspect PR and branch protection status.
- Reports `eligible`, `not_eligible`, or `not_proven`.
- Treats missing PR, unknown branch protection, missing checks, failed checks, and missing approval evidence as blockers or not-proven states.
- Does not merge, push, update PRs, dispatch workflows, access secrets, deploy, create releases, or change branch protection.

## Validation

| Command | Result |
| --- | --- |
| `node --check scripts/check-ral4-merge-eligibility.mjs` | PASS |
| `node scripts/check-ral4-merge-eligibility.mjs --epic epic-4 --json` | PASS; dry-run report generated, `merge_eligible=false`, eligibility `not_eligible`, 4 blockers because no PR exists and required checks cannot be verified. |
| `npm run brain:health` | PASS; 0 errors, 0 warnings before final index refresh. |
| `npm run brain:index` | PASS; indexed 669 files across 117 directories. |
| `git diff --check` | PASS |

## Current Dry-Run Findings

The checker correctly does not claim merge eligibility for the current repository state.

Current blockers:

- No open PR found from `epic/epic-4-agent-harness` to `main`.
- Required branch-protection check `verify` cannot be verified without a PR.
- Required branch-protection check `epic_pr_codex_gate` cannot be verified without a PR.
- `epic_pr_codex_gate` is required but not successful.

Branch protection was verified read-only and currently requires:

- `verify`
- `epic_pr_codex_gate`

## Boundary Confirmation

No merge, push, PR update, workflow dispatch, GitHub Release, deploy, secret access, branch protection change, or RAL-5/RAL-6 behavior occurred during this implementation.
