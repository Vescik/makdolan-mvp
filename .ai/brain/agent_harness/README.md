# Agent Harness

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-readme` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines the purpose, boundaries, source contract, and validation expectations for the Epic 4 Agent Harness foundation. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

Agent Harness is the local AI Brain contract layer for safe agent work. It defines how future Maker, Checker, Maintainer, Planner, Reviewer, and later SDLC agents should consume repository context without guessing.

This folder is for local SDLC support only. It is not a product-facing AI feature, not a runtime app feature, and not an automation runner.

The Agent Harness contract set includes:

- `README.md`
- `HARNESS_SCHEMA.md`
- `HARNESS_SCHEMA.yaml`
- `source_boundaries.md`
- `contracts/`
- `roles/`
- `tool_use/`
- `loops/`
- `escalation/`
- `orchestration/`
- `subagents/`
- `examples/`
- `validation/`
- `handoff/`

Phase 06 adds final examples, final local validation artifacts, and the Epic 5 handoff packet. These artifacts make Epic 4 ready for local Phase 06 checker review. They do not certify publication, merge, production, public, native, final release, GitHub Release, or Epic 5 automation readiness by themselves.

## Canonical Inputs

Use these sources before changing or applying Agent Harness contracts:

- `AGENTS.md`
- `.ai/brain/agent-start.md`
- `.ai/brain/adapters/codex.md`
- `.ai/brain/governance/source-of-truth-map.md`
- `.ai/brain/governance/security-preflight.md`
- `.ai/brain/governance/retrieval-contracts.md`
- `.ai/brain/governance/validation-profiles.md`
- `.ai/brain/governance/build-loop-subagent-policy.md`
- `.ai/brain/intelligence/handoff/epic_4_handoff_packet.md`
- `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.yaml`
- `.ai/brain/domains/domain_registry.yaml`
- `.ai/brain/domains/source_inventory.json`
- `.ai/brain/domains/source_of_truth_resolver.json`
- `.ai/brain/domains/contradiction_report.md`
- `.ai/brain/domains/knowledge_gap_report.md`

## Source Boundary

Agent Harness contracts must preserve the source classes defined by AI Brain governance:

- `canonical`
- `source_code`
- `test`
- `config`
- `adapter`
- `memory`
- `advisory`
- `generated`
- `template`
- `archive`
- `TBD`

Generated search results, context packets, impact reports, indexes, metrics, logs, planning reports, and search-evolution records are not source of truth. They are navigation aids or advisory evidence until direct source inspection confirms the claim.

## Relationship To Epic 3

Epic 3 provides local deterministic intelligence outputs:

- Source-aware retrieval through `npm --silent run brain:search -- "query" --json`.
- Authority-aware ranking fields on retrieval records.
- Maker and Checker context packets through `npm --silent run brain:context -- "task" --json --mode=maker|checker`.
- Impact and dependency reports through `npm --silent run brain:impact -- "change" --json`.
- Search-evolution policy and signal artifacts.

Agent Harness may consume those outputs in later phases, but it must preserve source metadata and require direct source inspection before implementation, approval, publication, or release claims.

If Epic 3 output marks `safe_to_proceed=false` or `human_review_required=true`, Agent Harness contracts must preserve that stop condition. Agents may proceed only after direct source inspection and validation resolve the concern, or after the required owner or human review is recorded.

## Contradictions And Gaps

Agent Harness contracts must surface, not hide:

- Active contradictions from `.ai/brain/domains/contradiction_report.md`.
- Active knowledge gaps from `.ai/brain/domains/knowledge_gap_report.md`.
- `TBD` values.
- Stale or review-soon evidence.
- Weak or low-confidence evidence.
- Blocked validation status.
- Missing owner, authority, or freshness metadata.

Agents must not resolve contradictions or gaps by choosing the newest, most convenient, or generated source. If a source-of-truth conflict remains material to the task, the agent must stop and record the required owner decision or source evidence.

## Deferrals

Deferred to later Epic 4 phases:

- Local phase certification and final release certification through the repository's epic branch policy.
- Publication, merge, deployment, release, and GitHub Release gates.

Deferred to Epic 5:

- Autonomous SDLC behavior.
- Scheduled agents.
- Background scans.
- Worktree orchestration.
- Automatic PR creation.
- Automation gates.

Deferred to Epic 7 or later explicit approval:

- MCP.
- Embeddings.
- Vector databases.
- Remote retrieval.
- Multi-repo scale infrastructure.
- Enterprise workflow integrations.

## Validation Expectations

Agent Harness governance changes are documentation, schema, workflow-contract, validation, and handoff changes. Validate with:

```bash
npm run brain:health
npm run brain:index
git diff --check
```

Run `bash scripts/diff-gate.sh` when a change modifies canonical governance, executable validation behavior, scripts, release-sensitive policy, security policy, automation policy, broad workflow contracts, or final validation/handoff evidence.

For later phases, use `.ai/brain/governance/validation-profiles.md` to choose the smallest profile that fully covers the change, then escalate when the profile requires it.

## Stop Conditions

Stop before proceeding when a task would:

- Implement a later Epic 4 phase without approval.
- Implement Epic 5 automation.
- Add scheduled agents, background scans, worktree orchestration, automatic PR creation, remote services, external APIs, MCP, embeddings, or vector DB.
- Read, print, summarize, copy, or persist secrets, `.env.local`, credentials, auth headers, private user data, payment data, or production data.
- Overwrite Epic 2 or Epic 3 source-of-truth artifacts.
- Promote generated or advisory artifacts to canonical status without explicit acceptance.
- Claim native, public, production, PR, merge, or release readiness from local validation alone.
