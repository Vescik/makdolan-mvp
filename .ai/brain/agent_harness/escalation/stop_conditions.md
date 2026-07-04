# Agent Harness Stop Conditions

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

This contract defines when a local Agent Harness workflow must stop, escalate, request human review, or defer work. It applies to local SDLC work only and does not activate automation, scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, vector databases, deployment, release, or autonomous SDLC behavior.

Epic 4 may define stop and readiness rules. Epic 4 must not execute orchestration. Epic 5 owns future autonomous SDLC automation. Epic 7 owns scale infrastructure such as MCP, embeddings, vector databases, remote integrations, and enterprise orchestration.

## Stop Severity

| Severity | Meaning | Required behavior |
| --- | --- | --- |
| Hard stop | Continuing could corrupt source authority, hide risk, expose sensitive data, change protected systems, overclaim readiness, or enter future-phase scope. | Stop the task, record the blocker, request the required owner/reviewer, and do not proceed until unblock evidence exists. |
| Soft stop | Continuing is possible only with narrowed scope and explicit notation because evidence is incomplete, stale, weak, or needs follow-up. | Pause the affected decision, mark the uncertainty, perform only reversible local inspection or documentation, and escalate before acceptance. |
| Human review trigger | The task may continue locally only after a human owner, Maintainer, Checker, or release/security owner accepts the risk or provides direction. | Record the review need in the handoff, memory when durable, and active epic workspace when relevant. |

## Hard Stop Conditions

| Stop condition | Trigger | Required response | Unblock evidence |
| --- | --- | --- | --- |
| Source-of-truth conflict stop | Two canonical sources disagree, or a generated/advisory output conflicts with a canonical source. | Stop any implementation, approval, publication, or readiness claim that depends on the disputed fact. Escalate to Maintainer or source owner. | Canonical source update, accepted decision record, or documented owner resolution. |
| Generated/advisory override stop | A generated, advisory, memory, context-pack, impact, retrieval, or example artifact is used as authority over canonical docs or source code. | Stop and inspect the canonical source directly. | Direct source evidence and corrected source classification in the handoff. |
| Contradiction stop | A contradiction report, source record, or inspection identifies unresolved incompatible facts. | Keep both facts visible and stop dependent work. | Accepted resolution or explicit deferral with owner and follow-up. |
| Knowledge gap stop | Required source, owner, validation evidence, or product/architecture fact is missing. | Stop dependent implementation or readiness claims. | Required source inspection, owner answer, or accepted `TBD` with scope limitation. |
| Stale evidence stop | Evidence is past review date, generated from old source, or mismatched to current `HEAD`/scope. | Refresh evidence or mark it stale; do not rely on it for acceptance. | Current evidence with date, command, source path, or reviewer approval. |
| Weak or low-confidence evidence stop | Evidence has low confidence, missing provenance, blocked retrieval, unknown status, or weak source support. | Treat as advisory only and stop dependent decisions. | Stronger evidence from canonical source or explicit owner acceptance. |
| Missing owner stop | Required owner role or reviewer role is missing for a source, decision, approval, or future automation capability. | Stop approval, activation, or acceptance that needs ownership. | Named owner role, reviewer role, or escalation path. |
| Security/privacy stop | Work may expose secrets, credentials, private user data, payment data, auth data, production data, or sensitive operational details. | Stop immediately, avoid copying data, and request security/privacy review. | Redacted evidence and security/privacy owner approval. |
| Secrets/credentials/private data stop | A token, password, credential, authorization header, private user data, or raw private transcript appears in input, diff, logs, examples, memory, or handoff. | Stop, remove from artifacts, rotate/report if needed, and do not publish. | Clean diff, redaction evidence, and owner/security review when required. |
| Production data stop | The task requires reading, modifying, exporting, or summarizing production/private data. | Stop unless explicit approval and data-handling rules exist. | Approved data exposure statement, minimal-access plan, and security/privacy review. |
| Payment/auth stop | The task changes or depends on payment, authentication, authorization, identity, or sensitive account behavior. | Stop unless an approved security/release plan exists. | Accepted impact analysis, security review, validation plan, and rollback plan. |
| Destructive operation stop | The task would delete data, rewrite history, reset worktrees, drop files, migrate databases, or run irreversible commands. | Stop and request explicit approval. | Approval record, rollback plan, and verification plan. |
| Dependency change stop | The task would add, remove, or upgrade runtime/build dependencies or toolchain versions. | Stop unless explicitly approved and validated. | Dependency rationale, lockfile review, security review where applicable, and validation evidence. |
| CI/release/deployment stop | The task changes CI, release workflows, deployment settings, branch protection, certificates, publication rules, or release readiness language. | Stop for release-sensitive review unless already in approved scope. | Checker/release-owner review and full local gate evidence. |
| Remote/MCP/embedding/vector stop | The task would call remote services, external APIs, MCP tools, embedding generation, vector search, or vector databases. | Stop and defer to Epic 7 or later explicit approval. | Approved future epic scope and security/data exposure review. |
| Automation/scheduling/worktree/PR stop | The task would schedule agents, run background scans, orchestrate worktrees, create/update PRs automatically, or create automation activation records. | Stop and defer activation to Epic 5. | Epic 5 approval, readiness contract, first-run review plan, rollback/disable path, and activation record governed by future policy. |
| Future phase/epic scope stop | The task would implement Phase 06, Epic 5 automation, Epic 7 scale infrastructure, or another unapproved phase/epic. | Stop and request explicit approval or defer. | Approved goal contract for the future phase/epic. |
| Failed validation stop | Required validation fails, is incomplete, or cannot run for a reason that affects the done criteria. | Stop acceptance and fix/rerun when feasible. | Passing validation or documented blocker with owner-approved follow-up. |
| Stale certificate stop | A local phase certificate is missing, not `PASS`, mismatched to `HEAD`, mixed with source changes, or fails `scripts/check-phase-certificate.sh`. | Stop publication or PR update. | Fresh matching certificate and passing certificate check. |
| Local-readiness overclaim stop | Local validation, Checker acceptance, or phase docs are used to claim PR, merge, production, public, native, final release, or GitHub Release readiness. | Stop and correct the readiness language. | Updated wording that separates local evidence from remote/release gates. |

