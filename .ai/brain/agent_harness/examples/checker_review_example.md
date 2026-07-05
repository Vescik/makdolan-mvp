# Checker Review Example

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

This example shows how a Checker should review a local Agent Harness implementation. It is a template and does not itself approve any current diff.

## Example Goal Contract

| Field | Example value |
| --- | --- |
| Objective | Review an implemented phase artifact set against the accepted prompt and active epic workspace. |
| Task type | `checker-only` |
| Done when | Checker returns `PASS`, `CONDITIONAL PASS`, or `FAIL` with blockers, warnings, validation evidence, and next-step decision. |
| Allowed scope | Read current diff, required files, validation output, active epic workspace, source boundaries, and governance contracts. |
| Forbidden scope | No implementation edits except an explicitly requested checker report. No certification, publication, merge, deploy, release, automation activation, remote calls, or source-of-truth promotion. |

## Context Intake

Checker work may use `brain:context --json --mode=checker --intent=review` when context is scattered. The generated packet is advisory. The Checker must still inspect the diff, required source files, validation output, and active epic workspace directly.

## Direct Source Inspection

The Checker inspects:

- Prompt acceptance gate.
- Current `git diff` and untracked files.
- Required created/changed files.
- Source boundaries and source-of-truth map.
- Relevant stop conditions, escalation matrix, validation loop, acceptance gate, and automation boundary.

## Validation Evidence

The Checker verifies whether commands match the risk profile. Passing commands are accepted only when they cover the changed files and done criteria. Skipped checks require specific reasons. Relevant failures are blockers.

## Handoff Behavior

Checker output must include:

- Final status.
- File completeness report.
- Source-of-truth compliance.
- Scope compliance.
- Automation boundary review.
- Validation report.
- Blockers and warnings separated.
- Required fixes.
- Next-step decision.

## Stop Conditions

Reject or fail the review when required files are missing, schema files do not parse, validation fails, future-scope work appears, hard limits are weakened, source-of-truth protections are weakened, contradictions are resolved by assumption, or generated output is promoted to canonical authority.

## Contradiction And Knowledge Gap Handling

The Checker verifies that active contradictions, gaps, `TBD`s, stale evidence, weak evidence, blocked evidence, unknowns, and missing owners remain visible. A local pass cannot erase those items unless the current task includes accepted owner-backed resolution evidence.

## Local Validation Boundary

Checker `PASS` is local review evidence only. It does not create a phase certificate, allow push/PR update, prove merge readiness, prove release readiness, or authorize automation.
