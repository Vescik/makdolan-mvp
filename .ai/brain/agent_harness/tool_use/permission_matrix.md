# Tool Permission Matrix

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-tool-permission-matrix` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines conservative local-first tool-use permission categories for Makdolan Agent Harness roles. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This matrix defines which operation categories are allowed, caution, restricted, or forbidden for Agent Harness roles. It is a local SDLC permission contract only. It does not grant runtime permissions, automate actions, bypass user approval, or replace repository policy.

## Permission Levels

| Level | Meaning |
| --- | --- |
| `allowed` | May be used within the approved goal, source boundaries, and local sandbox. |
| `caution` | May be used when relevant, but must be recorded with source evidence, scope, and validation. |
| `restricted` | Requires explicit user/owner approval and applicable repository gates before action. |
| `forbidden` | Not allowed in the current approved Epic 4 phase. Must be deferred or rejected. |

## Operation Categories

| Operation category | Permission | Required approval | Required validation | Applicable roles |
| --- | --- | --- | --- | --- |
| Read local source files | `allowed` | None when inside approved scope and excluding secrets/restricted data. | Record files inspected for non-trivial work. | Maker, Checker, Maintainer, Planner, Reviewer |
| Search/index/context/impact commands | `allowed` | None for local documented commands. | Preserve generated/advisory status; inspect direct sources after output. | Maker, Checker, Maintainer, Planner, Reviewer |
| Write documentation/contracts | `allowed` | Goal or phase approval. | `npm run brain:index`; `npm run brain:health`; `git diff --check`; escalate when broad/canonical. | Maker, Maintainer |
| Write source code | `caution` | Approved implementation goal that names affected code. | Typecheck, lint, tests, affected smoke/build checks. | Maker only |
| Modify tests | `caution` | Approved implementation or validation goal. | Relevant test command plus lint/typecheck when applicable. | Maker only |
| Modify scripts/tooling | `restricted` | Explicit approval and impact review. | `node --check` where applicable; affected script tests; `bash scripts/diff-gate.sh`. | Maker, Maintainer when approved |
| Modify governance | `restricted` | Explicit governance scope approval. | `npm run brain:index`; `npm run brain:health`; `git diff --check`; `bash scripts/diff-gate.sh` for meaningful policy changes. | Maker, Maintainer when approved |
| Modify dependencies | `restricted` | Explicit approval with justification. | Package manager validation, lockfile review, typecheck, lint, tests, build, security notes. | Maker when approved |
| Git operations: inspect status/diff/log | `allowed` | None. | Report relevant status and avoid reverting unrelated work. | Maker, Checker, Maintainer, Planner, Reviewer |
| Git operations: stage/commit local work | `restricted` | Explicit user request or approved publication/certification workflow. | Clean diff review and applicable validation. | Maker, Maintainer when approved |
| Git operations: push, PR, merge, rebase shared history | `restricted` | Explicit user approval plus phase certificate and publication gates. | `check-phase-certificate`, preflight, GitHub checks, remote review as applicable. | None by default in Epic 4 local phases |
| Subagent usage | `caution` | Allowed in phase-autonomous/full-gate mode within current phase scope and Phase 05.5 delegation contracts. | Delegation packet when material; report purpose, category, capability level, inputs, findings, blockers/warnings, review level, and integration. | Maker, Checker, Maintainer, Planner, Reviewer |
| Network or remote calls | `restricted` | Explicit approval and security/release review. | Command/result record; data exposure review. | None by default in Epic 4 local phases |
| Secrets, credentials, private data | `forbidden` | Not allowed in Epic 4 local phases. | Stop and use security preflight if exposure occurs. | None |
| Deployment or release | `restricted` | Explicit release-owner/user approval and release gates. | Release certification, remote checks, branch protection, human review. | None by default in Epic 4 local phases |
| Destructive operations | `restricted` | Explicit approval and rollback plan. | Pre/post status, affected paths, recovery validation. | None by default in Epic 4 local phases |
| Automation, scheduling, worktrees, automatic PRs | `forbidden` | Deferred to Epic 5; not allowed in Epic 4 local phases. | Not applicable. | None |
| MCP, embeddings, vector DB, remote retrieval | `forbidden` | Deferred to Epic 7 or later explicit approval. | Not applicable. | None |

## Role-Specific Notes

| Role | Tool-use notes |
| --- | --- |
| Maker | May edit approved files and run validation. Must stop for restricted operations unless explicitly approved. |
| Checker | Read-only by default. May not fix implementation unless checker-report documentation fixes are explicitly authorized. |
| Maintainer | May update memory, indexes, lifecycle metadata, and workspace docs when approved by the goal. Must not expand product/runtime scope. |
| Planner | Read-only and advisory by default. Produces plans, not implementation. |
| Reviewer | Read-only and advisory by default. Produces findings, not approval gates. |
| Orchestrator placeholder | No tool-use authority in Epic 4. |

Subagent capability levels and review levels are defined under `.ai/brain/agent_harness/subagents/`. Those contracts expand local delegation mechanics but do not expand runtime, publication, release, automation, remote, MCP, embedding, vector DB, or secret-access authority.

## Source-Of-Truth Protections

All tool use must preserve canonical authority, generated/advisory boundaries, direct source inspection, contradictions, gaps, `TBD`, stale, weak, blocked, unknown, missing metadata, `safe_to_proceed`, and `human_review_required`.

## Local Validation Boundary

Local checks can support local completion only. They do not prove PR, merge, native, production, public, final release, or GitHub Release readiness.
