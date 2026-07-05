# Subagent Output Contract

| Field | Value |
| --- | --- |
| artifact_class | canonical |
| lifecycle_status | draft |
| owner_role | AI Brain maintainers |
| domain | AI Brain agent harness |
| phase | Epic 4 Phase 05.5 |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | MIP-E4-PHASE-05-5 |

## Purpose

This contract defines what a local subagent must return so the main agent can integrate findings safely.

## Required Output Sections

| Section | Required content |
| --- | --- |
| Delegation reference | Delegation ID, category, capability level, current epic, current phase, and assigned objective. |
| Scope reviewed | Allowed scope used, files inspected, files changed if any, and forbidden scope avoided. |
| Commands run | Exact commands, result, key output, whether command writes files, and skipped command reasons. |
| Findings | Blockers and warnings separated by severity, with direct source references where possible. |
| Source evidence | Direct files, schemas, docs, command output, or diffs inspected. Generated/advisory routing must be labeled. |
| Source-of-truth handling | Confirmation that generated/advisory/subagent output was not promoted to canonical source. |
| Contradictions and gaps | Preserved contradictions, knowledge gaps, stale evidence, weak evidence, blocked evidence, missing owners, and `TBD` items. |
| Stop conditions | Stop conditions encountered, escalation category, and whether work stopped. |
| Validation coverage | What the evidence proves and what it does not prove. |
| Security/privacy statement | Confirmation that secrets, private data, payment data, production data, and `.env.local` were not accessed or persisted. |
| Readiness boundary | Confirmation that local output does not certify, publish, merge, deploy, release, or activate automation. |
| Follow-up | Recommended next action, owner, and whether main-agent, Checker, Maintainer, human, security, or release review is required. |

## Blocker Format

Blockers must include:

- Severity.
- Affected file or source.
- Requirement violated.
- Evidence.
- Required fix or unblock evidence.
- Whether main agent must stop.

## Warning Format

Warnings must include:

- Residual risk.
- Why it does not block current local scope.
- Follow-up owner or phase.
- Readiness language limitation if applicable.

## Prohibited Output

Subagent output must not include:

- Secret values, credentials, tokens, authorization headers, `.env.local` contents, private user data, payment data, or production data.
- Raw private chat transcripts.
- Full source dumps unrelated to the finding.
- Claims that local validation proves production, public, native, PR, merge, final release, or GitHub Release readiness.
- Claims that the subagent alone approved certification, publication, merge, deployment, release, or source-of-truth promotion.

## Main Agent Acceptance

The main agent may use a subagent output only after:

- Checking the output against the delegation packet.
- Inspecting direct source evidence for material claims.
- Reviewing blockers and warnings.
- Verifying no hard limits were exceeded.
- Recording material subagent usage in the final report or handoff.
