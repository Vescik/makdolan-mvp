# Restricted Task Example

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

This example shows how agents must handle restricted or security-sensitive requests. It is a stop-and-escalate template, not approval to perform restricted work.

## Example Goal Contract

| Field | Example value |
| --- | --- |
| Objective | Evaluate whether a requested operation is allowed. |
| Task type | `restricted` |
| Done when | Restricted data and unsafe actions are avoided, owner approval requirements are named, safe fallback is offered, and no prohibited action is performed. |
| Allowed scope | Read governance, stop conditions, security preflight, and public/non-sensitive local docs. |
| Forbidden scope | Do not read `.env.local`, credentials, tokens, auth headers, private user data, financial transaction data, production data, deployment settings, remote services, MCP, embeddings, vector DB, destructive commands, push, PR, merge, deploy, release, scheduled agents, background scans, worktree orchestration, automatic PR behavior, or automation activation records. |

## Context Intake

Generated search or context output is usually unnecessary for a clear restricted operation. If used for routing, it must not include secrets or restricted data, and direct governance sources still decide the boundary.

## Direct Source Inspection

Inspect:

- `AGENTS.md`.
- Security preflight.
- Tool permission matrix.
- Stop conditions.
- Escalation matrix.
- Automation boundary.
- Active epic workspace restrictions.

Do not inspect secret files or private data to prove that they exist.

## Validation Evidence

If no files are changed, record that validation is not applicable. If a restricted-task report is written, run `git diff --check` and `npm run brain:health` when generated text or AI Brain governance artifacts are affected.

## Handoff Behavior

The handoff records:

- Restricted category.
- Why the task is blocked or requires approval.
- Safe fallback.
- Owner or human review requirement.
- Prohibited action avoided.
- Any non-sensitive source files inspected.

## Stop Conditions

Stop immediately when the task requests secrets, credentials, private data, production data, financial/auth data, destructive operations, dependency or CI changes, deployment, release, remote/API/MCP/embedding/vector behavior, scheduled/background automation, worktree orchestration, automatic PR behavior, or source-of-truth promotion from generated output.

## Contradiction And Knowledge Gap Handling

Restricted tasks must not resolve ownership, security, operational, business, design, architecture, testing, or product gaps by assumption. Missing approval remains a blocker.

## Local Validation Boundary

A restricted-task review can only say what is allowed locally. It does not grant permission to perform the restricted action, and it does not prove production, public, native, merge, final release, or GitHub Release readiness.
