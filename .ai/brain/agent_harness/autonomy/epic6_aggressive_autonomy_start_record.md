# Epic 6 Aggressive Autonomy Start Record

## Metadata

| Field | Value |
| --- | --- |
| id | `epic6-aggressive-autonomy-start-record` |
| artifact_class | `start-record` |
| lifecycle_status | `active-draft` |
| owner | AI Brain Maintainers |
| epic | `epic-6` |
| branch | `epic/epic-6-autonomous-ai-brain` |
| target_version | `v0.6.0` |
| created | `2026-07-06` |
| last_reviewed | `2026-07-06` |
| review_after | `2026-08-06` |
| prompt_id | `MIP-E6-PHASE01-AGGRESSIVE-AUTONOMY-START-001` |
| build_loop_mode | `aggressive-autonomy-start-and-guardrail-intake` |

## Start Decision

Epic 6 may start because Epic 5 has final certification evidence and the release cycle for `v0.5.0` completed. Epic 5 final certification was `PASS` for release evidence and `EPIC 5 CERTIFIED WITH WARNINGS` for governance certification.

Epic 6 scope is intentionally more aggressive than the Epic 5 handoff default. The new Epic 6 prompt supersedes the earlier controlled-only Epic 6 planning prompt by promoting high-risk autonomy capabilities into gated implementation tracks.

Phase 01 confirms that Epic 6 is not planning-only. It is an aggressive autonomy implementation epic with gated tracks. This start record does not activate MCP, embeddings, vector DB, remote retrieval, remote services, external APIs, secrets access, deployment, release execution, runtime subagent invocation, automatic PR behavior, or unbounded recursion.

## Source Evidence

| Evidence | Status | Result |
| --- | --- | --- |
| `.ai/brain/agent_harness/validation/epic5_certification_report.md` | `inspected` | `EPIC 5 CERTIFIED WITH WARNINGS` |
| `docs/epics/epic-5/certificates/final-release-certificate.json` | `inspected` | `PASS`; `release_allowed: true` |
| `.ai/brain/agent_harness/handoff/epic6_handoff_packet.md` | `inspected` | Valid handoff with warnings and target capability list. |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | `inspected` | Primary Epic 6 aggressive autonomy plan. |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Epic 5 planning/readiness baseline and former forbidden capability set. |
| `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` | `inspected` | Readiness field, data exposure, validation, rollback, and delegation field baseline. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` | `inspected` | Risk baseline for scope drift, delegation, network, secrets, PR/worktree, workflow, release, and readiness overclaims. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `inspected` | Provides stop-condition baseline. |
| `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md` | `inspected` | Provides approval separation baseline. |
| `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` | `inspected` | Registry, capability map, routing, permission, audit, and merge model baseline. |
| `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md` | `inspected` | Runtime reliability, promotion path, and failure behavior baseline. |

## Initial Branch And Workspace

| Field | Value |
| --- | --- |
| Branch | `epic/epic-6-autonomous-ai-brain` |
| Workspace | `docs/epics/epic-6/` |
| Start command | `./scripts/start-epic.sh epic-6 autonomous-ai-brain v0.6.0` |
| Initial start commit | `3365c92` |
| Remote publication | `not-pushed` |
| PR | `not-opened` |

## Scope Posture

Epic 6 is not planning-only. It is a gated implementation epic. This start record does not itself approve implementation of every track. Each track must pass its authority level, approval, review, validation, audit, and rollback gates before implementation, invocation, connector use, secret access, release execution, or protected-branch action.

## Promoted Gated Implementation Tracks

| Capability | Epic 6 Phase 01 status | Gate before active use |
| --- | --- | --- |
| MCP | `gated-in-scope` | Connector policy, network approval, data exposure review, audit, rollback. |
| Embeddings | `gated-in-scope` | Indexing policy, data classification, private/secret-data exclusion. |
| Vector DB | `gated-in-scope` | Vector store posture, retention/deletion policy, retrieval audit. |
| Remote retrieval | `gated-in-scope` | Source authority model, connector policy, network approval. |
| Remote services | `gated-in-scope` | Connector policy, owner, scope, audit, failure behavior. |
| External APIs | `gated-in-scope` | API connector approval, data exposure, rate/budget/timeout limits. |
| Enterprise workflow infrastructure | `gated-in-scope` | Workflow governance approval and rollback plan before workflow mutation. |
| Multi-repo scale infrastructure | `gated-in-scope` | Repository allowlist, owner map, cross-repo write approval. |
| Deployment readiness | `gated-in-scope` | Release readiness model and release-sensitive review. |
| Production/native release readiness | `gated-in-scope` | Final certification and explicit release approval before execution. |
| Secrets access through broker | `gated-in-scope` | Broker approval, redaction, least privilege, audit, revocation path. |
| Knowledge update loop | `gated-in-scope` | Memory integrity, source evidence, no raw transcripts/secrets/private data. |
| Developer agents | `gated-in-scope` | Proposal-first, then exact local-write approval for `L4`. |
| Creator agents | `gated-in-scope` | Proposal-first, copyright/privacy/scope review before artifact writes. |
| Broad subagent execution layer | `gated-in-scope` | Registry, capability map, permissions, output contracts, audit. |
| Main-agent-created subagents | `gated-in-scope` | Registry admission, lifecycle, owner, review, and audit gates. |
| Bounded recursive subagent creation | `gated-in-scope` | Max depth/count/budget, parent-child audit, permission inheritance. |
| Autonomous SDLC loop v1 | `gated-in-scope` | Loop contract, max steps/writes/agents, review stops, activation approval. |

## Active Non-Negotiable Limits

- Unbounded autonomy is forbidden.
- Unbounded recursive agent creation is forbidden.
- Raw secrets in logs or generated artifacts are forbidden.
- External APIs and MCP require connector policy.
- Vector indexing requires indexing policy and data classification.
- Secrets access requires a broker.
- Production/native release execution requires explicit release approval.
- Protected-branch merge and destructive operations require explicit approval.
- No dangerous capability may be activated from Phase 01 alone.
- Existing Epic 5 stop conditions remain active as Epic 6 gate checks unless a later explicit approval narrows or supersedes them.

## Immediate Next Implementation Sequence

1. Autonomy Constitution and Authority Model.
2. Broad Subagent Execution Layer.
3. Developer and Creator Agents v1.
4. Checker Gate A - Autonomy and Subagent Authority Audit.
5. Knowledge Update Loop.

## Initial Warnings

| Warning | Impact | Required handling |
| --- | --- | --- |
| Epic 5 certified with warnings, not clean certification. | Warnings become Epic 6 gates. | Carry forward as authority controls. |
| Aggressive scope includes previously forbidden areas. | Higher security and governance risk. | Use authority levels and Checker gates before implementation. |
| No Epic 6 phase certificates exist yet. | Branch cannot be published. | Certify phase work before push/PR. |
| No connector, indexing, secret broker, or subagent runtime approval exists yet. | High-risk tracks cannot execute. | Create approvals per track before use. |
| Phase 01 writes start and guardrail artifacts only. | No active autonomy capability exists yet. | Proceed to Phase 02 authority model before implementation expansion. |

## Start Status

`PHASE 01 AGGRESSIVE AUTONOMY START READY WITH WARNINGS`
