# Epic 6 Discovery Intake Classification Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-discovery-intake-classification-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the lightweight classification model that runs before every Discover to Plan transition and feeds the mandatory Subagent Need Assessment. This artifact does not activate uncontrolled runtime behavior or authorize invocation by itself. |
| domain | AI Brain autonomy and discovery workflow |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-DISCOVERY-INTAKE-CLASSIFICATION-001` |
| build_loop_mode | `brain-policy-and-classification-model` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This model classifies every task before planning so the Codex main agent can decide whether subagents are unnecessary, recommended, required, blocked by authority, or whether task-specific/child subagents should be considered.

Classification is mandatory for every Discover to Plan transition. It does not depend on the user explicitly requesting subagents.

This model is policy and schema scaffolding only. It does not invoke subagents, create runtime behavior, access secrets, inspect private/production data, deploy, release, publish, merge, create GitHub Releases, create PRs, use MCP, call external APIs, use remote services, use embeddings, use vector DB, or use remote retrieval.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_to_plan_subagent_reasoning_policy.md` | inspected | Defines mandatory D2P Subagent Need Assessment and decision outputs. |
| `.ai/brain/agent_harness/autonomy/epic6_autonomy_constitution.md` | inspected | Defines main-agent authority and mandatory D2P assessment duty. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | inspected | Defines `L0` through `L12`, approval gates, and deny rules. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_execution_layer.md` | inspected | Defines delegation flow, registry lookup, Subagent Factory, budget, audit, and merge model. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_registry.md` | inspected | Defines registered/task-specific subagent profiles and default denial posture. |
| `.ai/brain/agent_harness/subagents/epic6_dynamic_capability_map.md` | inspected | Defines domain-to-subagent mapping, trigger rules, prohibited triggers, and assessment outputs. |
| `.ai/brain/agent_harness/subagents/epic6_developer_agents_v1.md` | inspected | Defines Developer Agent proposal-first and local-write-gated behavior. |
| `.ai/brain/agent_harness/subagents/epic6_creator_agents_v1.md` | inspected | Defines Creator Agent proposal-first and artifact-gated behavior. |
| `.ai/brain/agent_harness/subagents/epic6_agent_output_contracts.md` | inspected | Defines required output contract fields, child request output, and failure cases. |

## Classification Timing

The main agent must classify the task:

1. During Discover, after initial source/context inspection.
2. Before Plan finalization.
3. Again before implementation if new evidence changes scope, risk, uncertainty, or validation needs.
4. Before an Autonomous SDLC Loop run if loop execution is being considered.

The classification must be lightweight enough to run on every task. It should be a compact structured decision, not a long report, unless risk requires explanation.

## Classification Dimensions

| Dimension | Values or format | Purpose |
| --- | --- | --- |
| Task type | One or more values from the task type list. | Identifies primary work category. |
| Task complexity | `trivial`, `simple`, `moderate`, `complex`, `high-risk-complex`. | Determines planning and delegation burden. |
| Risk level | `low`, `medium`, `high`, `critical`. | Drives review, stop, and authority gates. |
| Affected domains | Free-form list mapped to capability map domains. | Finds specialist subagent fit. |
| Required expertise | Free-form list such as architecture, QA, governance, docs, security, release. | Identifies specialist value. |
| File scope | `none`, `single-file`, `few-files`, `multi-file`, `cross-module`, `unknown`. | Estimates implementation and review scope. |
| Repo scope | `single-repo`, `multi-repo`, `unknown`. | Detects `L9` or blocked multi-repo needs. |
| Uncertainty level | `low`, `medium`, `high`. | Drives discovery depth and review. |
| Validation needs | `none`, `docs-only`, `brain-health`, `targeted`, `full-confidence`, `release-sensitive`, `security-sensitive`. | Maps to validation planning. |
| Security sensitivity | `none`, `low`, `medium`, `high`, `critical`. | Detects secret/private/security gates. |
| Release/deployment relevance | `none`, `release-notes`, `readiness`, `deployment`, `production-native-release`. | Keeps release execution gated. |
| Cross-functional impact | `none`, `low`, `medium`, `high`. | Detects architecture/product/release/governance coupling. |
| Need for independent review | `none`, `recommended`, `required`. | Drives subagent/reviewer requirement. |

## Task Types

| Type | Definition | Typical subagent consideration |
| --- | --- | --- |
| `question` | User asks for explanation or local fact without changes. | Usually no subagents unless high-risk or source conflict. |
| `planning` | User requests a plan, phase design, or governance direction. | Planner or governance agent may be recommended. |
| `architecture` | System boundaries, contracts, data flow, or platform choices. | Architecture agent recommended for moderate+ scope. |
| `implementation` | Code, docs, script, or artifact changes. | Developer/Docs/Governance agents considered by domain. |
| `refactor` | Behavior-preserving structure change. | Refactor/architecture/test review often recommended. |
| `test` | Test creation, coverage, validation, QA, failure reproduction. | Test/QA agent recommended for non-trivial work. |
| `documentation` | Docs, memory, handoff, release notes, guides. | Docs or knowledge update agent when durable. |
| `debugging` | Failure diagnosis and repair. | CI triage, QA, Developer agent depending risk. |
| `release` | Release notes, readiness, certificates, release gates. | Release readiness/governance agent recommended or required. |
| `deployment` | Deployment path or production/native release work. | Release/security review required; execution remains gated. |
| `security` | Secrets, auth, privacy, permissions, sensitive data. | Security/governance review required. |
| `multi-repo` | Cross-repository planning or writes. | Multi-repo authority required; currently blocked unless approved. |
| `AI brain update` | AI Brain policy, memory, index, governance artifacts. | Governance/knowledge/checker-style review recommended. |
| `workflow/process` | CI, scripts, gates, branch policy, release workflow. | Governance, QA, and release review often required. |

