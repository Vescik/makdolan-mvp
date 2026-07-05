# Epic 4 Risk Register

Track active epic risks here. Keep resolved risks for traceability.

## Risk Matrix

| Risk | Severity | Impact | Mitigation | Status |
| --- | --- | --- | --- | --- |
| Generated or advisory artifacts are overread as source of truth. | High | Future agents could implement or approve work from summaries instead of canonical sources. | Phase 01 source boundaries and Phase 02 context intake require direct source inspection and preserve source classification. | `mitigated` |
| Epic 3 safety flags are ignored. | High | Future agents could proceed despite `safe_to_proceed=false` or `human_review_required=true`. | Phase 01 source boundaries and Phase 02 goal/context contracts preserve those flags as stop/review conditions. | `mitigated` |
| Later Epic 4 phases are implemented prematurely. | Medium | Goal, role, loop, handoff, escalation, or examples work could bypass Phase 01 acceptance. | Phase 01 docs list later phases as deferred and stop conditions block scope expansion. | `mitigated` |
| Epic 5 automation is introduced early. | High | Scheduled/background/autonomous behavior could run without approval, security review, or certification. | Phase 01 docs defer Epic 5 and forbid automation, worktree orchestration, and automatic PR creation. | `mitigated` |
| Release readiness is overstated from local validation. | High | Branch publication, merge, native, public, production, or GitHub Release claims could be made without required gates. | Source boundaries distinguish local validation from PR, merge, production, public, native, and release readiness. | `mitigated` |
| Remote retrieval or scale infrastructure is introduced without approval. | High | MCP, embeddings, vector DB, external APIs, or remote services could add security/release risk. | Phase 01 defers these capabilities to Epic 7 or later explicit approval. | `mitigated` |
| Role or tool permissions are overread as execution authority. | High | Future agents could treat Phase 03 contracts as approval to automate, publish, deploy, access secrets, or run future-phase behavior. | Phase 03 role contracts and permission matrix define local SDLC boundaries, restricted/forbidden categories, and Orchestrator as a non-executing Epic 5 placeholder. | `mitigated` |
| Loop, handoff, or acceptance gates are overread as automation or release authority. | High | Future agents could treat Phase 04 local loop contracts as permission to certify, push, merge, deploy, release, or run autonomous orchestration. | Phase 04 loop, handoff, validation, and acceptance contracts explicitly separate local acceptance from phase certification, publication, merge, release, production, native, public, and GitHub Release readiness. | `mitigated` |
| Orchestration readiness is mistaken for active automation. | High | Future agents could treat Phase 05 readiness prerequisites as permission to schedule agents, run background scans, orchestrate worktrees, create PRs, or activate automation gates. | Phase 05 automation boundary and orchestration readiness contract state that Epic 4 is non-executing, Epic 5 owns autonomous SDLC automation, Epic 7 owns scale infrastructure, and escalation is required before future activation. | `mitigated` |
| Expanded subagent capability is mistaken for autonomous delegation authority. | High | Future agents could treat Phase 05.5 subagent categories and capability levels as permission for subagents to spawn other subagents, continue work independently, alter source-of-truth files broadly, or activate automation. | Phase 05.5 delegation contracts require main-agent owned delegation packets, bounded capability levels, explicit review levels, no chain delegation, source-of-truth protections, and hard limits on automation, remote services, MCP, embeddings, vector DB, PRs, deployments, and releases. | `mitigated` |
| Dynamic subagent profiles are mistaken for persistent or autonomous agents. | High | Future agents could treat temporary Phase 05.6 dynamic profiles as permanent registry entries, runtime agents, background workers, Epic 5 automation, or broad source-of-truth authority. | Phase 05.6 dynamic policy requires a proposal before use, real current-phase capability gap, default expiry, Checker review, Maintainer/Governance promotion for permanence, no chain delegation, source protections, and inherited hard limits from tool-use, escalation, delegation, and automation boundary contracts. | `mitigated` |
| Epic 5 handoff is mistaken for automation approval. | High | Future agents could treat the Phase 06 handoff packet as approval to implement schedules, background scans, worktree orchestration, automatic PRs, or autonomous SDLC behavior. | Phase 06 handoff states it is planning-only, lists explicit approval and first-run review prerequisites, preserves automation boundary, and keeps Epic 5/Epic 7 deferrals intact. | `mitigated` |

## Risk Status Values

| Status | Meaning |
| --- | --- |
| `open` | Risk is active and needs monitoring. |
| `mitigated` | Mitigation is in place, but the risk remains worth tracking. |
| `accepted` | Risk is understood and accepted by the owner. |
| `resolved` | Risk no longer applies. |
| `transferred` | Risk is tracked elsewhere with an owner. |

## Review Cadence

| Field | Value |
| --- | --- |
| Review cadence | `Every phase certification` |
| Last reviewed | `2026-07-04` |
| Next review | `2026-08-04` |
| Owner | `AI Brain maintainers` |

## Notes

- Phase 01 mitigates risks through local documentation and schema contracts only.
- Phase 03 role/tool-use contracts, Phase 04 loop/gate contracts, Phase 05 escalation/orchestration readiness contracts, Phase 05.5 subagent delegation contracts, Phase 05.6 dynamic subagent policy, and Phase 06 final validation/handoff artifacts remain local SDLC guidance and do not activate automation or publication behavior.
- Phase 05 adds a dedicated Agent Harness risk register at `.ai/brain/agent_harness/risk_register.md`; this epic risk register tracks the epic-level summary.
- Mitigated risks must still be checked during later Epic 4 phases and before any publication or release claim.
