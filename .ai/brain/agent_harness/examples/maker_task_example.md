# Maker Task Example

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

This example shows how a Maker should perform a bounded local implementation task. It is an inactive template and does not authorize product runtime behavior, automation, publication, deployment, or release.

## Example Goal Contract

| Field | Example value |
| --- | --- |
| Objective | Add or update an approved Agent Harness documentation artifact. |
| Task type | `implementation` |
| Done when | Required artifact exists, source boundaries are preserved, validation passes, memory/workspace updates are complete when required, and checker handoff is ready. |
| Allowed scope | Files named by the current phase prompt and necessary navigation, memory, generated index, or active epic workspace updates. |
| Forbidden scope | Product runtime changes, source code changes outside approval, future phase work, Epic 5 automation, scheduled agents, background scans, worktree orchestration, automatic PRs, remote services, external APIs, MCP, embeddings, vector DB, secrets, `.env.local`, push, PR, merge, deploy, or release. |

## Context Intake

For meaningful Maker work:

1. Read the accepted prompt and active epic workspace.
2. Run or record the skipped reason for Epic 3 context intake when context is scattered.
3. Read direct source files after generated search, context, or impact output.
4. Record `safe_to_proceed`, `human_review_required`, contradictions, gaps, warnings, confidence, and freshness when present.

## Direct Source Inspection

The Maker inspects:

- `AGENTS.md`.
- Active phase prompt.
- Relevant Agent Harness contracts.
- Source-of-truth map and security preflight.
- Contradiction and knowledge gap reports.
- Validation profiles and package scripts.

Generated or advisory output may route the Maker to files but cannot prove a claim by itself.

## Validation Evidence

For AI Brain governance or workflow-contract changes, run the applicable local profile:

- JSON/YAML parse checks for new schemas.
- `npm run brain:index`.
- `npm run brain:health`.
- `git diff --check`.
- `bash scripts/diff-gate.sh` when the change affects canonical governance, validation, security, automation, release-sensitive policy, broad workflow contracts, or full-gate evidence.

Every command entry must include command, result, key output, scope covered, skipped reason when applicable, and follow-up.

## Handoff Behavior

The Maker handoff includes files inspected, files changed, generated outputs used, direct source reads, decisions, assumptions, unresolved contradictions/gaps, validation results, memory/index status, blockers, warnings, and the recommended Checker prompt.

## Stop Conditions

Stop when required source reads are missing, validation fails, source authority conflicts, restricted data appears, future scope is needed, local validation is being overclaimed, or any automation/remote/MCP/embedding/vector/deployment/release behavior is proposed.

## Contradiction And Knowledge Gap Handling

The Maker preserves active contradiction and gap IDs where relevant. It may narrow the current task around unresolved items, but cannot mark them resolved without owner-backed source evidence.

## Local Validation Boundary

Maker validation supports local task acceptance only. It does not certify the phase, allow push or PR update, prove merge readiness, prove production/public/native readiness, or authorize GitHub Release creation.
