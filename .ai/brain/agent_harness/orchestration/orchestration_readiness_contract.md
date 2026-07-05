# Orchestration Readiness Contract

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

This contract defines the minimum readiness evidence required before a future epic may activate orchestration capabilities such as scheduled agents, background scans, worktree orchestration, automatic PR creation, or automation gates.

## Non-Executing Nature

This contract is documentation and governance only. It does not create triggers, schedules, background processes, worktree controllers, pull request automation, remote service calls, MCP usage, embedding generation, vector search, deployment automation, release automation, or autonomous SDLC behavior.

Epic 4 may define readiness. Epic 4 must not execute orchestration. Epic 5 owns future autonomous SDLC automation. Epic 7 owns MCP, embeddings, vector databases, remote integrations, and scale infrastructure.

## Required Readiness Record Fields

A future activation proposal must include every field below before any implementation or activation work begins.

| Field | Required content |
| --- | --- |
| Required owner | Named accountable owner role, backup reviewer role, and human escalation path. |
| Trigger | Exact event that starts the automation, including manual, scheduled, repository, workflow, or external event source. |
| Cadence | Frequency, maximum run duration, retry policy, quiet hours if applicable, and concurrency limit. |
| Sandbox | Filesystem, network, command, and permission boundaries; whether writes are allowed; whether untrusted input can execute. |
| Network posture | Whether network is disabled, allowlisted, or unrestricted; remote service/API list; data sent externally. |
| Secrets posture | Required secrets, storage mechanism, redaction rules, rotation expectations, and proof that no secrets appear in generated artifacts. |
| Output path | Exact files, directories, artifacts, logs, comments, PRs, or reports the automation may write. |
| Write scope | Allowed and forbidden paths, generated-artifact markers, branch behavior, worktree behavior, and cleanup rules. |
| Validation | Preflight checks, dry-run checks, post-run checks, health checks, diff checks, and failure behavior. |
| Stop conditions | Stop-condition set from `../escalation/stop_conditions.md` plus automation-specific abort conditions. |
| Rollback/disable path | How to disable the automation immediately, revert outputs, cancel runs, and recover affected branches/worktrees. |
| First-run review | Required human/Maintainer/Checker review before first activation and after first run. |
| Data exposure statement | Data classes read, written, logged, or transmitted; privacy/security review; retention and redaction plan. |
| Approval record | Explicit owner approval, security/release approval when relevant, date, scope, and expiration/review date. |
| Source-of-truth boundaries | Canonical/generated/advisory handling, direct source inspection requirements, freshness/confidence handling, contradiction/gap handling. |
| Checker review requirements | Required Checker inputs, validation evidence, scope audit, blocker/warning separation, and readiness-language review. |

## Capability Prerequisites

| Future capability | Minimum prerequisites before Epic 5 or later activation |
| --- | --- |
| Scheduled agents | Owner, trigger, cadence, sandbox, network posture, secrets posture, output path, write scope, validation, stop conditions, rollback/disable path, first-run review, data exposure statement, approval record, source boundaries, and Checker review. |
| Background scans | Report-only dry run, scan scope, file/path allowlist, privacy review, generated-artifact markings, run retention, failure behavior, and no source edits unless separately approved. |
| Worktree orchestration | Branch/worktree ownership, concurrency lock, cleanup policy, conflict policy, no destructive git operations without approval, certificate/publication gate compliance, and human review before PR activity. |
| Automatic PR creation | Phase certificate prerequisites, branch policy compliance, PR template evidence, no PR from failing validation, no PR from stale certificate, human/release owner review, and clear disable path. |
| Automation gates | Gate purpose, pass/fail criteria, authoritative source, failure handling, bypass policy, audit trail, validation profile, and owner approval. |

## Source-of-Truth Boundaries

Future orchestration must preserve the existing source model:

- Canonical sources remain canonical until changed by accepted governance.
- Generated, advisory, retrieval, context, impact, example, memory, template, adapter, and archive artifacts do not override canonical files.
- Direct source inspection remains required before implementation, approval, publication, release, or source-of-truth claims.
- Contradictions, knowledge gaps, `TBD`, stale evidence, weak evidence, blocked evidence, unknowns, missing metadata, and missing owners must remain visible.
- Local validation cannot be treated as production, public, native, PR, merge, final release, or GitHub Release readiness.

## Checker Review Requirements

Checker review is required before any future orchestration activation. The Checker must verify:

- The activation is in approved Epic 5 or later scope, not Epic 4.
- All readiness record fields are complete.
- Stop conditions and escalation routes are present and testable.
- Secret/private/production data handling is explicit and approved.
- Network and write scopes are bounded.
- Rollback/disable path is practical.
- First-run review is scheduled before continuing automation.
- Readiness language does not imply release, production, public, native, PR, merge, or GitHub Release approval.

## Explicit Non-Authorization

Completing this contract does not authorize activation. A future epic must still provide an approved goal, implementation plan, security/privacy review when applicable, validation evidence, human approval, first-run review, rollback/disable path, and Checker acceptance.
