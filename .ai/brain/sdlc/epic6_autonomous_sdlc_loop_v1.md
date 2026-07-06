# Epic 6 Autonomous SDLC Loop v1

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-autonomous-sdlc-loop-v1` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the bounded Epic 6 Autonomous SDLC Loop v1 model. This artifact does not activate a runner, schedule, background process, automatic PR behavior, deployment, release, merge, or GitHub Release creation. |
| domain | AI Brain autonomous SDLC |
| epic | `epic-6` |
| phase | `phase-10-autonomous-sdlc-loop-v1` |
| prompt_id | `MIP-E6-PHASE10-AUTONOMOUS-SDLC-LOOP-V1-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Autonomous SDLC Loop v1 connects Epic 6 authority levels, subagent orchestration, retrieval memory, knowledge update, validation, repair, review, PR preparation, and release readiness into one bounded lifecycle.

The loop is aggressive but governed. It may plan, propose, write approved local artifacts/source changes, run approved local validation, diagnose failures, perform bounded repairs, prepare review packets, and prepare PR/release readiness packets. It must pause for approval before dangerous actions.

## Final Status

`PHASE 10 AUTONOMOUS SDLC LOOP READY WITH WARNINGS`

Warnings:

- `.ai/brain/agent_harness/validation/epic6_checker_gate_b_retrieval_mcp_api_secrets_report.md` exists and passes with warnings; no named capability-lane approval records exist for live retrieval, MCP/API, remote service, database, or secrets behavior.
- `.ai/brain/security/epic6_secrets_access_broker.md` and `.ai/brain/security/epic6_secret_scope_policy.md` exist as local governance contracts only; no broker runtime, scoped secret grant, or release-secret approval exists.

