# Epic 6 Organization Policy Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-org-policy-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines organization policy fields and precedence for multi-repo and enterprise workflow governance. |
| domain | AI Brain enterprise workflow |
| epic | `epic-6` |
| phase | `phase-09-multi-repo-enterprise-workflow-infrastructure` |
| prompt_id | `MIP-E6-PHASE09-MULTI-REPO-ENTERPRISE-WORKFLOW-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The organization policy model defines how AI Brain identifies owners, roles, sensitivity classes, authority ceilings, approval chains, and policy precedence across repositories and enterprise workflows.

This model is not an approval record. It tells agents which approvals are required and which actions must stop.

## Source Evidence

This model is derived from the Phase 09 prompt, `epic6_multi_repo_orchestration.md`, `epic6_autonomy_constitution.md`, `epic6_authority_levels.md`, `epic6_recursive_delegation_policy.md`, `epic6_remote_service_policy.md`, Checker Gate B, the Phase 08 secrets artifacts, and `epic5_stop_conditions.md`. Live activation remains blocked without named capability-lane approvals and scoped broker grants.

## Policy Fields

Every organization policy entry must define:

- Policy ID.
- Policy name.
- Owner.
- Scope.
- Repository IDs.
- Sensitivity classes.
- Applies to agents.
- Minimum authority level.
- Maximum authority level.
- Allowed operations.
- Forbidden operations.
- Required approvals.
- Required reviewers.
- Network posture.
- Secrets posture.
- Data classification ceiling.
- Audit path.
- Rollback or disable path.
- Expiration or review date.
- Stop conditions.

## Policy Precedence

When policies conflict, use the strictest applicable policy:

1. Security, secrets, private data, production data, payment, and auth policy.
2. Release, deployment, PR, protected branch, and CI/CD policy.
3. Repository owner policy.
4. Epic workspace and phase policy.
5. AI Brain governance policy.
6. Subagent registry and capability map policy.
7. Generated, advisory, memory, or planning artifact guidance.

Generated or advisory artifacts cannot override canonical policy.

## Sensitivity Classes

| Class | Meaning | Default posture |
| --- | --- | --- |
| `public-local` | Safe local source or docs without secrets/private data. | Local read allowed by task scope. |
| `project-internal` | Internal project docs, governance, code, tests, and planning artifacts. | Local read; writes need path approval. |
| `sensitive-project` | Security, release, governance, or policy-sensitive files. | Review required before meaningful changes. |
| `private` | Private user, employee, or organization data. | Blocked without explicit data approval. |
| `production` | Production data, systems, credentials, or release targets. | Blocked without production approval. |
| `secret-bearing` | Secrets, tokens, credentials, auth headers, or key material. | Direct access forbidden; broker only. |

## Role-Based Permission Model

| Role | May read | May write | Forbidden by default |
| --- | --- | --- | --- |
| Main agent | Approved local sources. | Approved local artifacts and exact path edits. | Secrets, remote writes, PRs, deployment, release. |
| Developer agent | Approved local source and tests. | Exact approved source/test/docs paths only. | Unscoped rewrites, CI/CD, secrets, remote tools. |
| Creator agent | Approved source-backed artifact inputs. | Approved artifact paths only. | Opaque artifacts, source-of-truth claims without review. |
| Governance agent | Governance and policy artifacts. | Approved governance docs only. | Weakening gates or fake approvals. |
| Connector operator | Connector policy artifacts. | Nothing without lane approval. | Remote calls, secrets, write-capable tools. |
| Release engineer | Release policy and evidence. | Readiness docs only. | Deploy, release, merge, tag, GitHub Release. |

## Approval Chain Rules

- Every approval must name the exact repo, path, action, authority level, owner, reviewer, audit path, rollback path, and expiration.
- Approval for one repo does not apply to another repo.
- Approval for read does not apply to write.
- Approval for planning does not apply to PR/update, deployment, release, merge, or publication.
- Approval for source writes does not apply to secrets, CI/CD workflows, branch protection, or release systems.

## Stop Conditions

Stop when:

- Policy precedence is unclear.
- A source-of-truth conflict exists.
- Owner or maintainer is missing.
- Approval is missing, broad, ambiguous, fake, expired, or lower authority than required.
- Secret, private, production, payment, or auth data would be exposed.
- PR, release, deployment, merge, publication, or workflow action is requested without `L10-L12`.

## Non-Authorization

This organization policy model does not approve any action, grant repository access, grant secrets, connect to services, mutate workflows, create PRs, deploy, release, merge, publish, or create GitHub Releases.
