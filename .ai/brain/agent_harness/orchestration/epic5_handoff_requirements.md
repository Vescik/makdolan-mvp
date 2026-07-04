# Epic 5 Handoff Requirements

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-IMPLEMENT |

## Purpose

This file defines what Epic 4 Phase 06 must include in the final Epic 5 handoff. It is not the final Epic 5 handoff packet and must not be treated as automation approval.

## Phase 06 Final Handoff Must Include

| Required section | Required content |
| --- | --- |
| Completed Agent Harness contracts | List of final Epic 4 harness contracts, lifecycle status, source class, owner role, review date, and unresolved limitations. |
| Validation evidence | Commands, results, key output, skipped checks with reasons, failed checks with follow-up, and distinction between local validation and release readiness. |
| Role contracts | Maker, Checker, Maintainer, Planner, Reviewer, Orchestrator placeholder, and their allowed/prohibited actions. |
| Permission matrix | Local source reads, search/index/context/impact, docs, code, tests, scripts, dependencies, git, subagents, network, secrets, deployment/release, destructive operations, automation, MCP, embeddings, and vector DB boundaries. |
| Goal model | Required goal fields, task classification, done criteria, scope boundaries, validation commands, stop conditions, review requirements, memory requirements, and handoff requirements. |
| Context intake model | Required use of Epic 3 retrieval/context/impact outputs, direct source inspection, generated/advisory boundaries, source metadata preservation, and contradiction/gap handling. |
| Handoff model | Handoff packet lifecycle, stale handling, required fields, forbidden content, validation evidence, assumptions, decisions, risks, and approval requirements. |
| Validation model | Validation profiles, result states, evidence format, skipped/expected failure behavior, app/governance/security/release/full-confidence rules. |
| Acceptance gate model | Local task, phase, checker, conditional pass, fail, publication, merge, release, and GitHub Release readiness separation. |
| Escalation and stop-condition matrix | Hard stops, soft stops, human review triggers, escalation categories, severity, owner/reviewer, unblock evidence, temporary action, prohibited action, handoff notation, and memory/update requirements. |
| Automation boundary | What Epic 4 may define, what Epic 4 must not execute, what Epic 5 owns, what Epic 7 owns, and activation stop requirements. |
| Orchestration readiness contract | Required owner, trigger, cadence, sandbox, network posture, secrets posture, output path, write scope, validation, stop conditions, rollback/disable path, first-run review, data exposure statement, approval record, source boundaries, and Checker requirements. |
| Deferred Epic 5 capabilities | Scheduled agents, background scans, autonomous SDLC loops, worktree orchestration, automatic PR creation, automation gates, and first-run automation review. |
| Deferred Epic 7 capabilities | MCP, embeddings, vector databases, remote integrations, remote retrieval, external APIs, enterprise workflow infrastructure, and scale infrastructure. |
| Active contradictions and gaps | Unresolved contradictions, gaps, stale/weak/blocked evidence, missing owners, missing metadata, `TBD` items, review dates, and owner/follow-up. |
| Human approval requirements | Required approval before any automation activation, network use, secret use, worktree orchestration, automatic PR behavior, deployment, release, or production/private data access. |
| First-run review requirements | Dry run, output audit, diff audit, secret scan, data exposure check, owner review, Checker review, rollback/disable test, and stop-condition rehearsal. |
| Rollback/disable expectations | Immediate disable path, run cancellation, output cleanup, branch/worktree recovery, artifact rollback, log retention, owner notification, and post-incident memory update. |

## Required Warnings

The Phase 06 final handoff must state:

- Epic 4 defines readiness only and does not execute orchestration.
- Epic 5 owns autonomous SDLC automation.
- Epic 7 owns scale infrastructure.
- Generated/advisory outputs remain non-canonical.
- Direct source inspection remains required.
- Contradictions and gaps must remain visible.
- Local validation does not prove production, public, native, PR, merge, final release, or GitHub Release readiness.

## Not Created In Phase 05

Phase 05 intentionally does not create `.ai/brain/agent_harness/handoff/epic5_handoff_packet.md`, final validation reports, final certification artifacts, activation records, scheduled jobs, background scans, worktree automation, automatic PR behavior, remote service calls, MCP integrations, embeddings, or vector database behavior.
