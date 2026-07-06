# Epic 6 Multi-Repo Orchestration

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-multi-repo-orchestration` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the gated multi-repo orchestration model for Epic 6 Phase 09. This artifact does not authorize remote repository access or cross-repo writes. |
| domain | AI Brain enterprise workflow |
| epic | `epic-6` |
| phase | `phase-09-multi-repo-enterprise-workflow-infrastructure` |
| prompt_id | `MIP-E6-PHASE09-MULTI-REPO-ENTERPRISE-WORKFLOW-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Final Status

`PHASE 09 MULTI-REPO ENTERPRISE WORKFLOW READY WITH WARNINGS`

Warnings:

- `.ai/brain/agent_harness/validation/epic6_checker_gate_b_retrieval_mcp_api_secrets_report.md` was not present during source inspection.
- `.ai/brain/security/epic6_secrets_access_broker.md` was not present during source inspection.
- `.ai/brain/security/epic6_secret_scope_policy.md` was not present during source inspection.

These warnings do not block local model and schema scaffolding. They block activation, connector use, secret use, remote repo access, cross-repo writes, PR updates, CI/CD changes, deployment, and release behavior.

## Source Files Inspected

| Source | Result | Use |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E6_PLANNING_AUTONOMOUS_AI_BRAIN_EXPANSION.md` | `present` | Epic 6 scope and Track H multi-repo enterprise baseline. |
| `.ai/brain/agent_harness/validation/epic6_checker_gate_a_autonomy_subagent_authority_report.md` | `present` | Gate A authority and subagent warnings. |
| `.ai/brain/agent_harness/validation/epic6_checker_gate_b_retrieval_mcp_api_secrets_report.md` | `missing` | Activation blocker for connector, retrieval, MCP/API, and secrets-dependent work. |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | `present` | Authority, audit, approval, and stop principles. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | `present` | `L9` multi-repo, `L10` PR, `L11-L12` release boundaries. |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | `present` | Child delegation limits and inheritance rules. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_execution_layer.md` | `present` | Main-agent delegation flow and hallucinated-authority handling. |
| `.ai/brain/agent_harness/subagents/epic6_developer_agents_v1.md` | `present` | Developer agent write boundaries. |
| `.ai/brain/agent_harness/subagents/epic6_creator_agents_v1.md` | `present` | Creator agent artifact boundaries. |
| `.ai/brain/integrations/epic6_external_api_gateway.md` | `present` | Remote API gating and data exposure model. |
| `.ai/brain/integrations/epic6_remote_service_policy.md` | `present` | Remote service and confused-deputy safeguards. |
| `.ai/brain/integrations/epic6_connector_registry.md` | `present` | Connector types and non-authorization rules. |
| `.ai/brain/security/epic6_secrets_access_broker.md` | `missing` | Secret-capable behavior remains blocked. |
| `.ai/brain/security/epic6_secret_scope_policy.md` | `missing` | Secret scope policy remains blocked. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `present` | Stop-condition baseline inherited into Phase 09. |

## Purpose

Multi-repo orchestration lets AI Brain reason across repositories, owners, dependencies, policies, approvals, and workflow states. It separates cross-repo reasoning from cross-repo mutation.

Cross-repo dependency reasoning is allowed only as local planning and governance scaffolding unless a named `L9` approval exists for each repository, path, owner, agent, operation, audit path, rollback path, and validation plan.

## Orchestration Model

| Layer | Responsibility | Activation boundary |
| --- | --- | --- |
| Repository registry | Defines repo identity, owners, sensitivity, authority, and policy posture. | Registry entries do not authorize reads or writes. |
| Workspace map | Defines local paths, linked repos, remote references, dependency direction, integration points, and ownership boundaries. | Remote references are descriptive until connector approval exists. |
| Cross-repo dependency model | Records dependency reasoning, coupling, break risk, validation needs, and owner review. | Dependency reasoning does not imply write permission. |
| Enterprise workflow model | Defines task states, approvals, review gates, audit events, and rollback states. | Workflow state cannot bypass branch, PR, release, or human gates. |
| Organization policy model | Defines owner, approval, sensitivity, role, and policy precedence. | Policy model is not an approval record. |
| Audit log model | Captures multi-repo decisions and actions without secrets. | Missing audit blocks capability use. |
| Stop-condition model | Fails closed on wrong repo, unapproved write, secret spread, or release gate bypass. | Stop conditions override plans and subagent output. |

## Cross-Repo Task Routing

1. Classify the task as read-only reasoning, local artifact scaffolding, cross-repo planning, proposed local writes, approved multi-repo coordination, PR/update, or release/deployment.
2. Resolve affected repositories through `epic6_repo_registry.md` and `epic6_workspace_map.md`.
3. Identify owners, maintainers, sensitivity class, default authority, allowed agents, and write policy for each repository.
4. Build the dependency path from `epic6_cross_repo_dependency_model.md`.
5. Check required capability lanes:
   - `multi-repo` for `L9` write coordination.
   - `PR/update` for `L10` PR creation or update.
   - `deployment-release` for `L11-L12`.
   - `secrets-broker` for any secret-dependent operation.
6. Deny the route when any repository, path, owner, approval, audit path, rollback path, or validation plan is missing.

## Approval Chain

Cross-repo coordination requires:

- Task or phase ID.
- Repository allowlist.
- Per-repo owner approval.
- Per-path write scope.
- Authority level, with `L9` minimum for multi-repo write coordination.
- Agent allowlist.
- Required reviewers.
- Data classification and secret posture.
- Validation command list for each repo.
- Audit log path.
- Rollback or disable path.
- Expiration or review date.

Broad approval is invalid. Read permission is not write permission. Dependency reasoning is not write permission. PR readiness is not merge or release permission.

## Delegation Decision

| Field | Decision |
| --- | --- |
| Task classification | Epic 6 governance/infrastructure phase; local artifact scaffolding. |
| Risk | High governance impact; low runtime risk while non-authorization boundaries hold. |
| Subagent need status | Recommended for review/verification only; not required for writing. |
| Candidate subagents | `risk_governance`, `docs_agent`, `verifier`, `knowledge_update`. |
| Selected subagents | None invoked by this artifact; main agent owns integration. |
| Rejected subagents | Connector, database, PR, deployment, and release agents. |
| Capability lanes | `multi-repo` modeled but not used; `secrets-broker`, `PR/update`, `deployment-release`, `MCP`, `external-api`, `database`, and `retrieval` blocked or deferred. |
| Authority | `L2` for local artifact writes, `L4` for local validation; no `L9+` activation. |
| Invocation mode | Manual local implementation and validation only. |
| Child subagents | Not allowed for this phase implementation; depth `0`. |
| Audit path | `.ai/brain/enterprise/*` and final implementation summary. |
| Stop conditions | Missing approval, cross-repo write request, remote access request, secret request, CI/CD change, PR/release action, source conflict, failed validation. |
| Reviewer requirement | Checker/Governance review required before publication or activation readiness. |

## Rollback And Disable

Disable Phase 09 orchestration by:

1. Marking repository registry entries disabled or placeholder.
2. Revoking the `multi-repo` capability-lane approval record if one later exists.
3. Removing affected agents from allowed-agent lists.
4. Preserving non-secret audit evidence.
5. Superseding unsafe workflow, dependency, or policy artifacts.
6. Re-running AI Brain governance validation.

## Non-Authorization

This artifact does not create branches, worktrees, PRs, merges, releases, deployments, remote repo connections, external API calls, MCP calls, database access, secret access, CI/CD workflow changes, or cross-repo writes.
