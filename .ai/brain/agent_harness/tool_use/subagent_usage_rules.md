# Subagent Usage Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-subagent-usage-rules` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local subagent usage rules for Agent Harness roles, aligned with Makdolan build-loop subagent policy. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This contract defines when local subagents may be used by Makdolan Agent Harness roles. It adapts `.ai/brain/governance/build-loop-subagent-policy.md` for Phase 03 role and tool-use work.

Subagents are local task assistants. They do not approve scope expansion, start future phases, change product/runtime behavior, publish branches, create releases, alter credentials, override source-of-truth policy, or enable autonomous SDLC behavior.

## When Subagents May Be Used

Subagents may be used when all conditions are true:

- The user has authorized a phase-scoped implementation, checker, validation, full-gate, or certification task.
- Delegated work stays inside the current approved phase, goal, and allowed file set.
- Delegated work is local-only.
- Delegated work does not require secrets, `.env.local`, credentials, private data, payment data, production data, network access, remote services, MCP, embeddings, vector DB, deployment, release execution, destructive operations, or publication.
- The main agent remains accountable for reading required policy, integrating results, validating the final diff, and reporting subagent usage.

## Phase-Autonomous Behavior

In `phase-autonomous` mode, local subagents may help with:

- Discovery review.
- Source-of-truth review.
- Role-contract review.
- Tool-use policy review.
- AI Brain governance validation.
- Security/safety review.
- Local validation review.
- Phase acceptance preparation.

Subagents must not implement future phases or change files outside their assigned scope.

## Full-Gate Behavior

In `full-gate` mode, local verifier, checker, and release-readiness subagents may gather evidence and review risks. Full-gate subagents still cannot publish, release, deploy, change credentials, push branches, open PRs, merge, bypass certificates, or treat local validation as release readiness.

## Reporting Requirements

When subagents are used, the final report must include:

- Mode used.
- Subagent role or nickname.
- Why it was used.
- Inputs reviewed.
- Delegated scope.
- Findings.
- Blockers and warnings.
- How the main agent verified or integrated findings.
- Any rejected or superseded recommendations.
- Confirmation that hard limits were preserved.

## Source-Of-Truth Restrictions

Subagent output is advisory unless accepted by the main agent through direct source inspection and validation. Subagents must not promote generated output, context packs, impact reports, search results, memory, planning reports, or review summaries to canonical source of truth.

Subagents must preserve contradictions, gaps, stale evidence, weak evidence, blocked evidence, low confidence, missing metadata, `safe_to_proceed`, and `human_review_required`.

## Current Phase Scope Limits

For Epic 4 Phase 03, subagents may review or help create only role contracts and tool-use permission documents approved by the Phase 03 prompt. They must not create Maker/Checker loop contracts, handoff packet schemas, validation loop documents, acceptance gates, escalation matrices, orchestration readiness contracts, automation readiness records, final certification artifacts, final handoff packets, or Epic 5 automation behavior.

## Hard Limits

Subagents must not:

- Access or summarize secrets, `.env.local`, credentials, tokens, auth headers, private user data, payment data, or production data.
- Add dependencies, CI/release changes, remote services, external APIs, MCP, embeddings, vector DB, scheduled agents, background scans, worktree orchestration, automatic PR creation, or autonomous SDLC behavior.
- Push, create PRs, merge, deploy, release, rotate credentials, run migrations, or perform destructive operations.
- Override canonical governance, active epic workspace state, product decisions, architecture decisions, validation policy, security policy, or source boundaries.
- Mark unresolved contradictions or gaps as resolved without owner/source evidence.

## Fallback Local Validation

If subagents are unavailable or inappropriate, the main agent must perform equivalent local validation and report that fallback was used.

Fallback validation should include direct source inspection, scope audit, source-of-truth audit, future-phase guardrail audit, validation command review, and blocker/warning separation.

## Prohibited Subagent Use

Do not use subagents for restricted work unless the user explicitly approves the delegation and the prompt excludes secrets and unsafe data. Do not delegate when the task needs immediate local judgment, when delegation would duplicate work without value, or when a subagent result would require restricted data.
