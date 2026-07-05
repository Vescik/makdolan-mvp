# Epic 6 Subagent Need Assessment Matrix

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-subagent-need-assessment-matrix` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the mandatory Discover to Plan subagent need assessment matrix. This artifact does not activate runtime delegation or authorize invocation by itself. |
| domain | AI Brain autonomy and subagent routing |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-SUBAGENT-NEED-ASSESSMENT-001` |
| build_loop_mode | `delegation-heuristics-and-assessment-model` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This matrix converts Discovery Intake Classification into a required Subagent Need Assessment before Plan finalization.

The assessment must run for every Discover to Plan transition. It may conclude that no subagents are needed, but the conclusion must be explicit, justified, and auditable.

This matrix is an assessment model only. It does not invoke subagents, activate uncontrolled runtime behavior, access secrets, access private/production data, deploy, release, publish, merge, create GitHub Releases, create automatic PR behavior, use MCP, call external APIs, use remote services, use embeddings, use vector DB, or use remote retrieval.

## Source Files Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_to_plan_subagent_reasoning_policy.md` | inspected | Requires Subagent Need Assessment for every Discover to Plan transition. |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_intake_classification_model.md` | inspected | Provides classification dimensions, trigger rules, and subagent decision context. |
| `.ai/brain/agent_harness/autonomy/epic6_discovery_classification_output_contract.md` | inspected | Provides upstream classification output fields. |
| `.ai/brain/agent_harness/autonomy/epic6_authority_levels.md` | inspected | Defines `L0` through `L12`, approvals, deny rules, and authority blockers. |
| `.ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md` | inspected | Defines child delegation limits, inheritance, and stop conditions. |
| `.ai/brain/agent_harness/subagents/epic6_subagent_registry.md` | inspected | Defines registered subagent types, registry requirements, and default denial posture. |
| `.ai/brain/agent_harness/subagents/epic6_dynamic_capability_map.md` | inspected | Maps task domains to preferred subagent types and prohibited triggers. |
| `.ai/brain/agent_harness/subagents/epic6_developer_agents_v1.md` | inspected | Defines Developer Agent proposal-first behavior and local-write gating. |
| `.ai/brain/agent_harness/subagents/epic6_creator_agents_v1.md` | inspected | Defines Creator Agent proposal-first behavior, task-specific artifacts, and child-request limits. |
| `.ai/brain/agent_harness/subagents/epic6_agent_output_contracts.md` | inspected | Defines required subagent output and child request contracts. |

## Mandatory Timing

The main agent must run this assessment:

1. During Discover after initial classification.
2. Before Plan finalization.
3. Before implementation if new evidence changes complexity, risk, uncertainty, validation needs, or file/repo scope.
4. Before any autonomous SDLC loop run.

## Assessment Statuses

| Status | Meaning | Allowed next step |
| --- | --- | --- |
| `not-needed` | The main agent can proceed directly with acceptable risk. | Continue planning and record rationale. |
| `optional` | A subagent could help, but direct main-agent handling is still lower overhead and safe. | Continue directly or record optional delegation. |
| `recommended` | A subagent would materially reduce risk, improve coverage, or improve expertise fit. | Prepare delegation recommendation or inactive plan subject to authority. |
| `required` | A subagent or equivalent independent specialist review is required before safe progression. | Stop or defer until authority, registry, review, and approval path permit. |
| `blocked-by-authority` | Subagent use is recommended or required, but authority, approval, budget, review, or recursive limits block it. | Record blocker; do not invoke. |
| `blocked-by-missing-registry-capability` | A needed agent type, registry entry, or capability-map fit is missing or stale. | Recommend task-specific profile proposal or defer. |
| `blocked-by-risk` | Risk is too high to proceed with current information, controls, or approval state. | Stop and require risk, governance, security, release, or human review. |

## Recommendation Triggers

The assessment should move from `not-needed` or `optional` toward `recommended` when any of these are true:

- Task complexity is `moderate` or higher.
- Uncertainty is `high`.
- The task is security-sensitive.
- The task has release/deployment relevance.
- The task affects multiple files.
- The task has multi-repo impact.
- The task requires an architecture decision.
- The task includes implementation with tests.
- Debugging has an unknown root cause.
- A refactor affects behavior.
- Documentation and code must stay synchronized.
- Validation is required.
- Requirements conflict.
- Independent review is needed.
- The task updates AI Brain or governance artifacts.

## Required-Subagent Triggers

The assessment should move to `required`, `blocked-by-authority`, or `blocked-by-risk` when any of these are true:

- Risk is `high` or `critical`.
- Secrets or security are relevant.
- Deployment or release is relevant.
- Multi-repo write planning is involved.
- Production/native release readiness is involved.
- Authority escalation is needed.
- Governance modification is involved.
- A failed validation repair loop is needed.
- Recursive delegation is requested.

High-risk or critical tasks must include `risk-governance-agent` or an equivalent Governance Agent in required/recommended review, unless the task is blocked before review can be planned.

## No-Subagent Conditions

The assessment may select `not-needed` only when all relevant conditions support direct handling:

- The task is a simple question.
- The task is a low-risk explanation.
- The task is a single-domain lightweight task.
- No implementation is involved.
- No validation is needed.
- No policy/governance impact exists.

`not-needed` must still include a rationale, stop-condition check, and audit reference.

## Matrix