These warnings do not block local SDLC loop model and schema scaffolding. They block active MCP/API/remote-service use, secret-capable loop steps, remote-assisted mode, multi-repo write behavior, PR/update behavior, deployment, release, merge, publication, and GitHub Release creation unless later authority and approval records satisfy the relevant gates.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | inspected | Defines Autonomous SDLC Loop as Epic 6 track. |
| `.ai/brain/agent_harness/validation/epic6_checker_gate_a_autonomy_subagent_authority_report.md` | inspected | Gate A passed with warnings. |
| `.ai/brain/agent_harness/validation/epic6_checker_gate_b_retrieval_mcp_api_secrets_report.md` | inspected | Passed with warnings; activation remains blocked without named capability-lane approvals. |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | inspected | Defines authority and non-self-authorization principles. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | inspected | Defines `L0` through `L12`. |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | inspected | Defines bounded recursion. |
| `.ai/brain/agent_harness/autonomy/epic6_stop_and_kill_switch_model.md` | inspected | Defines stop, downgrade, and kill-switch behavior. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_execution_layer.md` | inspected | Defines subagent routing, factory, audit, and merge model. |
| `.ai/brain/agent_harness/subagents/epic6_developer_agents_v1.md` | inspected | Defines Developer Agent controls. |
| `.ai/brain/agent_harness/subagents/epic6_creator_agents_v1.md` | inspected | Defines Creator Agent controls. |
| `.ai/brain/agent_harness/subagents/epic6_agent_output_contracts.md` | inspected | Defines output contracts. |
| `.ai/brain/knowledge/epic6_knowledge_update_loop.md` | inspected | Defines knowledge update flow. |
| `.ai/brain/retrieval/epic6_retrieval_policy.md` | inspected | Defines retrieval query/result governance. |
| `.ai/brain/integrations/epic6_mcp_gateway.md` | inspected | Defines MCP gateway policy; no MCP use is authorized by this phase. |
| `.ai/brain/integrations/epic6_external_api_gateway.md` | inspected | Defines external API gateway policy; no API use is authorized by this phase. |
| `.ai/brain/security/epic6_secrets_access_broker.md` | inspected | Defines broker contract; actual secret use remains blocked without `L8` approval, scoped grant, runtime isolation, and audit. |
| `.ai/brain/security/epic6_secret_scope_policy.md` | inspected | Defines secret scope policy; no secret material or runtime grant is authorized. |
| `.ai/brain/enterprise/epic6_multi_repo_orchestration.md` | inspected | Defines multi-repo orchestration; no multi-repo writes are authorized by this phase. |
| `.ai/brain/enterprise/epic6_enterprise_workflow_infra.md` | inspected | Defines enterprise workflow states and audit model. |
| `.ai/brain/enterprise/epic6_repo_registry.md` | inspected | Defines repository registry requirements and current repo entry. |
| `.ai/brain/enterprise/epic6_multi_repo_stop_conditions.md` | inspected | Defines multi-repo stop conditions inherited by the loop. |

## Loop Definition

Autonomous SDLC Loop v1 is a bounded main-agent-controlled lifecycle:

1. Discover local context.
2. Classify task type, complexity, risk, uncertainty, validation needs, and authority.
3. Plan work and decide whether specialist subagents are useful.
4. Gather approved context through direct local source inspection and, when later approved, retrieval memory.
5. Propose implementation.
6. Apply gated local writes only with exact authority and path scope.
7. Run approved local validation.
8. Diagnose failures.
9. Repair within max iterations.
10. Update tests/docs/knowledge when required.
11. Produce review, PR preparation, and release readiness packets without publishing or releasing.

## Loop Stages

| Stage | Purpose | Default authority | Output |
| --- | --- | --- | --- |
| Intake | Capture user request, active epic, phase, mode, constraints, and forbidden scope. | `L0` | Task intake summary. |
| Task classification | Classify type, complexity, risk, domains, uncertainty, validation needs, and review needs. | `L1` | Classification result. |
| Authority check | Determine max authority and approval needs. | `L1` | Authority decision or stop. |
| Retrieval/context gathering | Inspect local sources; later approved retrieval may aid source discovery. | `L0-L1`; retrieval use gated separately | Source list and context notes. |
| Subagent planning | Recommend/select subagents under registry and capability map. | `L1` by default | Delegation plan. |
| Child-agent creation if needed | Create only task-specific profile proposals unless invocation is approved. | `L1-L2` artifact only by default | Child request/proposal. |
| Implementation planning | Define exact files, rollback, tests, risks, and stop conditions. | `L1` | Implementation plan. |
| Local change proposal | Draft patch/proposal before writes. | `L1-L2` | Patch or artifact proposal. |
| Gated local write | Write only approved local paths. | `L2` artifacts; `L3` source/test/docs | Diff. |
| Validation command selection | Select smallest sufficient local checks. | `L1`; run at `L4` | Validation plan. |
| Local validation | Run approved local checks. | `L4` | Command evidence. |
| Failure diagnosis | Identify likely cause without hiding failures. | `L1-L2` | Diagnosis. |
| Bounded repair loop | Apply limited repairs with approval and rerun checks. | `L3-L4` when approved | Repair iteration record. |
| Docs/test update | Add required tests/docs without weakening gates. | `L3` when approved | Updated files and evidence. |
| Knowledge update proposal | Draft memory/knowledge update from stable evidence. | `L1-L2` | Knowledge proposal or write. |
| Risk review | Evaluate safety, scope, security, release, and governance risks. | `L1-L2` | Risk notes. |
| Checker review | Require Checker where gate-sensitive. | `L1-L2` | Checker packet/request. |
| Review packet generation | Produce auditable packet for local review. | `L2` | Review packet. |
| PR preparation packet | Prepare PR evidence without creating/updating PR by default. | `L2`; PR creation is `L10` | PR prep packet. |
| Release readiness packet | Prepare readiness evidence without release execution. | `L2-L11` depending action | Release readiness packet. |

## Loop Modes

| Mode | Meaning | Default authority ceiling |
| --- | --- | --- |
| `plan-only` | Inspect, classify, and plan. | `L1` |
| `dry-run` | Simulate loop decisions and produce report-only output. | `L2` |
| `local-proposal` | Produce patch/artifact proposals without applying source changes. | `L2` |
| `local-write` | Apply approved local artifact/source/test/docs writes. | `L2-L3` |
| `local-validate-repair` | Run approved local validation and bounded repairs. | `L4` plus approved `L3` writes |
| `remote-assisted` | Use approved remote retrieval/API/MCP connectors. | `L6-L7`, future gated |
| `PR-preparation` | Prepare PR packet, title/body/checklist, no automatic PR by default. | `L2`; PR creation is `L10` |
| `release-candidate-preparation` | Prepare release readiness packet, no production release. | `L11` when later approved |

## Default Epic 6 Target Mode

Default target mode: `local-validate-repair` plus `PR-preparation`.

Default constraints:

- No automatic PR creation.
- No production/native release execution.
- No deployment.
- No merge.
- No GitHub Release creation.
- No secrets access.
- No MCP/API/remote service use unless later connector policy and authority allow it.
- No uncontrolled multi-repo writes.
- No unbounded recursive subagents.

## Repair Limits

| Limit | Default |
| --- | --- |
| Max repair iterations | `2` |
| Max repair iterations with explicit approval | `3` |
| Repair scope | Only files already approved for local write. |
| Stop after repeated failure | Required; do not hide validation failure. |

## Integration Hooks

| System | Phase 10 treatment |
| --- | --- |
| Knowledge Update Loop | Integrated for proposal and approved memory updates after validation and review. |
| Retrieval memory | Integrated as future approved source-discovery aid; direct source inspection remains required. |
| MCP/API gateway | Phase 07 artifacts exist; actual use still requires `L6-L7` connector policy, tool allowlist, data exposure review, audit, and approval. |
| Secrets Broker | Phase 08 broker artifacts exist as governance contracts; actual secret use remains blocked until `L8` broker approval, scoped grant, runtime isolation, redaction, audit, and revocation path exist. |
| Multi-repo infrastructure | Phase 09 artifacts exist; actual writes still require `L9` repository allowlist, per-repo owner approval, audit, rollback, and validation. |

## Acceptance Status

This artifact defines the loop model. It does not activate a loop runner or grant approvals. Any real loop run must produce an audit packet, stop-condition result, validation evidence, and rollback notes.
