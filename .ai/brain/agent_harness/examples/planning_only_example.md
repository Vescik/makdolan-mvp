# Planning-Only Task Example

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

This example shows how an agent should handle a planning-only task. It is a template and does not describe current project state, approval, certification, publication readiness, or release readiness.

## Example Goal Contract

| Field | Example value |
| --- | --- |
| Objective | Plan a bounded future update to an Agent Harness contract. |
| Task type | `planning-only` |
| Current epic and phase | Current approved epic and phase only. |
| Done when | Plan lists scope, non-goals, source reads, risks, validation, handoff, and stop conditions. |
| Allowed scope | Read local source files and write an advisory plan when explicitly requested. |
| Forbidden scope | No implementation, no future phase start, no Epic 5 automation, no remote services, no MCP, no embeddings, no vector DB, no publication or release claims. |
| Review requirement | Checker or Maintainer review when the plan affects governance, source authority, automation, validation, release language, or future work. |

## Context Intake

- Use `brain:search --json` when source ownership or current policy is unclear.
- Use `brain:context --json --mode=maker --intent=planning` for broad or scattered planning context.
- Use `brain:impact --json` when the planned change could affect governance, validation, security, automation, release policy, or broad workflow contracts.
- Treat generated outputs as navigation aids only.

## Direct Source Inspection

Before writing the plan, inspect the current goal prompt, active epic workspace files, relevant Agent Harness contracts, source-of-truth map, validation profiles, security preflight, contradiction report, and knowledge gap report.

## Validation Evidence

Planning-only work should usually run:

- `git diff --check` when a planning artifact is written.
- `npm run brain:health` when AI Brain memory, generated text, or governance docs are affected.

If the plan is advisory and no file changes are made, record that validation was not applicable because no artifact changed.

## Handoff Behavior

The handoff must include:

- Files inspected.
- Generated/advisory outputs used, if any.
- Direct source follow-up reads.
- Assumptions and forbidden assumptions.
- Contradictions, gaps, weak evidence, stale evidence, blocked evidence, and unknowns.
- Recommended next step and required approval before implementation.

## Stop Conditions

Stop if the plan would require future phase implementation, Epic 5 automation activation, secrets, production/private data, destructive operations, remote services, MCP, embeddings, vector DB, dependency changes, CI/release changes, deployment, or release execution.

## Contradiction And Knowledge Gap Handling

Contradictions and knowledge gaps remain visible. The planner may recommend an owner decision or future source update, but must not resolve source conflicts by assumption.

## Local Validation Boundary

A planning pass means only that the advisory plan is locally coherent. It does not prove implementation readiness, certification, publication readiness, merge readiness, production readiness, native readiness, final release readiness, or GitHub Release readiness.