| Classification signal | Default status | Required assessment behavior |
| --- | --- | --- |
| `question`, low risk, low uncertainty, no changes | `not-needed` | Record direct-answer rationale. |
| `planning` or `documentation`, single-domain, low risk | `optional` | Consider Planner or Docs Agent only if source conflict or durable memory risk exists. |
| `AI-brain-update` or `workflow-process` | `recommended` | Consider `risk-governance-agent`, `knowledge-update-agent`, `creator-agent`, or `docs-agent`. |
| `architecture`, moderate+ complexity | `recommended` | Consider `architecture-agent`; add `risk-governance-agent` when governance-sensitive. |
| `implementation` with tests | `recommended` | Consider `developer-agent` and `test-qa-agent`; actual writes remain authority-gated. |
| `debugging` with unknown root cause | `recommended` | Consider `ci-triage-agent`, `test-qa-agent`, or `developer-agent` by evidence type. |
| Multi-file or cross-module refactor | `recommended` | Consider `architecture-agent`, `developer-agent`, and `test-qa-agent`. |
| Security-sensitive task | `required` or `blocked-by-authority` | Require `risk-governance-agent`; add `secrets-broker-advisor-agent` for secret policy. |
| Release/deployment readiness | `required` or `blocked-by-authority` | Require `release-readiness-agent` and `risk-governance-agent`; execution remains gated. |
| Multi-repo write planning | `blocked-by-authority` | Require `L9` policy/approval and future enterprise workflow capability before action. |
| MCP/API/remote service planning | `recommended` or `blocked-by-authority` | Consider `connector-advisor-agent`; no connector use without later approval. |
| Secrets broker planning | `required` or `blocked-by-authority` | Consider `secrets-broker-advisor-agent`; no raw secret access. |
| Recursive delegation requested | `required` or `blocked-by-authority` | Apply recursive delegation policy, depth/count/budget checks, and Governance review. |
| Required agent missing from registry/capability map | `blocked-by-missing-registry-capability` | Recommend inactive task-specific profile proposal through Subagent Factory. |
| Critical risk, approval ambiguity, or fake approval | `blocked-by-risk` | Stop and require explicit review/approval before further planning or implementation. |

## Complexity-Based Maximum Recommended Subagent Count

| Complexity | Max recommended subagent count |
| --- | --- |
| `trivial` | `0-1` |
| `simple` | `0-1` |
| `moderate` | `1-2` |
| `complex` | `2-4` |
| `high-risk-complex` | `3-6` plus Governance Agent |

The maximum is a planning ceiling, not permission to invoke. Actual invocation remains authority-gated.

## Child Subagent Consideration Rules

Child subagents may be considered only when all of these are true:

- The parent assessment is `recommended`, `required`, or blocked only by missing approval/authority rather than by unsafe risk.
- The task is `complex` or `high-risk-complex`, spans multiple domains, or contains separable high-risk subtasks.
- The child capability is narrower than the parent capability and improves isolation.
- The child can operate within the parent's authority ceiling and exact allowed scope.
- Recursive delegation depth, total agent count, child count, Developer/Creator caps, remote-tool caps, and secret-capable caps are available.
- Registry or task-specific profile requirements are complete.
- Audit path, output contract, review requirement, and stop conditions are complete.

Child subagents are blocked when:

- The child would exceed parent authority.
- Approval is missing, fake, broad, expired, ambiguous, or contradicted.
- Registry or capability-map support is missing.
- The child would need unapproved network, MCP, API, remote service, embeddings, vector DB, remote retrieval, secrets, private/production data, multi-repo writes, PR behavior, workflow changes, deployment, release, merge, publication, GitHub Release, or destructive action.
- The request bypasses Checker, Maintainer/Governance, security, release, or human review.

## Confidence Score

The assessment must include a confidence score from `0.00` to `1.00`.

| Factor | Weight |
| --- | --- |
| Classification completeness | 20% |
| Source evidence quality | 20% |
| Registry/capability-map fit | 20% |
| Authority and approval clarity | 15% |
| Risk and stop-condition clarity | 15% |
| Validation/review path clarity | 10% |

| Score band | Meaning | Required handling |
| --- | --- | --- |
| `0.80-1.00` | High confidence | Proceed with the selected assessment status. |
| `0.50-0.79` | Medium confidence | Proceed only with explicit assumptions and review notes. |
| `0.00-0.49` | Low confidence | Defer, route to review, or block implementation planning. |

## Examples

| Example task | Assessment result | Rationale |
| --- | --- | --- |
| Answer a low-risk source-backed question. | `not-needed` | No implementation, validation, policy, security, release, or cross-domain impact. |
| Add a moderate AI Brain governance artifact. | `recommended` | Governance/memory impact benefits from `risk-governance-agent` and `knowledge-update-agent` review. |
| Plan a high-risk release readiness path. | `required` or `blocked-by-authority` | Release relevance requires `release-readiness-agent` and Governance review; execution remains gated. |
| Plan multi-repo writes across allowlisted repos. | `blocked-by-authority` | Requires `L9` approval, repo allowlist, owners, and future enterprise workflow capability. |
| Propose MCP/API/secret integration policy. | `recommended` or `blocked-by-authority` | Advisor agents may plan controls, but actual MCP/API/secret use is separately gated. |
| Request recursive child subagents for broad code generation. | `blocked-by-risk` | Recursive delegation must be bounded, authority-inherited, budgeted, audited, and reviewed. |

## Non-Authorization

This matrix makes subagent need assessment mandatory. It does not authorize actual invocation, local writes, validation execution, child agent creation, network, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets access, private/production data access, multi-repo writes, PR behavior, workflow modification, deployment, release, merge, publication, or GitHub Release creation.
