# Agent Harness Source Boundaries

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-source-boundaries` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines source-of-truth protections, Epic 3 intake boundaries, contradiction and gap handling, and future-epic deferrals for Agent Harness work. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This document defines what Agent Harness contracts may rely on, what they must preserve, and where they must stop. It applies to the Agent Harness foundation and to later Epic 4 contracts.

## Authority Order

When sources conflict, use this order:

1. Canonical AI Brain and repository governance for workflow, validation, security, source classification, and epic policy.
2. Active epic workspace files for that epic's local state.
3. Product, architecture, data, security, testing, and operations source documents for facts in their authority.
4. Source code, tests, executable scripts, package scripts, and CI workflow files for shipped behavior and executable validation.
5. Epic 2 domain files for routing, synthesis, source inventory, contradictions, gaps, owners, and dependency hints.
6. Epic 3 intelligence outputs for local source-aware retrieval, context packaging, ranking, impact analysis, and search-evolution signals.
7. Memory for durable history after checking status and source evidence.
8. Advisory reviews and planning artifacts only after checking accepted status and source evidence.
9. Generated indexes, context packs, search results, impact reports, metrics, logs, and summaries as navigation aids only.
10. Adapter files only for their named tool or runtime after checking the agent-neutral contract they adapt.
11. Templates and archives only when the task asks for scaffolds or history.

If two active canonical sources conflict and the correct answer is not obvious, stop and record the owner decision or source update required.

## Artifact Class Boundaries

Canonical artifacts may define current policy, source routing, validation requirements, product facts, architecture facts, or active epic state within their documented authority.

Generated artifacts may route agents to likely sources, package evidence, summarize local state, or identify missing metadata. They remain navigation aids until direct source inspection confirms the underlying claim.

Advisory artifacts may inform planning or review, but they do not become policy unless the appropriate registry, active epic workspace, or governance source accepts the finding or recommendation.

Memory artifacts may preserve durable history and decisions after checking lifecycle status, source evidence, and supersession fields. Memory does not replace active source documents, source code, tests, governance, or epic workspace files.

Template artifacts may scaffold new documents. Placeholder values are not active project state and must be replaced or explicitly marked not applicable before using the resulting document as evidence.

Adapter artifacts may define tool-specific behavior for Codex or another named agent/runtime. They must not override `AGENTS.md`, `.ai/brain/agent-start.md`, canonical governance, security policy, validation profiles, or active epic workspace state unless a canonical source explicitly delegates that authority.

Archive artifacts are historical reference. They must not drive current implementation, approval, publication, release, or source-of-truth claims unless the task is explicitly researching history.

## Epic 3 Intake Boundary

Epic 3 outputs may help future agents find and package evidence:

- `brain:search --json` may provide source-aware ranked retrieval.
- `brain:context --json --mode=maker|checker` may provide Maker or Checker task-start packets.
- `brain:impact --json` may provide advisory impact and dependency reports.
- Search-evolution artifacts may provide advisory improvement signals.

These outputs remain local SDLC support. They must not be treated as implementation approval, source-of-truth replacement, publication readiness, merge readiness, native readiness, production readiness, public readiness, or release readiness.

Any future harness contract that consumes Epic 3 output must preserve:

- Source path.
- Source ID.
- Source class.
- Authority.
- Confidence.
- Freshness.
- Domain.
- Owner role.
- Validation status.
- Contradictions.
- Gaps.
- Lifecycle status.
- Generation metadata.
- Warnings and stop conditions.

If an Epic 3 context packet or impact report sets `safe_to_proceed` to `false` or `human_review_required` to `true`, later Agent Harness contracts must honor that state. The agent must stop, request the required review, or gather direct source evidence and validation that explicitly resolves the concern before implementation, approval, publication, release, or source-of-truth claims.

## Generated And Advisory Boundaries

Generated artifacts:

- May route agents to likely sources.
- May summarize local evidence.
- May identify missing metadata, contradictions, gaps, and validation needs.
- Must be regenerated or rechecked when stale.
- Must not override canonical sources.
- Must not be edited manually when a generator owns the output.

Advisory artifacts:

- May inform planning and review.
- Must not become mandatory policy unless accepted through the appropriate registry, epic workspace, or governance decision.
- Must preserve supersession instead of rewriting history.

Planning artifacts, including `.ai/brain/planning/MIP_E4_PLANNING_AGENT_HARNESS.md`, remain advisory unless a later accepted Epic 4 phase promotes specific content into canonical harness contracts.

## Contradiction Handling

Agent Harness work must keep active contradictions visible. It must not resolve a contradiction by:

- Choosing the newest generated output.
- Choosing a source because it is convenient.
- Treating local validation as proof of product, public, native, production, merge, or release readiness.
- Treating future architecture as shipped implementation.
- Treating Business hypotheses as approved Product scope.
- Treating implementation-local UI values as formal Design authority.

Material contradictions require owner review, updated source evidence, or an explicit open decision before affected implementation, approval, publication, or release claims.

Critical contradiction groups to preserve include:

- Product and Business scope/readiness conflicts.
- UX/Design/Testing accessibility and visual-readiness mismatches.
- Design-system authority versus implementation-local values.
- Future Architecture services versus current local-only implementation.
- Testing and Operations release-readiness mismatches.
- Operations and Business public-readiness conflicts.
- Architecture and Operations future service/security readiness conflicts.

## Knowledge Gap Handling

Agent Harness work must keep active gaps visible. It must not infer missing facts.

Important gap groups to preserve include:

- Missing Product success thresholds and release-readiness criteria.
- Missing formal Design authority, visual QA, and accessibility evidence.
- Missing backend, API, provider, auth, queue, event, persistence, database, and migration contracts.
- Missing native production release path.
- Missing route E2E, rendered component, accessibility execution, visual regression, performance, and native validation evidence.
- Missing hosted preview, staging, production, observability, incident, secret/access, backup, and restore evidence.
- Missing KPI, monetization, support, compliance, provider-terms, and public-launch evidence.

If a gap is marked blocking for the relevant claim, the harness must require the missing source or owner decision before proceeding.

## Publication And Release Boundary

Local validation can support local completion only. It does not prove:

- GitHub PR readiness.
- Merge readiness.
- Remote branch protection state.
- Native production readiness.
- Hosted staging or production readiness.
- Public launch readiness.
- Final release certification.
- GitHub Release readiness.

Publication and release work remains governed by `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`, active epic workspace certificates, GitHub Actions, remote Codex review, branch protection, final release certification, and human review.

## Future-Epic Deferrals

Agent Harness Phase 01 does not implement:

- Goal contracts.
- Role contracts.
- Maker/Checker loops.
- Handoff schemas.
- Validation gates.
- Tool-use permission matrix.
- Escalation matrix.
- Orchestration readiness documents.
- Examples.
- Final Epic 5 handoff.

Epic 5 deferrals:

- Autonomous SDLC behavior.
- Scheduled agents.
- Background scans.
- Worktree orchestration.
- Automatic PR creation.
- Automation gates.

Epic 7 or later deferrals:

- MCP.
- Embeddings.
- Vector databases.
- Remote retrieval.
- Knowledge graph or scale infrastructure.
- Multi-repo and enterprise workflow integrations.

## Validation Boundary

For Phase 01 documentation/schema foundation changes, run:

```bash
npm run brain:health
npm run brain:index
git diff --check
```

Run `bash scripts/diff-gate.sh` only when changes affect canonical governance, executable validation behavior, scripts/tooling, release-sensitive policy, security policy, automation policy, or broad uncertain scope.

Do not use skipped-check wording to avoid relevant validation. If a check is skipped, record why it was not relevant or could not run.
