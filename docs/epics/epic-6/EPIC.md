# Epic 6

## Epic Identity

| Field | Value |
| --- | --- |
| Epic ID | `epic-6` |
| Epic title | Autonomous AI Brain Expansion and Enterprise Agentic Execution Infrastructure |
| Owner | AI Brain Maintainers |
| Target release version | `v0.6.0` |
| Target branch | `main` |
| Epic branch name | `epic/epic-6-autonomous-ai-brain` |

## Business Goal

Aggressively expand Makdolan AI Brain from readiness planning into governed autonomous execution infrastructure. Epic 6 promotes broad subagent execution, Developer/Creator agents, knowledge update loops, MCP/API connectors, retrieval memory, secrets broker design, multi-repo orchestration, enterprise workflow infrastructure, autonomous SDLC loop v1, and deployment/native release readiness into gated implementation tracks.

## Scope

| Item | Description | Owner | Status |
| --- | --- | --- | --- |
| Autonomy constitution and authority model | Define levels, approvals, stop conditions, audit, and rollback requirements. | AI Brain Maintainers | `complete-local` |
| Broad subagent execution layer | Define and implement registry, capability map, routing model, output contracts, and bounded invocation states. | AI Brain Maintainers | `complete-local` |
| Developer and Creator Agents v1 | Start proposal-first and later allow gated local writes after exact approval. | AI Brain Maintainers | `complete-local` |
| Knowledge update loop | Design and implement source-evidence-based memory and knowledge update flow with review controls. | AI Brain Maintainers | `complete-local` |
| Embeddings, vector DB, and retrieval memory | Define indexing policy, data classification, retention, and retrieval audit before implementation. | AI Brain Maintainers | `complete-local` |
| MCP gateway and external API layer | Define connector policy, tool permissions, network posture, and remote-service audit model. | AI Brain Maintainers | `complete-local` |
| Secrets access broker | Define broker contract for secret access without raw secret logging or persistence. | AI Brain Maintainers | `complete-local` |
| Multi-repo and enterprise workflow infrastructure | Define repository allowlists, authority, audit, workflow governance, and cross-repo boundaries. | AI Brain Maintainers | `complete-local` |
| Autonomous SDLC loop v1 | Define bounded loop controls for discover, plan, delegate, execute, verify, review, and learn. | AI Brain Maintainers | `complete-local-with-warnings` |
| Deployment and production/native release readiness | Prepare release-readiness models while keeping execution approval-gated. | AI Brain Maintainers | `complete-local-with-warnings` |
| Autonomy hardening and red team | Validate abuse cases, permission escapes, denial fixtures, recovery paths, and audit sufficiency. | AI Brain Maintainers | `complete-local-with-warnings` |

## Non-Goals

| Non-goal | Reason |
| --- | --- |
| Unbounded autonomy | Epic 6 must use authority levels, max depth/count limits, approval gates, and stop conditions. |
| Unbounded recursive agent creation | Child subagents are allowed only through bounded recursion policy. |
| Raw secrets in logs or generated artifacts | Secrets may be used only through an approved broker with redaction and audit. |
| External API or MCP use without connector policy | Remote tools require explicit connector approval, data exposure review, and audit. |
| Vector indexing without indexing policy | Embeddings/vector DB require source allowlists, private-data exclusions, and retention controls. |
| Production/native release execution without approval | Readiness is in scope; execution requires release approval and final certification gates. |
| Protected-branch merge or destructive actions without approval | These remain human-approval gated under repository policy. |
| Product MVP scope expansion by accident | AI Brain infrastructure must not introduce user-facing AI chat or food product scope changes unless separately approved. |

## Success Measures

| Measure | Target | Evidence |
| --- | --- | --- |
| Epic 6 plan exists | Aggressive autonomy plan saved and source-linked. | `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` |
| Authority model exists | Levels `L0` through `L7` defined with promotion and deny rules. | `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` |
| Autonomy constitution exists | Main-agent, subagent, audit, rollback, and stop principles defined. | `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` |
| Phase plan covers all tracks | Phases 01-13 and Checker Gates A-D are listed. | `docs/epics/epic-6/PHASES.md` |
| High-risk capabilities are gated in scope | MCP, embeddings, vector DB, remote retrieval, APIs, secrets broker, multi-repo, release readiness, Developer/Creator agents, and autonomous SDLC loop are included. | This file and AI Brain plan. |
| Release execution remains gated | Release readiness is separated from release execution. | `docs/epics/epic-6/RELEASE_NOTES.md`; `docs/epics/epic-6/ROLLBACK.md` |

## Source Links

| Source | Purpose |
| --- | --- |
| `AGENTS.md` | Repository rules and Codex workflow. |
| `.ai/brain/governance/source-of-truth-map.md` | Source authority and artifact classification. |
| `.ai/brain/governance/security-preflight.md` | Security, secrets, and automation preflight. |
| `.ai/brain/governance/validation-profiles.md` | Validation profile selection. |
| `docs/epic-branch-policy.md` | Epic branch, certificate, PR, and release policy. |
| `.ai/brain/agent_harness/validation/epic5_certification_report.md` | Epic 5 certification foundation. |
| `.ai/brain/agent_harness/handoff/epic6_handoff_packet.md` | Epic 6 target capability handoff. |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | Primary Epic 6 planning artifact. |

## Current Status

| Field | Value |
| --- | --- |
| Status | `remote-pr-open-release-blocked` |
| Current phase | `phase-13-final-certification-epic7-handoff` |
| Last updated | `2026-07-06` |
| Last reviewed by | AI Brain Maintainers |

## Notes

- Epic 6 is no longer planning-only; it is a gated implementation epic.
- Epic 6 local governance scaffolding is complete with warnings, phase certificates exist, and PR #23 is open against `main`.
- Latest observed PR #23 state: non-draft, clean merge status, and deterministic remote check runs green without the paid OpenAI Codex PR review workflow.
- RAL-4 merge-eligibility dry-run evidence is aligned to the Epic 6 branch and workspace. This dry-run does not authorize merge execution.
- RAL-6 deployment-readiness evidence is aligned to Epic 6 and continues to block deployment/release execution until final certification, final certificate storage, environment/provider configuration, hosted smoke checks, monitoring, incident response, and native release paths exist.
- No MCP, external API, vector DB, secret broker runtime, runtime subagent invocation, deployment, merge, final certification workflow dispatch, tag creation, or GitHub Release execution has been activated by this work.
- GitHub Release creation remains blocked until the PR merges to `main`, final certification returns `PASS`, the final certificate is stored on `main`, and deployment/release approvals are explicitly granted.
