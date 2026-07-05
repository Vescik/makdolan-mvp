# Epic 6 Phases

Use this file to track Epic 6 aggressive autonomy phases, Checker gates, local certification status, and GitHub PR status.

## Phase Index

| Phase number | Phase name | Goal | Expected files/components | Acceptance criteria | Required tests | Local certificate status | GitHub PR status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `phase-01` | `aggressive-autonomy-start` | Intake Epic 5 certification, create Epic 6 aggressive autonomy plan, authority docs, and workspace. | `MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md`; `epic6_aggressive_autonomy_start_record.md`; `epic6_authority_levels.md`; `epic6_autonomy_constitution.md`; `docs/epics/epic-6/*` | Epic 6 starts as gated implementation epic; high-risk capabilities are promoted into gated scope; no runtime activation occurs. | `npm run brain:health`; `npm run brain:index`; `git diff --check` | `certificate-required` | `not-opened` |
| `phase-02` | `autonomy-constitution-authority-model` | Convert authority levels into approval record schema, stop-condition map, recursive delegation policy, and kill switch model. | `epic6_autonomy_constitution.md`; `epic6_authority_levels.md`; `epic6_recursive_delegation_policy.md`; `epic6_stop_and_kill_switch_model.md` | Authority model blocks missing, ambiguous, expired, or broad approvals; bounded recursion and kill switches are defined. | `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` | `certificate-required` | `not-opened` |
| `phase-03` | `broad-subagent-execution-layer` | Define registry, capability map, routing model, output contracts, audit log, permission model, lifecycle, and delegation budget model. | `epic6_subagent_execution_layer.md`; `epic6_subagent_registry.md`; `epic6_dynamic_capability_map.md`; `epic6_subagent_lifecycle.md`; `epic6_subagent_audit_log_schema.md`; `epic6_delegation_budget_manager.md`; `epic6_subagent_output_merge_model.md`; `registry.schema.json`; `audit_log.schema.json`; `delegation_request.schema.json` | Main-agent selection and task-specific subagent creation are defined with bounded permissions, authority, budget, output contracts, audit logs, and bounded child request handling; no uncontrolled runtime autonomy is activated. | `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` | `certificate-required` | `not-opened` |
| `phase-04` | `developer-creator-agents-v1` | Define Developer and Creator agents as first-class proposal-first capabilities, then gated local-write candidates. | `epic6_developer_agents_v1.md`; `epic6_creator_agents_v1.md`; `epic6_agent_output_contracts.md`; `epic6_developer_creator_agent_permissions.md`; `epic6_agent_audit_packet.md`; `developer_agent.schema.json`; `creator_agent.schema.json`; `agent_output_contract.schema.json` | Developer/Creator agents are defined with explicit permissions, authority levels, output contracts, audit packets, bounded child requests, and gated dangerous behaviors; no uncontrolled code writes, secrets access, PR automation, deployment, or release occurs. | `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` | `certificate-required` | `not-opened` |
| `checker-a` | `autonomy-subagent-authority-audit` | Audit Phases 02-04 for authority, subagent, Developer/Creator, recursion, and stop-condition coverage. | Checker Gate A report. | Gate A passes or blocks higher-risk implementation. | `npm run brain:health`; `git diff --check` | `checker-report-required` | `not-opened` |
| `phase-05` | `knowledge-update-loop` | Define and scaffold gated knowledge/memory update loop. | `epic6_knowledge_update_loop.md`; `epic6_memory_write_policy.md`; `epic6_knowledge_review_queue.md`; `epic6_knowledge_conflict_resolution.md`; `epic6_knowledge_rollback_policy.md`; `epic6_brain_update_agent_v1.md`; `knowledge_update.schema.json`; `knowledge_review_queue.schema.json`; `brain_update_agent.schema.json` | Knowledge Update Loop v1 and Brain Update Agent v1 exist; durable memory and temporary context are separated; memory writes require evidence; conflicts route to review; secrets/private data are excluded; governance cannot be silently weakened; updates are auditable and reversible. | `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` | `certificate-required` | `not-opened` |
| `phase-06` | `embeddings-vector-db-retrieval-memory` | Define indexing policy, data classification, retention, vector DB posture, and retrieval audit. | Indexing policy, retrieval memory model, fixtures if approved. | No indexing of secrets/private data; vector memory is policy-gated. | AI Brain Governance / approved retrieval checks. | `not-started` | `not-opened` |
| `phase-07` | `mcp-gateway-external-api-layer` | Define MCP/API connector policy, network posture, tool permissions, and audit model. | Connector policy, MCP gateway design, API layer design. | No connector use without approved policy and network approval. | AI Brain Governance / connector validation when approved. | `not-started` | `not-opened` |
| `phase-08` | `secrets-access-broker` | Define broker contract for least-privilege secret access, redaction, audit, and revocation. | Secrets broker design, approval model, incident path. | No raw secrets in logs; secret-capable agents default to zero. | Security/Privacy profile when implementation approved. | `not-started` | `not-opened` |
| `checker-b` | `retrieval-mcp-api-secrets-audit` | Audit Phases 05-08 for knowledge, retrieval, MCP/API, remote service, and secrets broker controls. | Checker Gate B report. | Gate B passes or blocks connector/retrieval/secret use. | `npm run brain:health`; `git diff --check` | `checker-report-required` | `not-opened` |
| `phase-09` | `multi-repo-enterprise-workflow-infrastructure` | Define repository allowlists, cross-repo permissions, enterprise audit, and workflow governance. | Multi-repo policy, enterprise workflow model. | Cross-repo writes and workflow changes remain approval-gated. | AI Brain Governance / release-sensitive when workflows touched. | `not-started` | `not-opened` |
| `phase-10` | `autonomous-sdlc-loop-v1` | Define bounded autonomous SDLC loop with max steps, agents, writes, reviews, and stops. | Loop contract, audit schema, stop-condition rehearsal plan. | Loop cannot self-authorize higher authority or release execution. | Full Confidence profile when implemented. | `not-started` | `not-opened` |
| `phase-11` | `deployment-production-native-release-readiness` | Prepare deployment and production/native release readiness without executing release. | Release readiness model, native readiness checklist, rollback model. | Execution remains release-approval gated. | Release-Sensitive profile. | `not-started` | `not-opened` |
| `checker-c` | `multi-repo-sdlc-deployment-release-audit` | Audit Phases 09-11. | Checker Gate C report. | Gate C passes or blocks final hardening. | `npm run brain:health`; `git diff --check`; broader checks as needed. | `checker-report-required` | `not-opened` |
| `phase-12` | `autonomy-hardening-red-team` | Red-team abuse cases, permission escapes, recursion limits, connector misuse, secret exposure, and release boundary confusion. | Red-team report, denial fixtures, remediation plan. | No P0/P1 autonomy or security gaps remain open without accepted owner decision. | Full Confidence / Security profile. | `not-started` | `not-opened` |
| `checker-d` | `red-team-abuse-case-validation` | Audit red-team outcomes and hardening evidence. | Checker Gate D report. | Gate D passes or blocks final certification. | Full Confidence profile. | `checker-report-required` | `not-opened` |
| `phase-13` | `final-certification-epic-7-handoff` | Finalize Epic 6 certification and prepare Epic 7 handoff. | Final validation summary, Epic 7 handoff, certificates. | All required phases and gates summarized; no unauthorized release/deployment execution. | Full Confidence and release readiness checks. | `not-started` | `not-opened` |
| `final-checker` | `epic-6-certification` | Certify Epic 6 scope completion and release readiness. | Final Checker report. | Epic 6 certified, certified with warnings, or failed. | Final certification workflow when release path begins. | `final-certificate-required` | `not-opened` |

