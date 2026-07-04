# Epic 4: Agent Harness And Orchestration

## Epic Identity

| Field | Value |
| --- | --- |
| Epic ID | `epic-4` |
| Epic title | `Agent Harness and Orchestration` |
| Owner | `AI Brain maintainers` |
| Target release version | `v0.1.0` |
| Target branch | `main` |
| Epic branch name | `epic/epic-4-agent-harness` |

## Business Goal

Create the local AI Brain Agent Harness layer so future agents can use Epic 3 intelligence outputs safely, preserve source authority, run Maker/Checker workflows, and prepare for later autonomous SDLC planning without introducing automation in this epic phase.

## Scope

| Item | Description | Owner | Status |
| --- | --- | --- | --- |
| Agent Harness foundation | Create `.ai/brain/agent_harness/` foundation docs and schema for local SDLC source contracts. | AI Brain maintainers | `implemented-pending-checker` |
| Goal and context contracts | Define goal contract and Epic 3 context intake rules. | AI Brain maintainers | `implemented-pending-checker` |
| Agent role contracts | Define Maker, Checker, Maintainer, Planner, Reviewer, and related tool-use boundaries. | AI Brain maintainers | `implemented-pending-checker` |
| Maker/Checker loops and handoffs | Define local review loops, handoff packet expectations, and validation gate contracts. | AI Brain maintainers | `implemented-pending-checker` |
| Escalation and orchestration readiness | Define stop conditions, escalation, and Epic 5 readiness boundaries without automation. | AI Brain maintainers | `implemented-pending-checker` |
| Subagent capability and delegation contracts | Define expanded but bounded local subagent categories, capability levels, delegation packets, output contracts, review levels, chain policy, and escalation rules. | AI Brain maintainers | `implemented-pending-checker` |
| Dynamic subagent creation policy | Define temporary phase-local dynamic subagent profile creation for real capability gaps, including proposal schema, expiry, Checker review, promotion path, and hard limits. | AI Brain maintainers | `implemented-pending-checker` |
| Final examples, validation, and Epic 5 handoff | Add final task-mode examples, Epic 4 validation checklist/report, and Epic 5 planning handoff packet without automation activation. | AI Brain maintainers | `implemented-pending-checker` |

## Non-Goals

| Non-goal | Reason |
| --- | --- |
| Product-facing AI features | AI Brain is local SDLC support and must not expand MVP product scope. |
| Runtime app behavior changes | Epic 4 is documentation, schema, and workflow-contract work unless a later approved phase says otherwise. |
| Epic 5 automation | Scheduled agents, background scans, autonomous SDLC behavior, automatic PR creation, and worktree orchestration are deferred. |
| Remote retrieval or integrations | MCP, embeddings, vector databases, external APIs, remote services, and enterprise workflow integrations are deferred to Epic 7 or later explicit approval. |
| Release execution | Local phase certification can support PR readiness only; final release remains governed by the epic branch policy. |

## Success Measures

