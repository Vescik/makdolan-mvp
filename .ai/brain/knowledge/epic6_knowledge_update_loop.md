# Epic 6 Knowledge Update Loop v1

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-knowledge-update-loop-v1` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the Epic 6 local Knowledge Update Loop v1, knowledge categories, self-improvement flow, evidence gates, review routing, and safety boundaries. |
| domain | AI Brain knowledge and memory governance |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The Epic 6 Knowledge Update Loop v1 gives AI Brain a controlled local ability to learn from project artifacts, agent outputs, validation results, handoffs, design decisions, implementation outcomes, and review findings.

This loop is local design and scaffolding. It does not use embeddings, vector DB, remote retrieval, MCP, external APIs, remote services, secrets, private data, production data, deployment, release, publication, merge, or GitHub Release behavior.

## Source Files Inspected

| Source | Status | Use |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | `inspected` | Defines Knowledge Update Loop as an Epic 6 gated implementation track. |
| `.ai/brain/agent_harness/validation/epic6_checker_gate_a_autonomy_subagent_authority_report.md` | `inspected` | Confirms Gate A passed with warnings and allows Phase 05 to proceed with warnings. |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | `inspected` | Defines authority, audit, approval, and emergency stop rules. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | `inspected` | Defines `L0` through `L12`, including artifact-write and validation authorities. |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | `inspected` | Defines child delegation limits and inheritance. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_execution_layer.md` | `inspected` | Defines main-agent routing, audit, output merge, and non-activation boundaries. |
| `.ai/brain/agent_harness/subagents/epic6_developer_agents_v1.md` | `inspected` | Defines Developer Agent proposal outputs and memory proposal boundaries. |
| `.ai/brain/agent_harness/subagents/epic6_creator_agents_v1.md` | `inspected` | Defines Creator Agent brain update proposal and artifact traceability controls. |
| `.ai/brain/agent_harness/subagents/epic6_agent_output_contracts.md` | `inspected` | Defines agent output sections and failure cases. |
| `.ai/brain/agent_harness/subagents/epic6_agent_audit_packet.md` | `inspected` | Defines audit packet fields and redaction rules. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `inspected` | Provides inherited hard stops for secrets, private/production data, remote tools, PRs, workflows, release, and uncontrolled delegation. |
| `.ai/brain/governance/memory-integrity-model.md` | `inspected` | Defines current memory classes, lifecycle, provenance, and integrity rules. |
| `.ai/brain/memory/memory-update-checklist.md` | `inspected` | Defines routing for implementation history, open decisions, sprint summaries, and durable knowledge. |
| `.ai/brain/governance/source-of-truth-map.md` | `inspected` | Defines canonical, generated, advisory, memory, archive, template, and adapter source authority. |

## Checker Gate A Status

Checker Gate A status is `CHECKER GATE A PASSED WITH WARNINGS`.

Phase 05 may proceed with warnings because it is local knowledge-loop scaffolding and does not activate runtime routing, simulation, Developer/Creator write mode, remote tools, secrets, PR automation, deployment, or release behavior.

Gate A warning `E6-CGA-WARN-001` remains active: Phase 03 routing artifacts contain authority-label drift. This warning must be corrected before runtime routing, simulation, or Developer/Creator write activation depends on those artifacts.

## Knowledge Categories

| Category | Purpose | Default destination | Review need |
| --- | --- | --- | --- |
| Durable project decisions | Stable product, scope, architecture, validation, governance, or release decisions. | `docs/`, `project-context/`, `knowledge-base/`, or canonical `.ai/brain/` docs. | Owner-aware review; Checker for governance-sensitive facts. |
| Architecture decisions | Accepted architecture constraints, ADRs, module boundaries, integration decisions. | `docs/architecture/` or `knowledge-base/architecture.md`. | Architecture review; ADR process when applicable. |
| Agent behavior lessons | Stable lessons about safe agent behavior, failure modes, or recurring workflow constraints. | `.ai/brain/memory/implementation-history.md`, governance docs if promoted. | Maintainer/Governance review before becoming policy. |
| Routing heuristics | Evidence-backed hints for choosing agents, validation profiles, review paths, or source scopes. | `.ai/brain/knowledge/` or review queue until accepted. | Checker or Maintainer/Governance review. |
| Validation results | Commands run, pass/fail/skipped reasons, environment caveats, evidence for a change. | Implementation history, reports, certificates, or validation artifacts. | Main-agent review; Checker for gates. |
| Risk learnings | Discovered risks, mitigations, stop conditions, warning patterns, abuse cases. | Risk registers, review queue, implementation history, or governance docs. | Checker/Governance review. |
| Release/handoff learnings | Release readiness, handoff, rollback, certification, and publication lessons. | Epic workspace, handoff packets, release docs, implementation history. | Release/Governance review. |
| Temporary task context | Narrow task state useful only during current work. | Context packs, task notes, final response, or not persisted. | Usually no durable write. |
| Rejected/obsolete knowledge | Superseded, contradicted, stale, failed, or unsafe claims. | Review queue, open decisions, supersession notes. | Review before deletion or supersession. |

