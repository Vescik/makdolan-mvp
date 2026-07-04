# Subagent Usage Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-subagent-usage-rules` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local subagent usage rules for Agent Harness roles, aligned with Makdolan build-loop subagent policy and Phase 05.5 delegation contracts. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This contract defines when local subagents may be used by Makdolan Agent Harness roles. It adapts `.ai/brain/governance/build-loop-subagent-policy.md` and delegates detailed Phase 05.5 category, capability, packet, output, review, chain, and escalation rules to `.ai/brain/agent_harness/subagents/`.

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
- Bounded implementation slices when the current goal permits implementation and owned files are disjoint.
- Maintainer hygiene for memory, index, lifecycle metadata, source classification, and epic workspace consistency when explicitly assigned.

Subagents must not implement future phases or change files outside their assigned scope.

## Full-Gate Behavior

In `full-gate` mode, local verifier, checker, and release-readiness subagents may gather evidence and review risks. Full-gate subagents still cannot publish, release, deploy, change credentials, push branches, open PRs, merge, bypass certificates, or treat local validation as release readiness.

## Phase 05.5 Delegation Contracts

Phase 05.5 expands subagent usage through these contracts:

| Contract | Purpose |
| --- | --- |
| `.ai/brain/agent_harness/subagents/subagent_registry.md` | Defines local subagent categories. |
| `.ai/brain/agent_harness/subagents/subagent_capability_matrix.md` | Defines capability levels `L0` through `L6`. |
| `.ai/brain/agent_harness/subagents/delegation_contract.md` | Defines required delegation packet and lifecycle. |
| `.ai/brain/agent_harness/subagents/delegation_packet.schema.json` | Provides machine-readable delegation packet validation. |
| `.ai/brain/agent_harness/subagents/subagent_output_contract.md` | Defines required subagent output sections. |
| `.ai/brain/agent_harness/subagents/subagent_review_levels.md` | Defines review levels `R0` through `R5`. |
| `.ai/brain/agent_harness/subagents/subagent_chain_policy.md` | Prohibits autonomous subagent chaining. |
| `.ai/brain/agent_harness/subagents/subagent_escalation_rules.md` | Maps subagent findings to stop conditions. |

If this file conflicts with Phase 05.5 contracts, apply the stricter rule.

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

## Phase Scope Limits

Subagents may work only inside the current approved phase, goal, and gate. Phase-specific prompts decide the allowed file set. A prior phase's permission does not authorize later-phase work, and a later phase's permission does not retroactively certify earlier work.

Phase 05.5 allows subagent contract and delegation-policy artifacts only. It does not authorize Phase 06 final validation, final certification, final handoff packets, Epic 5 automation behavior, scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, MCP, embeddings, vector DB, deployment, release, or autonomous SDLC behavior.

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
