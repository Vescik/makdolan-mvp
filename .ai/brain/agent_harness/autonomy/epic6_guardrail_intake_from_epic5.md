# Epic 6 Guardrail Intake From Epic 5

## Metadata

| Field | Value |
| --- | --- |
| id | `epic6-guardrail-intake-from-epic5` |
| artifact_class | `guardrail-intake` |
| lifecycle_status | `active-draft` |
| owner | AI Brain Maintainers |
| epic | `epic-6` |
| phase | `phase-01-aggressive-autonomy-start` |
| prompt_id | `MIP-E6-PHASE01-AGGRESSIVE-AUTONOMY-START-001` |
| build_loop_mode | `aggressive-autonomy-start-and-guardrail-intake` |
| created | `2026-07-06` |
| last_reviewed | `2026-07-06` |
| review_after | `2026-08-06` |

## Purpose

This artifact translates Epic 5 readiness artifacts into Epic 6 guardrails. Epic 6 is an aggressive gated implementation epic, not a planning-only epic. Epic 5 controls are therefore interpreted as gates, authority checks, approval requirements, audit requirements, stop conditions, and rollback/disable requirements for faster but bounded autonomy.

This artifact does not implement MCP, embeddings, vector DB, remote retrieval, remote services, external APIs, secrets broker, deployment, production/native release, runtime subagent invocation, automatic PR behavior, or recursive subagent execution.

## Source Files Inspected

