# Subagent Capability Matrix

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

This matrix defines what local subagents may do inside approved Makdolan phase work. It expands capability descriptions while preserving hard limits from Agent Harness roles, tool-use permissions, escalation rules, and automation boundaries.

## Capability Levels

| Level | Name | Allowed actions | Required controls | Prohibited actions |
| --- | --- | --- | --- | --- |
| `L0` | `none` | No delegation. | Use when task is restricted, unclear, or user forbids delegation. | All subagent work. |
| `L1` | `read-only-advisory` | Read allowed local files, inspect diffs, map sources, report findings. | Delegation packet; no writes; no restricted data. | File edits, commands that write output, approval claims. |
| `L2` | `validation-evidence` | Run safe local validation or inspect command outputs when commands are allowed by the goal. | Command allowlist; report command/result/key output; stop on failures. | Fixes unless separately delegated; destructive or network commands. |
| `L3` | `bounded-write` | Edit explicitly assigned files in a disjoint write set. | Approved implementation goal; owned files; forbidden files; validation plan; main-agent integration review. | Cross-scope edits, future phase files, generated source-of-truth promotion. |
| `L4` | `advisory-review` | Review source, diff, validation, release language, security, governance, and acceptance criteria. | Blocker/warning split; source references; advisory status. | Final certification, publication approval, release approval. |
| `L5` | `maintainer-hygiene` | Review or update memory, generated index, lifecycle metadata, source classification, and epic workspace state when explicitly assigned. | Source evidence; memory rules; index/health validation; Maintainer review. | Product/runtime changes, release/deploy changes, source-of-truth overrides. |
| `L6` | `restricted-or-forbidden` | None by default in Epic 4. | Explicit user/owner approval plus applicable future policy if ever allowed. | Secrets, production data, destructive operations, remote services, MCP, embeddings, vector DB, deployment, release, autonomous SDLC, scheduled/background/worktree/auto-PR behavior. |

## Capability Escalation Rules

- Start at the lowest capability level that can answer the delegated question.
- Escalating from `L1` or `L2` to `L3` requires an explicit bounded write delegation.
- Escalating to `L4` or `L5` requires review or maintainer purpose, not implementation authority.
- `L6` is a stop category in Epic 4.
- If a subagent identifies a need for `L6`, the main agent must stop, record the issue, and request explicit approval or defer to a later epic.

## Dynamic Profile Capability Rules

Dynamic subagent profiles use the same capability levels as registered categories:

- Default to `L1-read-only-advisory`.
- Use `L2-validation-evidence` only when the proposal lists allowed local commands and evidence requirements.
- Use `L3-bounded-write` only when the current goal permits implementation, owned files are explicit and disjoint, and Checker review is required before acceptance.
- Use `L4-advisory-review` only for review, safety, release-language, source-conflict, schema, or governance analysis.
- Use `L5-maintainer-hygiene` only for explicitly assigned memory/index/workspace hygiene and Maintainer review.
- Treat any need for `L6-restricted-or-forbidden` as profile rejection and a hard stop.

Dynamic profiles must not claim broader authority than their proposed capability level, registered carrier category, current phase, or current goal allows.

## Role Fit

| Agent Harness role | Typical maximum level in Epic 4 | Notes |
| --- | --- | --- |
| Maker | `L3-bounded-write` | Only inside approved phase and assigned files. |
| Checker | `L4-advisory-review` | Read-only by default; final Checker decision belongs to the main checker. |
| Maintainer | `L5-maintainer-hygiene` | May update memory/index/workspace only when explicitly delegated. |
| Planner | `L1-read-only-advisory` | Plans only; no edits. |
| Reviewer | `L4-advisory-review` | Advisory findings only. |
| Orchestrator placeholder | `L0-none` | No execution authority in Epic 4. |
| Dynamic profile | Proposal-defined; never `L6` | Temporary and phase-local; must expire unless promoted through Checker and Maintainer/Governance acceptance. |

## Readiness Boundary

Higher capability does not imply broader readiness. Local subagent work can support local task or phase evidence only. It does not prove PR, merge, production, public, native, final release, or GitHub Release readiness.
