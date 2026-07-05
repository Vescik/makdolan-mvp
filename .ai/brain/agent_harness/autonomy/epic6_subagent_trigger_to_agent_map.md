# Epic 6 Subagent Trigger To Agent Map

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-subagent-trigger-to-agent-map` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Maps Subagent Need Assessment triggers to registered, alias, or future-gated subagent types. This artifact does not activate invocation. |
| domain | AI Brain autonomy and subagent routing |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-SUBAGENT-NEED-ASSESSMENT-001` |
| build_loop_mode | `delegation-heuristics-and-assessment-model` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This map translates assessment triggers into candidate subagent types for the main agent to consider during Discover to Plan.

The map is advisory and authority-gated. A mapped agent is a candidate, not an approval and not an invocation.

## Trigger To Agent Mapping

| Trigger | Primary candidate | Supporting candidates | Registry posture | Authority posture |
| --- | --- | --- | --- | --- |
| Architecture decision | `architecture-agent` | `risk-governance-agent` when governance-sensitive | Registered | Recommendation at `L1`; artifact output only with approved `L2`. |
| Code change | `developer-agent` | `code-review-agent`, `test-qa-agent` | Registered | Proposal-first; local writes require exact-path `L3` approval. |
| Risk/security | `risk-governance-agent` | `secrets-broker-advisor-agent` for secret policy | Registered | Review/planning only unless higher authority is approved. |
| Tests/validation | `test-qa-agent` | `ci-triage-agent` for failure diagnosis | Registered | Validation execution requires approved `L4`. |
| Documentation | `docs-agent` | `knowledge-update-agent` for durable memory impact | Registered | Artifact/docs writes require approved `L2`/`L3` paths. |
| Prompt/brain/process | `creator-agent` with Prompt/Brain Design Agent profile | `risk-governance-agent`, `docs-agent` | Creator profile registered; Prompt/Brain Design Agent is a creator-capable profile | Proposal-first; writes require approved artifact paths. |
| Knowledge update | `knowledge-update-agent` / Brain Update Agent v1 alias | `risk-governance-agent` for governance-sensitive memory | Registered alias | Durable writes require source evidence, review, and approved paths. |
| Release/deployment | `release-readiness-agent` | `risk-governance-agent`, `release-notes-agent` | Registered for readiness/planning | Execution remains `L11-L12` gated and not authorized by this map. |
| Multi-repo | `enterprise-workflow-agent` | `risk-governance-agent`, `release-readiness-agent` when release-sensitive | Future/task-specific capability | Blocked until registry/capability entry, `L9` approval, repo allowlist, and owners exist. |
| MCP/API/secrets | `connector-advisor-agent` and `secrets-broker-advisor-agent` | `risk-governance-agent` | Registered advisor profiles | Planning only; actual MCP/API/secrets use requires `L6-L8` approvals. |

## Recommendation Trigger Mapping

| Recommendation trigger | Candidate mapping |
| --- | --- |
| Task complexity moderate or higher | Select by dominant domain; add `risk-governance-agent` when impact is governance/security/release-sensitive. |
| High uncertainty | `planner-agent`, `architecture-agent`, `risk-governance-agent`, or `ci-triage-agent` depending uncertainty source. |
| Security-sensitive task | `risk-governance-agent`; add `secrets-broker-advisor-agent` when secret policy is involved. |
| Release/deployment relevance | `release-readiness-agent`; add `risk-governance-agent` for gates and authority. |
| Multi-file change | `developer-agent`, `code-review-agent`, `test-qa-agent`. |
| Multi-repo impact | Future `enterprise-workflow-agent`; block without `L9` approval and registry/capability support. |
| Architecture decision | `architecture-agent`. |
| Implementation with tests | `developer-agent`, `test-qa-agent`. |
| Debugging with unknown root cause | `ci-triage-agent`, `test-qa-agent`, `developer-agent`. |
| Refactor affecting behavior | `architecture-agent`, `developer-agent`, `test-qa-agent`, `code-review-agent`. |
| Docs + code synchronization | `docs-agent`, `developer-agent`, `test-qa-agent` if validation is needed. |
| Validation required | `test-qa-agent`; `ci-triage-agent` when prior command output is failing. |
| Conflicting requirements | `planner-agent`, `architecture-agent`, `risk-governance-agent`. |
| Need for independent review | `code-review-agent`, `risk-governance-agent`, `test-qa-agent`, or domain-specific reviewer. |
| AI brain/governance update | `risk-governance-agent`, `creator-agent`, `knowledge-update-agent`, `docs-agent`. |

## Required Trigger Mapping

| Required trigger | Required or blocking mapping |
| --- | --- |
| High or critical risk | `risk-governance-agent` required or block by risk/authority. |
| Secrets/security relevance | `risk-governance-agent` required; `secrets-broker-advisor-agent` for secret policy; raw secret access remains forbidden without broker approval. |
| Deployment/release relevance | `release-readiness-agent` and `risk-governance-agent` required for readiness planning; execution remains separately gated. |
| Multi-repo write planning | Future `enterprise-workflow-agent` required; block without `L9`, repo allowlist, and owners. |
| Production/native release readiness | `release-readiness-agent` and Governance review required; release execution remains `L12` gated. |
| Authority escalation | `risk-governance-agent` required; block when approval is missing, fake, broad, ambiguous, expired, or conflicting. |
| Governance modification | `risk-governance-agent` required; Checker or Maintainer/Governance review required. |
| Failed validation repair loop | `ci-triage-agent`, `test-qa-agent`, and `developer-agent` as appropriate; writes require approval. |
| Recursive delegation requested | `risk-governance-agent` required; child request must satisfy recursive policy, budget, audit, and authority inheritance. |

## Missing Or Future-Gated Agents

| Agent label | Treatment |
| --- | --- |
| `Brain Update Agent v1` | Treat as an alias or future specialization of `knowledge-update-agent` unless a separate registry entry is later created. |
| `Prompt/Brain Design Agent` | Treat as a creator-capable profile under `creator-agent` unless admitted as a separate registry entry. |
| `Enterprise Workflow Agent` | Future/task-specific profile only; current assessment should mark it `blocked-by-missing-registry-capability` or `blocked-by-authority` for multi-repo writes. |
| `Integration/Security Agent` | Use `connector-advisor-agent`, `secrets-broker-advisor-agent`, and `risk-governance-agent` as bounded planning substitutes. |

## Stop Conditions

Stop and mark the mapping blocked when:

- The candidate agent is not registered and no task-specific profile proposal is authorized.
- The mapping would exceed active authority.
- Approval is missing, fake, broad, ambiguous, expired, or contradictory.
- The mapped agent would require unapproved network, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets, private/production data, multi-repo writes, PR behavior, workflow mutation, deployment, release, merge, publication, GitHub Release, or destructive behavior.
- The mapping would bypass required Checker, Maintainer/Governance, security, release, or human review.
- Child delegation would exceed recursive depth, count, budget, or authority inheritance.

## Non-Authorization

This map defines candidate routing. It does not authorize runtime invocation, task-specific profile activation, child subagent creation, local writes, validation execution, connector use, secret access, PR behavior, workflow changes, deployment, release, merge, publication, or GitHub Release creation.