## Soft Stop Conditions

| Soft stop | Trigger | Allowed temporary action | Required notation |
| --- | --- | --- | --- |
| Advisory-only source | Source can guide search but not prove the claim. | Use it to locate canonical files only. | Mark `advisory_only=true` or equivalent in handoff. |
| Partial validation evidence | A check is unavailable or not relevant to the local scope. | Continue only if the skipped check is outside the done criteria. | Record command, skipped reason, impact, and follow-up. |
| Unresolved non-blocking gap | Gap does not affect current acceptance but matters later. | Continue with narrowed scope. | Record owner, status, review date, and future trigger. |
| Weak confidence but reversible docs-only change | Evidence is weak but change only records a known limitation. | Add conservative language without making readiness claims. | Record weak evidence and source path. |

## Human Review Triggers

Human, Maintainer, Checker, security, privacy, release, or source-owner review is required when:

- Source authority, canonical status, generated/advisory boundaries, or source classification changes.
- A contradiction, knowledge gap, stale evidence, low-confidence evidence, missing metadata, missing owner, or blocked source affects acceptance.
- Secrets, credentials, private data, production data, payment, auth, or identity behavior appears.
- Destructive operations, dependency/runtime changes, CI, deployment, release, publication, certificate, branch protection, or GitHub workflow changes are proposed.
- Remote services, external APIs, MCP, embeddings, vector databases, scheduled agents, background scans, worktree orchestration, automatic PR creation, or automation gates are proposed.
- Local validation is being used as production, public, native, PR, merge, final release, or GitHub Release readiness.

## Required Handoff Notation

Every stop or review trigger must be recorded with:

- Stop category and severity.
- Source path, command, or evidence that triggered the stop.
- Affected scope and blocked decision.
- Owner or reviewer role required.
- Allowed temporary action, if any.
- Prohibited action.
- Evidence required to unblock.
- Memory or epic workspace update requirement when the issue is durable.

## Readiness Boundary

A stop-condition pass means only that local Phase 05 stop/escalation rules were documented. It does not certify Epic 4, approve publication, open or update a PR, merge, deploy, release, activate Epic 5 automation, approve Epic 7 infrastructure, or authorize GitHub Release creation.