## Knowledge Update Loop

1. Detect learning.
   - Candidate learning may come from source files, agent outputs, validation results, handoffs, design decisions, implementation outcomes, review reports, or Checker findings.

2. Classify knowledge.
   - Classify as durable decision, architecture decision, agent behavior lesson, routing heuristic, validation result, risk learning, release/handoff learning, temporary task context, or rejected/obsolete knowledge.

3. Validate evidence.
   - Require source paths, command evidence, review findings, or accepted decisions.
   - Reject raw claims from generated, advisory, memory, or subagent output unless direct source evidence supports them.

4. Draft update.
   - Draft the smallest memory or knowledge update with source evidence, lifecycle status, review timing, validation, and supersession fields when applicable.

5. Route to review if needed.
   - Route uncertain, conflicting, governance-sensitive, source-of-truth-impacting, security-sensitive, release-sensitive, or authority-changing updates to the review queue.

6. Write approved update.
   - Write only to allowed paths, with exact authority and review requirements satisfied.

7. Audit update.
   - Record update ID, category, sources, target path, authority, reviewer, validation, conflict check, secret/private-data exclusion check, rollback path, and final status.

## Safe AI Brain Self-Improvement Loop

| Step | Allowed action | Stop condition |
| --- | --- | --- |
| Detect learning | Identify a candidate update from local evidence. | Candidate requires secret/private/production data or remote retrieval. |
| Classify knowledge | Assign category, durability, and destination. | Destination would silently overwrite source-of-truth. |
| Validate evidence | Check sources, commands, reviews, and freshness. | Evidence is missing, generated-only, stale, or contradictory. |
| Draft update | Produce a proposed memory/knowledge patch. | Patch weakens governance, validation, stop conditions, or source authority. |
| Route to review | Send uncertain/conflicting/high-risk item to queue. | Agent tries to bypass review. |
| Write approved update | Write exact approved path only. | Approval, authority, or path is missing. |
| Audit update | Preserve reversible record. | Audit cannot be written or would expose sensitive data. |

## Anti-Poisoning Safeguards

- Do not treat generated, advisory, memory, search, context, impact, review, or subagent output as canonical without direct source evidence and review.
- Require at least one direct source file or accepted review/certificate for durable updates.
- Require conflict checks against canonical source-of-truth files.
- Route contradictions to review queue instead of resolving silently.
- Reject updates that omit source evidence, validation evidence, lifecycle status, review timing, or supersession fields when required.
- Reject updates that broaden authority, weaken stop conditions, remove review gates, or claim approval without evidence.
- Reject memory created from raw chat transcripts.
- Run `npm run brain:health` after meaningful memory/governance changes.

## Secret And Private Data Exclusion

Knowledge updates must not include:

- Secret values.
- `.env.local` contents.
- Tokens, passwords, refresh tokens, auth headers, private keys, payment data, or credentials.
- Private user data.
- Production data.
- Raw private transcripts.
- Unnecessary full source dumps.

Environment variable names may be mentioned only without values and only when relevant to validation evidence or configuration posture.

## Activation Boundary

This loop defines local knowledge update governance. It does not activate autonomous background learning, scheduled memory writes, embeddings, vector DB, remote retrieval, MCP, external APIs, remote services, secrets broker access, private/production data ingestion, PR behavior, workflow mutation, deployment, release, publication, merge, or GitHub Release creation.

## Acceptance Result

Phase 05 passes when this loop, memory write policy, review queue, conflict resolution process, rollback policy, Brain Update Agent v1, and schema scaffolds exist, validate locally, and preserve evidence, review, audit, reversibility, and sensitive-data exclusion.