| Measure | Target | Evidence |
| --- | --- | --- |
| Phase 01 foundation exists | Four required Agent Harness foundation files exist under `.ai/brain/agent_harness/`. | `.ai/brain/agent_harness/README.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.yaml`; `.ai/brain/agent_harness/source_boundaries.md` |
| Source authority preserved | Harness docs distinguish canonical, generated, advisory, memory, template, adapter, and archive artifacts. | `.ai/brain/agent_harness/source_boundaries.md` |
| Epic 3 boundaries preserved | Harness docs preserve Epic 3 metadata, contradictions, gaps, safety flags, and advisory/generated boundaries. | `.ai/brain/agent_harness/README.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.md`; `.ai/brain/agent_harness/HARNESS_SCHEMA.yaml`; `.ai/brain/agent_harness/source_boundaries.md` |
| Phase 03 role/tool contracts exist | Maker, Checker, Maintainer, Planner, Reviewer, Orchestrator placeholder, permission matrix, and subagent usage rules exist without enabling automation. | `.ai/brain/agent_harness/roles/`; `.ai/brain/agent_harness/tool_use/` |
| Phase 04 loop/handoff/gate contracts exist | Maker/Checker loop, handoff packet contract and schema, validation loop, acceptance gate, and examples exist without enabling automation or overclaiming release readiness. | `.ai/brain/agent_harness/loops/`; `.ai/brain/agent_harness/examples/maker_checker_example.md`; `.ai/brain/agent_harness/examples/handoff_packet_example.md` |
| Phase 05 escalation/readiness contracts exist | Stop conditions, escalation matrix, non-executing orchestration readiness, Epic 5 handoff requirements, automation boundary, and Agent Harness risk register exist without enabling automation. | `.ai/brain/agent_harness/escalation/`; `.ai/brain/agent_harness/orchestration/`; `.ai/brain/agent_harness/risk_register.md` |
| Phase 05.5 subagent delegation contracts exist | Subagent categories, capability levels, delegation packet schema, output contract, review levels, chain policy, escalation rules, and examples exist without enabling automation. | `.ai/brain/agent_harness/subagents/` |
| Phase 05.6 dynamic subagent policy exists | Dynamic subagent profiles are proposal-gated, temporary, phase-local, Checker-reviewed, promotion-controlled, and bound by existing hard limits. | `.ai/brain/agent_harness/subagents/dynamic_subagent_policy.md`; `.ai/brain/agent_harness/subagents/dynamic_subagent_proposal.schema.json`; `.ai/brain/agent_harness/subagents/dynamic_subagent_examples.md` |
| Phase 06 final examples/validation/handoff exist | Task-mode examples, final local validation artifacts, and Epic 5 planning handoff exist without enabling automation or release overclaims. | `.ai/brain/agent_harness/examples/`; `.ai/brain/agent_harness/validation/`; `.ai/brain/agent_harness/handoff/` |
| Local validation passes | AI Brain health, index, diff hygiene, and full local diff gate pass before phase certification. | `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` |

## Source Links

| Source | Purpose |
| --- | --- |
| `AGENTS.md` | Repository rules and Codex workflow. |
| `.ai/brain/intelligence/handoff/epic_4_handoff_packet.md` | Epic 3 certified handoff for Epic 4. |
| `.ai/brain/intelligence/validation/epic_3_certification_report.md` | Epic 3 certification evidence. |
| `.ai/brain/governance/source-of-truth-map.md` | AI Brain source classification and authority. |
| `.ai/brain/governance/retrieval-contracts.md` | Epic 3 retrieval/context/impact output boundaries. |
| `.ai/brain/governance/build-loop-subagent-policy.md` | Local subagent and build-loop policy. |
| `.ai/brain/governance/validation-profiles.md` | Validation profile selection. |
| `docs/epic-branch-policy.md` | Epic branch, certificate, PR, and release policy. |
| `docs/local-phase-certification.md` | Local phase certificate schema and publication gate. |

## Current Status

| Field | Value |
| --- | --- |
| Status | `active` |
| Current phase | `phase-06-examples-final-validation-handoff` |
| Last updated | `2026-07-04` |
| Last reviewed by | `Codex implementation` |

## Notes

- Epic 3 is certified and approved as the source of local intelligence outputs for Epic 4 intake.
- Phase 01, Phase 02, Phase 03, Phase 04, and Phase 05 are implemented locally and remain pending complete local certification before publication. Phase 05.5, Phase 05.6, and Phase 06 have local certificate PASS evidence only; remote PR, merge, final release, and GitHub Release gates remain separate.
- Phase 05 defines non-executing readiness only. Phase 05.5 expands local subagent contract guidance only. Phase 05.6 defines temporary phase-local dynamic subagent profiles only. Phase 06 adds examples, final local validation artifacts, and an Epic 5 planning handoff only. These phases do not activate Epic 5 automation, Epic 7 scale infrastructure, publication behavior, deployment behavior, or release behavior.
- No branch push, PR, merge, deployment, final certificate, or GitHub Release is allowed until the applicable local and remote gates pass.
