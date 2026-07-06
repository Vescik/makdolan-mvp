# Epic 6 Subagent Registry

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-subagent-registry` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines Epic 6 registered and task-specific subagent profile requirements. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This registry extends the existing local `subagent_registry.md` for Epic 6. It defines the fields, default roles, permission ceilings, and review gates required before the main agent may select or create subagents under the Broad Subagent Execution Layer.

This registry is not a runtime activation record. A registry entry does not authorize live invocation, automatic delegation, connector use, secrets access, PR behavior, workflow changes, deployment, release, merge, or GitHub Release creation.

## Registry Entry Requirements

Every subagent entry must include:

| Field | Required rule |
| --- | --- |
| Agent ID | Stable lowercase ID. Permanent entries use `agent-*`; task-specific entries use `task-agent-*`. |
| Name | Human-readable role name. |
| Type | One of the registry types below, or a task-specific type created by the factory. |
| Purpose | One or two sentence purpose tied to a task class. |
| Parent agent | `main-agent` for root agents; parent agent ID for child-requested agents. |
| Child delegation allowed | `false` by default; `request-only` only when recursive policy permits. |
| Authority level | Explicit `L0` through `L12` ceiling from Epic 6 authority levels. |
| Allowed tools | Local allowed tool classes; network/remote/secrets are denied unless later approved. |
| Allowed files | Exact paths, directories, or source roots. |
| Forbidden files | `.env*`, secrets, credentials, private/production data, unrelated paths, and protected release/workflow paths unless explicitly approved. |
| Network posture | `none` by default. |
| Secrets posture | `none` by default; secret-capable agents default to zero. |
| Input contract | Source files, diffs, prompts, command outputs, schemas, or approved local context. |
| Output contract | Required sections from `subagent_output_contract.md` and any Epic 6 output schema. |
| Validation requirements | Required checks or review evidence. |
| Audit log path | Local path for audit records. |
| Budget | Agent count, depth, file, command, write, token, and time budget as applicable. |
| Expiry | End of task, phase, approval date, or explicit review date. |
| Stop conditions | Concrete conditions that stop or revoke the subagent. |

## Registry Types

| Type | Default authority ceiling | Purpose | Child delegation | Default output | Required review |
| --- | --- | --- | --- | --- | --- |
| `planner-agent` | `L2-plan-recommend` | Convert source evidence into plans, scope boundaries, and acceptance gates. | `request-only` | Plan with risks, assumptions, files, tests, and stop conditions. | Main-agent review. |
| `architecture-agent` | `L2-plan-recommend` | Analyze architecture, contracts, data flow, and system boundaries. | `request-only` | Architecture findings and options. | Main-agent plus Checker when policy-impacting. |
| `code-review-agent` | `L3-local-artifact-write` for reports, `L4-local-source-write` only with later approval | Review code, docs, diffs, or generated artifacts for correctness and risk. | `request-only` | Findings ordered by severity with evidence. | Checker review before acceptance. |
| `test-qa-agent` | `L5-local-validation` when validation is approved | Recommend or run allowed local validation and report evidence. | `request-only` | Command report with PASS/FAIL/skipped reasons. | Main-agent review. |
| `docs-agent` | `L3-local-artifact-write` | Draft or review documentation artifacts within approved paths. | `request-only` | Docs diff summary and source evidence. | Main-agent review; Maintainer review for governance docs. |
| `risk-governance-agent` | `L3-local-artifact-write` for reports | Review authority, stop conditions, source classification, approvals, and audit evidence. | `request-only` | Blockers, warnings, and governance recommendations. | Checker or Maintainer/Governance review. |
| `release-notes-agent` | `L2-plan-recommend` | Prepare release note drafts without publication or release execution. | `false` | Draft notes and missing-gate warnings. | Release or human review before release use. |
| `ci-triage-agent` | `L2-plan-recommend`; `L5-local-validation` only with approval | Inspect local CI/test failure evidence and propose fixes. | `request-only` | Failure diagnosis and local validation plan. | Main-agent review. |
| `knowledge-update-agent` | `L3-local-artifact-write` | Update memory or knowledge artifacts from stable source evidence. | `request-only` | Memory/knowledge update summary with evidence. | Maintainer/Governance review when durable. |
| `developer-agent` | `L2-plan-recommend` by default; `L4-local-source-write` only with named approval | Propose and, later if approved, implement bounded local source changes. | `request-only` | Patch plan or bounded diff summary. | Checker plus human approval for writes. |
| `creator-agent` | `L2-plan-recommend` by default; `L4-local-source-write` or asset generation only with named approval | Propose or create task-specific artifacts, fixtures, UI/content assets, or scaffolds. | `request-only` | Artifact plan, provenance, and validation notes. | Checker plus human approval for writes/assets. |
| `connector-advisor-agent` | `L2-plan-recommend` | Plan MCP/API/remote connector policy without using remote services. | `false` | Connector policy notes and approval requirements. | Security/Governance review. |
| `connector-operator-agent` | `L6-L7` only with Capability lane approval | Use approved MCP/API/retrieval connectors for a named task under exact tool, data, audit, and stop-condition scope. | `false` | Connector audit packet, redaction notes, and output summary. | Security/Governance and Checker review. |
| `db-operator-agent` | `L6` local/dev/test by default; higher with production/private approval | Use approved local/dev/test database reads or approved bounded writes under exact DB lane scope. | `false` | DB access audit packet, query purpose, scope summary, and rollback notes. | Data/Governance and Checker review. |
| `secrets-broker-advisor-agent` | `L2-plan-recommend` | Plan secret broker access controls without reading secrets. | `false` | Secret-access risk and broker design notes. | Security review. |
| `release-readiness-agent` | `L2-plan-recommend` | Review release/deployment readiness gates without executing release actions. | `false` | Missing gates, rollback notes, readiness warnings. | Release/human review. |

## Permanent Versus Task-Specific Profiles

| Profile class | Lifecycle | Admission rule |
| --- | --- | --- |
| Permanent registry entry | Durable until superseded or revoked. | Requires governance change to this registry, schema compatibility, review, and validation. |
| Task-specific subagent | Expires at task or phase boundary. | Created by Subagent Factory only after real capability gap, complete fields, budget check, and review. |
| Child-requested subagent | Expires with parent task or earlier. | Requires parent request, main-agent approval, recursive policy fit, and budget reservation. |

## Default Permission Posture

| Permission | Default |
| --- | --- |
| File reads | Only approved local source or evidence paths. |
| File writes | Denied unless authority and approval allow exact paths. |
| Network | Denied unless a capability lane approval authorizes exact connector/API/DB/retrieval use. |
| MCP | Denied unless a capability lane approval authorizes exact MCP server and tool. |
| External APIs | Denied unless a capability lane approval authorizes exact API/remote service. |
| Databases | Denied unless a capability lane approval authorizes exact database target and read/write posture. |
| Embeddings/vector DB/remote retrieval | Denied unless a capability lane approval authorizes exact retrieval/index scope. |
| Secrets | Denied unless a secret broker lane approval exists; direct secret reads remain forbidden. |
| Private/production data | Denied. |
| PR/worktree/workflow behavior | Denied. |
| Deployment/release/publication/merge/GitHub Release | Denied. |
| Recursive child creation | Direct creation denied; request-only under policy. |

## Selection Rules

The main agent must choose the lowest-risk profile that can satisfy the task. Selection must consider:

- Current phase and mode.
- Maximum allowed authority.
- Required approvals.
- Required source files.
- Data exposure.
- File write scope.
- Network/secrets posture.
- Output contract and review requirement.
- Child delegation budget.
- Expiry and rollback/disable path.

If no registered profile fits, the main agent may create a task-specific proposal through the Subagent Factory. It must not widen an existing profile just for convenience.

## Registry Stop Conditions

Stop and reject selection when:

- Required fields are missing.
- The requested profile exceeds the active authority ceiling.
- Approval is missing, broad, ambiguous, expired, or fake.
- The request requires forbidden Phase 03 capabilities.
- File scope includes secrets, private/production data, unrelated paths, or protected workflow/release paths without later explicit approval.
- Child delegation exceeds depth, count, budget, or authority inheritance limits.
- The profile attempts to self-authorize, self-certify, publish, release, merge, or activate runtime autonomy.
- Capability lane approval is missing for connector, database, retrieval, secrets, multi-repo, PR, deployment, or release behavior.
