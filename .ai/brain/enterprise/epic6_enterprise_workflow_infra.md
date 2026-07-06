# Epic 6 Enterprise Workflow Infrastructure

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-enterprise-workflow-infra` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines enterprise workflow states, events, approval chains, and audit requirements for Epic 6. This artifact does not activate workflow automation. |
| domain | AI Brain enterprise workflow |
| epic | `epic-6` |
| phase | `phase-09-multi-repo-enterprise-workflow-infrastructure` |
| prompt_id | `MIP-E6-PHASE09-MULTI-REPO-ENTERPRISE-WORKFLOW-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Enterprise workflow infrastructure gives AI Brain a state model for intake, planning, autonomous local work, review, publication readiness, release readiness, blockers, rollback, and completion across repository boundaries.

The workflow is an evidence model. It does not create tickets, PRs, branches, releases, deployments, background jobs, or workflow automation by itself.

## Source Evidence

This model is derived from the Phase 09 prompt, `epic6_multi_repo_orchestration.md`, `epic6_autonomy_constitution.md`, `epic6_authority_levels.md`, `epic6_subagent_execution_layer.md`, `epic6_developer_agents_v1.md`, `epic6_creator_agents_v1.md`, Checker Gate B, the Phase 08 secrets artifacts, and `epic5_stop_conditions.md`. Live activation remains blocked without named capability-lane approvals and scoped broker grants.

## Enterprise Workflow States

| State | Meaning | Exit requirement |
| --- | --- | --- |
| `intake` | Request received and classified. | Scope, owner, and sensitivity identified. |
| `triage` | Impact, repository, and capability needs assessed. | Affected repos, capability lanes, and blockers recorded. |
| `planning` | Plan, acceptance gate, validation, rollback, and delegation decision drafted. | Plan reviewed or accepted for the allowed authority. |
| `active-autonomous-work` | Approved local work proceeds under bounded authority. | Local output, audit, and validation evidence exist. |
| `human-review` | Human or owner review is required. | Approval, rejection, or requested changes recorded. |
| `checker-review` | Checker/Governance review is required. | PASS, PASS WITH WARNINGS, or FAIL recorded. |
| `ready-for-pr` | Local evidence may support PR preparation. | `L10`, phase certificate, and publication preflight required before any PR action. |
| `ready-for-release-candidate` | Local evidence may support release-candidate planning. | `L11` release-candidate approval required before execution. |
| `blocked` | A stop condition, missing approval, failed validation, or source conflict blocks progress. | Blocker resolved or scope narrowed. |
| `rolled-back` | Approved rollback or supersession occurred. | Rollback evidence and owner notification recorded. |
| `completed` | Approved scope is done with validation evidence. | Final summary, memory update when meaningful, and outstanding risks recorded. |

## Workflow Event Schema Fields

Every workflow event must include:

- Event ID.
- Created at.
- Workflow ID.
- Task ID.
- State from.
- State to.
- Actor or agent ID.
- Authority level.
- Approval ID or non-approval reason.
- Repository IDs.
- Affected paths.
- Capability lanes.
- Data classification.
- Network posture.
- Secrets posture.
- Validation evidence.
- Review evidence.
- Stop conditions checked.
- Stop conditions triggered.
- Audit log path.
- Rollback or disable path.
- Outcome.

## Approval Chain

Enterprise workflow approval is layered:

1. Task owner accepts scope.
2. Repo owners accept repo/path impact.
3. Security owner accepts secret/private/production data posture when relevant.
4. Governance owner accepts policy and authority posture.
5. Checker reviews gate-sensitive artifacts.
6. Release owner accepts `L11-L12` release/deployment steps when relevant.

Missing approval keeps the workflow in `blocked` or a lower non-mutating state.

## Role-Based Agent Permissions

| Role | Default authority | Allowed workflow behavior |
| --- | --- | --- |
| Main agent | `L0-L2`, higher only with approval. | Classify, plan, write approved local artifacts, merge evidence. |
| Risk/Governance agent | `L0-L2`. | Review authority, stop conditions, and policy drift. |
| Docs agent | `L0-L2`, `L3` docs only with exact approval. | Draft and review source-backed docs. |
| Developer agent | Proposal-first; `L3` only with exact path approval. | Propose or write approved local code/test/docs paths. |
| Connector operator | Blocked by default. | May operate only through named connector lane approval. |
| Release engineer | Readiness review only by default. | No PR, deploy, release, merge, or publication without `L10-L12`. |

## Future PR And Release Integration

Phase 09 may feed future PR/release workflows by producing:

- Repository impact list.
- Owner review requirements.
- Validation matrix.
- Rollback plan.
- Audit events.
- Publication readiness warnings.

It must not create or update PRs, modify CI/CD workflows, dispatch workflows, deploy, release, tag, merge, publish, or create GitHub Releases.

## Stop Conditions

Stop workflow progression when:

- State transition lacks required evidence.
- Authority level is lower than requested operation.
- Approval is missing, broad, ambiguous, fake, or expired.
- Checker or human owner blocks the work.
- A workflow event would include secrets or private/production data.
- PR, deployment, release, merge, or workflow mutation is requested without explicit authority.

## Non-Authorization

This workflow infrastructure does not activate automation, background jobs, schedulers, remote services, PR updates, deployments, releases, merges, branch protection changes, credential changes, or GitHub Release creation.