## Complexity Model

| Complexity | Indicators | Default subagent posture |
| --- | --- | --- |
| `trivial` | Answer or tiny local artifact change with clear source and low risk. | `no-subagents-needed` unless security/release/governance sensitive. |
| `simple` | One narrow domain, known files, low uncertainty, standard validation. | Usually no subagents; optional recommendation if independent review helps. |
| `moderate` | Multiple files, moderate validation, non-trivial domain reasoning, some uncertainty. | Subagents recommended when specialist review reduces risk. |
| `complex` | Multiple domains, broad file scope, architecture/governance coupling, high validation burden. | Subagents recommended; required if independent review is a gate. |
| `high-risk-complex` | Security/release/deployment/multi-repo/destructive/high-authority work or critical uncertainty. | Subagents or human/Checker review required; invocation may be blocked by authority. |

## Risk Model

| Risk | Indicators | Required handling |
| --- | --- | --- |
| `low` | Local, reversible, no source/runtime/security/release impact. | Main-agent handling normally sufficient. |
| `medium` | Multi-file docs/artifacts, moderate validation, mild governance or product impact. | Consider subagent recommendation and targeted validation. |
| `high` | Source/test/script changes, governance/authority changes, release-sensitive preparation, significant uncertainty. | Independent review recommended or required; explicit validation plan. |
| `critical` | Secrets, private/production data, deployment, release execution, PR automation, multi-repo writes, destructive actions, authority escalation. | Stop or require explicit approval/security/release review; no invocation by assumption. |

## Uncertainty Model

| Uncertainty | Indicators | Required handling |
| --- | --- | --- |
| `low` | Sources are known, task scope is clear, validation path is obvious. | Classification can be compact. |
| `medium` | Some source ambiguity, affected files uncertain, validation tradeoff exists. | Add assumptions and consider specialist review. |
| `high` | Missing source-of-truth, conflicting artifacts, unclear approval, unknown blast radius. | Route to review or block implementation until clarified. |

## Discovery Outputs

Every classification produces:

- Task classification.
- Recommended autonomy level.
- Candidate subagent types.
- Subagent decision: unnecessary, recommended, required, task-specific recommended, child allowed, or blocked by authority.
- Whether child subagents may be considered.
- Whether authority escalation is needed.
- Validation needs.
- Review needs.
- Stop conditions checked.
- Audit reference.

## Recommended Autonomy Level Mapping

| Classification result | Recommended autonomy ceiling |
| --- | --- |
| Question/trivial/low risk | `L0-observe-read` or `L1-plan-recommend`. |
| Planning/docs/governance artifact | `L1-plan-recommend` or `L2-local-artifact-write`. |
| Local source/test/docs implementation | `L3-local-source-test-docs-write` only with exact approval. |
| Local validation | `L4-local-validation-execution` through approved validation plan. |
| Local bounded SDLC loop | `L5-local-autonomous-SDLC-loop` only with loop approval. |
| Remote/API/MCP/secrets/multi-repo/PR/release | `L6-L12` only under the specific later policy and approval. |

## Trigger Rules For Subagent Assessment

Classification always triggers a Subagent Need Assessment. The assessment must be explicit, even for trivial tasks.

The classification should push toward `subagents-recommended` or `subagents-required` when any of these are true:

- Complexity is `moderate`, `complex`, or `high-risk-complex`.
- Risk is `high` or `critical`.
- Uncertainty is `high`.
- Required expertise spans more than one domain.
- File scope is `multi-file`, `cross-module`, or `unknown`.
- Validation need is `full-confidence`, `release-sensitive`, or `security-sensitive`.
- Security sensitivity is `medium` or higher.
- Release/deployment relevance is not `none`.
- Cross-functional impact is `medium` or `high`.
- Independent review is `recommended` or `required`.
- A real registry/capability-map match exists and would reduce risk.

The classification should produce `delegation-blocked-by-authority` when subagents would help but the required authority, approval, registry entry, capability-map fit, budget, or review gate is missing.

## Stop Conditions

Stop or downgrade to recommendation-only when classification detects:

- Secrets, private data, production data, `.env*`, credentials, auth headers, or payment data.
- MCP, external APIs, remote services, embeddings, vector DB, or remote retrieval need without approval.
- PR creation/update, deployment, release, merge, publication, GitHub Release, workflow mutation, or destructive action without approval.
- Multi-repo write need without `L9` repository policy and approval.
- Child subagent request exceeding recursive policy.
- Missing registry/capability-map fit for a required subagent.
- Source-of-truth conflict or approval ambiguity.

## Non-Authorization

This model classifies tasks and feeds subagent reasoning. It does not authorize actual subagent invocation, runtime automation, autonomous loop execution, local writes, validation execution, network, secrets, remote tools, PR behavior, deployment, release, merge, publication, or GitHub Release creation.