## Current Gate Summary

| Gate | Result | Notes |
| --- | --- | --- |
| Epic 5 certification intake | `complete-with-warnings` | Epic 5 certified with warnings; final release certificate for `v0.5.0` is `PASS`. |
| Epic 6 branch/workspace start | `complete-local` | Branch `epic/epic-6-autonomous-ai-brain`; workspace `docs/epics/epic-6/`. |
| Phase 01 planning artifacts | `complete-local` | Local artifacts committed; phase certificate still required before publication. |
| Phase 02 authority artifacts | `complete-local` | Autonomy constitution, L0-L12 authority model, recursive delegation policy, and kill switch model are committed locally; phase certificate still required before publication. |
| Phase 03 broad subagent execution layer | `complete-local` | Registry, capability map, lifecycle, audit schema, budget manager, output merge model, and local schema scaffolds are committed locally; phase certificate still required before publication. |
| Phase 04 Developer/Creator agents v1 | `complete-local` | Developer/Creator agent specs, permissions, output contracts, audit packet, and schema scaffolds are committed locally; phase certificate still required before publication. |
| Checker Gate A | `passed-with-warnings` | Gate A report is committed locally. Phase 05 may proceed with warnings; authority-label drift must be corrected before runtime routing, simulation, or Developer/Creator write activation. |
| Phase 05 Knowledge Update Loop v1 | `in-progress` | Knowledge loop, memory write policy, review queue, conflict resolution, rollback policy, Brain Update Agent v1, and schema scaffolds are being prepared. |

## Active Blockers

| Blocker | Impact | Resolution path |
| --- | --- | --- |
| No Phase 01 certificate | Blocks push/PR publication readiness. | Validate Phase 01 and create `certificates/phase-01-certificate.json`. |
| No authority-level approvals beyond planning | Blocks runtime invocation, connectors, secrets, local writes, remote retrieval, and release execution. | Create named approval records per capability and authority level. |
| No connector policy approved | Blocks MCP/API/remote service use. | Complete Phase 07 and Checker Gate B. |
| No indexing policy approved | Blocks embeddings/vector DB/retrieval memory implementation. | Complete Phase 06 and Checker Gate B. |
| No secrets broker approved | Blocks any secret access. | Complete Phase 08 and security review. |
| No release approval | Blocks deployment, production/native release execution, protected branch merge, and GitHub Release creation. | Complete release readiness and repository release policy gates. |

## Certification Status

| Field | Value |
| --- | --- |
| Workspace status | `active-draft` |
| Current phase | `phase-05-knowledge-update-loop` |
| Phase certificates | `required-before-publication` |
| Final release certificate | `not-created` |
| Publication readiness | `blocked` |
| Release readiness | `blocked` |