| Source | Status | Intake result |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | `inspected` | Confirms Epic 6 aggressive gated implementation direction. |
| `.ai/brain/agent_harness/validation/epic5_certification_report.md` | `inspected` | Epic 5 certified with warnings; warnings become Epic 6 gates. |
| `.ai/brain/agent_harness/handoff/epic6_handoff_packet.md` | `inspected` | Target capabilities carried into Epic 6 as gated scope. |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Epic 5 planning-only forbidden areas become Epic 6 gated tracks. |
| `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` | `inspected` | Required fields become Epic 6 authority and approval fields. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md` | `inspected` | Critical risks become mandatory Epic 6 mitigations. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `inspected` | Stop conditions remain active as Epic 6 fail-closed checks. |
| `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md` | `inspected` | Approval separation becomes Epic 6 authority-level promotion control. |
| `.ai/brain/agent_harness/orchestration/epic5_dynamic_subagent_delegation_readiness.md` | `inspected` | Registry, capability map, trigger, prohibited-trigger, permission, output, merge, and audit models are adopted. |
| `.ai/brain/agent_harness/orchestration/epic5_subagent_runtime_reliability_expansion_plan.md` | `inspected` | Reliability requirements, failure behavior, promotion path, and test ideas become Epic 6 entry controls. |

## Epic 5 Readiness Foundation

Epic 5 established:

- Candidate inventory and first-candidate selection.
- Readiness fields for owner, reviewer, data exposure, network posture, secrets posture, sandbox, write scope, output paths, validation, stop conditions, rollback/disable path, first-run review, and approval record.
- Delegation-specific readiness fields for authority, invocation mode, registry, capability map, permission model, delegation limits, trigger rules, prohibited triggers, output contract, merge policy, audit log, failure behavior, review requirements, and delegation stop conditions.
- Automation risk register and critical risk categories.
- Stop-condition model for activation, scheduling/background behavior, network, APIs, remote services, secrets, private/production data, PR/worktree behavior, workflow modification, release/deployment behavior, MCP, embeddings, vector DB, remote retrieval, missing approvals, failed reviews, uncontrolled subagent invocation, recursive delegation, and readiness overclaims.
- Approval separation for planning, implementation, one-time execution, result review, and autonomous activation.
- Subagent reliability requirements for deterministic routing, permission isolation, bounded file/tool access, output schema validation, failure isolation, timeout, cancellation, audit, merge conflict handling, contradictory output handling, hallucinated authority control, and scope drift control.

## Guardrail Interpretation For Epic 6

| Epic 5 control | Epic 6 interpretation |
| --- | --- |
| Forbidden capability | Promoted to gated in-scope track when listed by Epic 6, not active by default. |
| Missing approval stop | Blocks authority promotion and active use until approval exists. |
| No-network posture | Becomes connector/network approval gate for MCP, APIs, remote services, and remote retrieval. |
| No-secrets posture | Becomes broker-only secret access rule. |
| No private/production data | Becomes data classification, allowlist, and exposure-review gate. |
| No runtime delegation | Becomes subagent registry, capability map, permission, audit, and invocation approval gate. |
| Recursive delegation forbidden | Becomes bounded recursion track with max depth/count/budget and explicit approval. |
| No PR/worktree/workflow/release behavior | Becomes publication, workflow, and release authority gates. |
| Failed Checker review stop | Blocks phase promotion, implementation, invocation, and activation. |
| False readiness claim stop | Requires clear distinction between readiness, implementation, invocation, activation, release readiness, and release execution. |

## Promoted Gated Capabilities

| Capability | Phase 01 decision | Required first gate |
| --- | --- | --- |
| MCP | `gated-in-scope` | Connector policy and network/data exposure approval. |
| Embeddings | `gated-in-scope` | Indexing policy and data classification. |
| Vector DB | `gated-in-scope` | Vector store posture, retention/deletion policy, and audit. |
| Remote retrieval | `gated-in-scope` | Source authority, connector policy, and network approval. |
| Remote services | `gated-in-scope` | Connector policy and service risk review. |
| External APIs | `gated-in-scope` | API connector approval, rate/budget/timeout limits, audit. |
| Enterprise workflow infrastructure | `gated-in-scope` | Workflow governance approval before mutation. |
| Multi-repo scale infrastructure | `gated-in-scope` | Repository allowlist and cross-repo authority model. |
| Deployment readiness | `gated-in-scope` | Release readiness model and rollback evidence. |
| Production/native release readiness | `gated-in-scope` | Final certification and release approval before execution. |
| Secrets access through a broker | `gated-in-scope` | Broker contract, redaction, least privilege, audit, revocation. |
| Knowledge update loop | `gated-in-scope` | Memory integrity, source evidence, review, supersession. |
| Developer agents | `gated-in-scope` | Proposal-first mode, exact local-write approval before mutation. |
| Creator agents | `gated-in-scope` | Proposal-first mode, copyright/privacy/scope review before artifact writes. |
| Broad subagent execution layer | `gated-in-scope` | Registry, capability map, permission model, output contracts, audit. |
| Main-agent-created subagents | `gated-in-scope` | Registry admission, owner, lifecycle, review, and audit. |
| Bounded recursive subagent creation | `gated-in-scope` | Max depth/count/budget, parent-child audit, permission inheritance. |
| Autonomous SDLC loop v1 | `gated-in-scope` | Loop contract, max steps/writes/agents, stop-condition rehearsal. |

## Initial Hard Boundaries

- No unbounded autonomy.
- No unbounded recursive agents.
- No raw secrets in logs, generated artifacts, memory, audit records, or reports.
- No uncontrolled external API, remote service, remote retrieval, or MCP access.
- No connector use without connector policy.
- No embeddings or vector DB indexing without indexing policy and data classification.
- No secret access without an approved broker.
- No private or production data access without explicit data approval.
- No production/native release execution without release approval.
- No deployment, publication, merge, protected-branch action, tag, or GitHub Release creation without repository release-policy gates.
- No destructive multi-repo writes without approval.
- No automatic PR behavior in Phase 01.
- No loosening of Epic 5 stop conditions without explicit approval.

## Immediate Next Implementation Sequence

1. Autonomy Constitution and Authority Model.
2. Broad Subagent Execution Layer.
3. Developer and Creator Agents v1.
4. Checker Gate A - Autonomy and Subagent Authority Audit.
5. Knowledge Update Loop.

## Warnings

| Warning | Impact | Handling |
| --- | --- | --- |
| Epic 5 certification was with warnings. | Future execution blockers remain active. | Treat warnings as Epic 6 gates. |
| Epic 6 promotes previously forbidden capabilities. | Higher risk of over-authorizing autonomy. | Require authority levels, approval gates, audit logs, stop conditions, rollback/disable paths. |
| No active connector, indexing, secret broker, or runtime subagent approval exists. | High-risk tracks cannot execute yet. | Build policy and approval records before use. |
| Phase 01 writes guardrail/start artifacts only. | No dangerous capability is active yet. | Proceed to Phase 02 authority model. |

## Phase 01 Status

`PHASE 01 AGGRESSIVE AUTONOMY START READY WITH WARNINGS`
