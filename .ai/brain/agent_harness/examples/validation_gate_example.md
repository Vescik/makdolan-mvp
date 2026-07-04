# Validation Gate Example

| Field | Value |
| --- | --- |
| artifact_class | template |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 06 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-06-IMPLEMENT |

## Purpose

This example shows how to run a local validation gate for Agent Harness work. It is a template and does not certify any current phase.

## Example Goal Contract

| Field | Example value |
| --- | --- |
| Objective | Validate an Agent Harness governance change before Checker review. |
| Task type | `validation-gate` |
| Done when | Required commands run, evidence is recorded, skipped checks are justified, blockers are separated from warnings, and local-only readiness limits are stated. |
| Allowed scope | Run local documented validation commands and inspect generated outputs. |
| Forbidden scope | No fixes unless separately approved, no publication, no merge, no release, no deployment, no remote calls, no secrets, no automation activation. |

## Context Intake

Validation-gate work may use a Checker context packet or impact report to identify validation requirements. Generated output must be checked against direct source files and command output.

## Direct Source Inspection

Inspect validation profiles, package scripts, changed files, schema contracts, active epic workspace, and the validation loop contract before deciding which commands are sufficient.

## Validation Evidence

Example evidence table:

| Command | Result | Key output | Scope covered | Follow-up |
| --- | --- | --- | --- | --- |
| `npm run brain:index` | `PASS` | Index files regenerated. | AI Brain discoverability. | None. |
| `npm run brain:health` | `PASS` | 0 errors, 0 warnings. | Metadata, memory, generated freshness, references, generated text secret scan. | None. |
| `git diff --check` | `PASS` | No whitespace errors. | Diff hygiene. | None. |
| `bash scripts/diff-gate.sh` | `PASS` | Typecheck, lint, tests, web build, smoke checks passed. | Full local confidence gate. | Remote, native, merge, and release gates remain separate. |

## Handoff Behavior

The validation handoff records exact commands, results, key output, skipped checks, expected failures, generated artifacts updated, changed files reviewed, blockers, warnings, and the next Checker or Maintainer step.

## Stop Conditions

Stop if a required check fails, a skipped check affects done criteria, generated text contains restricted data, local validation is used as production/release readiness, or validation would require secrets, remote services, MCP, embeddings, vector DB, deployment, release, or destructive operations.

## Contradiction And Knowledge Gap Handling

Validation may show a local command passes while domain gaps remain. The gate must preserve those gaps and state what the command does not prove.

## Local Validation Boundary

The validation gate supports local task or phase evidence only. It does not replace GitHub Actions, remote Codex review, branch protection, required human review, native production validation, final release certification, or GitHub Release prerequisites.
