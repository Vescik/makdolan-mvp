# Epic 6 Dynamic Capability Map

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-dynamic-capability-map` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Maps task classes to subagent types, authority ceilings, prohibited triggers, and fallback behavior for Epic 6. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This map helps the main agent decide whether a task should use an existing subagent type, a task-specific subagent proposal, or no delegation. It is dynamic because the main agent may create task-specific profiles when a real capability gap exists, but every dynamic profile remains bounded by the registry, authority model, recursive delegation policy, budget manager, output contract, and audit schema.

## Capability Matching Inputs

| Input | Required evaluation |
| --- | --- |
| Task domain | Governance, planning, architecture, code review, QA, docs, knowledge, developer, creator, connector, secret broker, release, multi-repo, or deployment. |
| Risk class | Local-only, source-writing, security-sensitive, remote/tooling, secret-capable, release-capable, destructive, protected-branch. |
| Authority ceiling | Maximum `L0` through `L12` level currently allowed. |
| Approval record | Required for elevated authority, runtime invocation, local writes, network, MCP, remote services, secrets, PRs, workflow changes, release, deployment, or production/native actions. |
| Data exposure | Local public repo data only, local private repo data, private user data, production data, or secrets. |
| File scope | Exact read/write paths and forbidden paths. |
| Expected output | Plan, review, validation report, governance artifact, patch proposal, source diff, release note draft, or readiness report. |
| Required review | Main-agent, Checker, Maintainer/Governance, human, security, release, or blocked. |

## Domain To Subagent Map

| Task domain | Preferred subagent type | Max default authority | Dynamic profile allowed | Notes |
| --- | --- | --- | --- | --- |
| Discovery and source mapping | `planner-agent` | `L2-plan-recommend` | Yes | Prefer no writes; output is advisory. |
| Architecture or policy design | `architecture-agent` | `L2-plan-recommend` | Yes | Governance changes require Maintainer/Governance review. |
| Code or artifact review | `code-review-agent` | `L3-local-artifact-write` for reports | Yes | Findings cannot self-certify. |
| Local validation evidence | `test-qa-agent` | `L5-local-validation` only when approved | Yes | Commands must be allowed and local. |
| Documentation drafting | `docs-agent` | `L3-local-artifact-write` | Yes | Source-of-truth classification must be explicit. |
| Governance and risk | `risk-governance-agent` | `L3-local-artifact-write` | Yes | Blocks when authority, approval, or stop conditions are missing. |
| Release note drafting | `release-notes-agent` | `L2-plan-recommend` | No by default | Release execution remains separate and gated. |
| CI failure triage | `ci-triage-agent` | `L2-plan-recommend` | Yes | Remote CI access is not implied. |
| Memory or knowledge update | `knowledge-update-agent` | `L3-local-artifact-write` | Yes | Must cite stable sources and avoid raw transcripts/secrets. |
| Bounded code implementation | `developer-agent` | `L4-local-source-write` only with named approval | Yes | Proposal-first by default. |
| Artifact or asset creation | `creator-agent` | `L4-local-source-write` only with named approval | Yes | Must define provenance and validation. |
| MCP/API/remote service policy | `connector-advisor-agent` | `L2-plan-recommend` | No by default | No connector use in Phase 03. |
| Secret access policy | `secrets-broker-advisor-agent` | `L2-plan-recommend` | No by default | No secret reading in Phase 03. |
| Release/deployment readiness | `release-readiness-agent` | `L2-plan-recommend` | No by default | No release, deploy, merge, or GitHub Release execution. |

## Trigger Rules For Delegation Recommendation

The main agent must evaluate delegation need during every Discover to Plan transition, even when the user does not explicitly ask for subagents. The evaluation may conclude `no-subagents-needed`, but the conclusion must be explicit and justified before the plan is finalized.

The main agent may recommend delegation when at least one condition applies:

- The task has distinct domains that benefit from independent review.
- The task is security, release, governance, or validation sensitive.
- The task has enough scope that a specialist review would reduce missed risks.
- The task requires a narrow evidence report while the main agent continues integration.
- A real capability gap exists and a task-specific profile would be narrower than broadening an existing profile.
- Conflicting sources require a focused source-conflict review.

Delegation must still be skipped when local main-agent work is simpler, safer, or faster.

## Discovery-To-Plan Assessment Outputs

| Output | Capability-map interpretation |
| --- | --- |
| `no-subagents-needed` | No registry profile is needed; main agent proceeds and records rationale. |
| `subagents-recommended` | One or more registered profiles may improve quality or reduce risk; prepare recommendation or plan. |
| `subagents-required` | A required review/specialist gate exists; proceed only when authority and review path permit. |
| `task-specific-subagent-creation-recommended` | Existing profiles are insufficient; Subagent Factory may create an inactive proposal. |
| `child-subagents-allowed` | Child requests may be considered only within recursive policy, budget, authority, and audit limits. |
| `delegation-blocked-by-authority` | Delegation would help but cannot be invoked; record blocked recommendation. |

## Prohibited Triggers

The main agent must not create or select a subagent for:

- Bypassing human approval.
- Bypassing Checker, Maintainer/Governance, security, release, or branch protection gates.
- Creating background monitors, schedules, queues, unattended loops, automatic PRs, or worktree orchestration.
- Obtaining network, MCP, external API, remote service, embeddings, vector DB, remote retrieval, secret, private data, or production data access without later explicit approval.
- Deployment, release, publication, merge, GitHub Release, protected-branch action, or destructive operation without the matching release/governance approval.
- Convenience-only parallelism when the task is safer as a single main-agent change.
- Recursively creating child agents outside the bounded child request model.

## Dynamic Profile Decision Tree

1. Can a permanent registry profile handle the task within the current authority ceiling?
   - If yes, use it.
2. Can a narrower delegation packet with an existing profile handle the task?
   - If yes, use the existing profile with narrower scope.
3. Is there a real capability gap with source evidence?
   - If no, do not create a dynamic profile.
4. Would the proposed profile require forbidden or unapproved authority?
   - If yes, stop.
5. Are all registry fields, output contract, audit path, budget, expiry, and stop conditions complete?
   - If no, block.
6. Does the profile require Checker or Maintainer/Governance review before use?
   - If yes, record that review requirement and do not accept output before review.

## Capability Map Stop Conditions

Stop when:

- The map suggests a higher authority level than the active approval allows.
- A task matches a prohibited trigger.
- Dynamic profile creation would avoid a required review gate.
- Data exposure is unclear.
- The task would need a secret, private/production data, remote connector, workflow mutation, release action, or destructive action without approval.
- A child request would exceed recursive policy or budget.
- The main agent cannot explain why delegation is safer than direct handling.
