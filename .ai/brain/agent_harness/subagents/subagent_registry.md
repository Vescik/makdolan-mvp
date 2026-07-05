# Subagent Registry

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

This registry defines local subagent categories and default responsibilities. It does not create persistent agents, schedules, background workers, orchestration, automatic PR behavior, remote calls, MCP, embeddings, vector search, deployment, release, or autonomous SDLC behavior.

## Categories

| Category | Default capability level | Primary purpose | Typical inputs | Typical output | Default review level |
| --- | --- | --- | --- | --- | --- |
| `discovery` | `L1-read-only-advisory` | Map sources, requirements, affected paths, contradictions, gaps, and risks. | Goal, allowed scope, source roots, forbidden scope. | Source map, risks, required reads, unknowns. | `R1-main-agent-review` |
| `planner` | `L1-read-only-advisory` | Propose implementation steps, validation matrix, rollback notes, and assumptions. | Goal, discovery notes, source evidence. | Plan, affected files, tests, risks, rollback. | `R1-main-agent-review` |
| `executor` | `L3-bounded-write` only when explicitly assigned | Implement a disjoint, bounded file slice after plan acceptance. | Delegation packet, owned files, forbidden files, source requirements. | Changed files, summary, validation notes, blockers. | `R2-checker-review` |
| `verifier` | `L2-validation-evidence` | Run or inspect safe local validation and scope audits. | Commands allowed, expected outputs, scope. | Command results, failures, skipped checks, risk notes. | `R1-main-agent-review` or `R2-checker-review` |
| `checker` | `L4-advisory-review` | Review evidence against acceptance criteria and separate blockers from warnings. | Goal, diff, validation evidence, source files. | Advisory PASS/FAIL findings, blockers, warnings. | `R2-checker-review` |
| `maintainer` | `L5-maintainer-hygiene` when explicitly assigned | Review or update memory, index, source class, lifecycle, and epic workspace consistency. | Source evidence, memory/index/workspace scope. | Memory/index/workspace findings or bounded updates. | `R3-maintainer-review` |
| `release-readiness` | `L4-advisory-review` | Review release/publication/readiness language and gate evidence without publishing. | Epic policy, release notes, certificates, validation evidence. | Readiness warnings, missing gates, overclaim findings. | `R4-human-or-release-review` when publication is claimed |
| `security-safety` | `L4-advisory-review` | Review secrets, private data, destructive, dependency, remote, automation, and privacy risks. | Diff, scope, security preflight, stop conditions. | Security blockers, redaction needs, escalation notes. | `R4-human-or-security-review` for real sensitive risk |
| `governance` | `L4-advisory-review` | Review source authority, canonical/generated/advisory status, and policy consistency. | Governance docs, diff, source evidence. | Source-of-truth findings, policy blockers, warnings. | `R3-maintainer-review` |

## Category Rules

- A category is a role description, not persistent execution authority.
- Every delegated task must name one category and one capability level.
- Capability level may be narrower than the default.
- Capability level may be broader than the default only when explicitly allowed by the current phase, goal, and delegation packet.
- Any recommendation to exceed the current phase scope is a hard stop.

## Dynamic Profile Relationship

Phase 05.6 dynamic subagent profiles are temporary profiles, not registered categories. They may be proposed only through `dynamic_subagent_policy.md` and `dynamic_subagent_proposal.schema.json` when discovery identifies a real current-phase capability gap.

When a concrete tool role or existing delegation packet requires a registered category, the main agent must choose the closest safe registered carrier category and keep the dynamic profile ID, scope, expiry, hard limits, and Checker review requirement in the dynamic proposal and final report. The carrier category does not make the dynamic profile permanent.

Permanent promotion into this registry requires Checker review and Maintainer/Governance acceptance. Promotion must update this file and any affected schema or contract in the same reviewed governance change.

## Forbidden Category Behavior

No category may:

- Activate automation.
- Schedule work.
- Monitor in the background.
- Orchestrate worktrees.
- Create or update pull requests.
- Push, merge, deploy, or release.
- Access secrets, `.env.local`, credentials, private data, payment data, or production data.
- Call remote services, external APIs, MCP, embedding services, or vector databases.
- Override canonical source-of-truth files with generated, advisory, memory, or subagent output.
