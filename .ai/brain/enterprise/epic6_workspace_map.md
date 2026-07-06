# Epic 6 Workspace Map

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-workspace-map` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the workspace map model for local and future linked repository reasoning. This artifact does not authorize remote access or writes. |
| domain | AI Brain enterprise workflow |
| epic | `epic-6` |
| phase | `phase-09-multi-repo-enterprise-workflow-infrastructure` |
| prompt_id | `MIP-E6-PHASE09-MULTI-REPO-ENTERPRISE-WORKFLOW-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The workspace map records where repositories live, how they are linked, which direction dependencies flow, where integration points exist, and which owners control each boundary.

The current Phase 09 posture is local-only. Remote references may be recorded as planned or descriptive fields, but remote inspection, remote checkout, remote writes, PR updates, releases, and deployment actions remain blocked without matching capability-lane approval.

## Source Evidence

This model is derived from the Phase 09 prompt, `epic6_multi_repo_orchestration.md`, `epic6_authority_levels.md`, `epic6_connector_registry.md`, `epic6_remote_service_policy.md`, Checker Gate B, the Phase 08 secrets artifacts, and `epic5_stop_conditions.md`. Live activation remains blocked without named capability-lane approvals and scoped broker grants.

## Workspace Map Fields

Every workspace entry must define:

- Workspace ID.
- Local path.
- Repository ID.
- Repository name.
- Remote reference.
- Linked repositories.
- Dependency direction.
- Integration points.
- Ownership boundaries.
- Sensitivity class.
- Default authority level.
- Allowed agents.
- Read policy.
- Write policy.
- Validation commands.
- Audit path.
- Approval requirement.
- Rollback or disable path.
- Stop conditions.

## Local Path Policy

Local paths must be explicit and scoped. A directory existing on disk does not imply write permission.

| Path class | Default posture | Required approval |
| --- | --- | --- |
| Current repository source | Local read for approved discovery. | `L3` for source/test/docs writes. |
| Current repository AI Brain artifacts | Local read and approved `L2` artifact writes. | Governance validation and Checker review when meaningful. |
| External repository checkout | Not assumed. | Repository allowlist and owner approval. |
| Remote repository URL | Descriptive only. | `L6` or higher connector approval before network use. |
| Generated build output | Not a planning source of truth. | Avoid unless a validation command creates it. |
| Secret-bearing files | Forbidden. | Secrets broker only; direct read remains blocked. |

## Dependency Direction

Allowed values:

- `none`: no known dependency.
- `upstream`: target repo provides code, package, schema, API, or policy consumed by current repo.
- `downstream`: target repo consumes current repo output.
- `bidirectional`: both repos depend on each other.
- `peer`: repos share a platform, workflow, owner, or release train without direct runtime dependency.
- `unknown`: dependency direction must be resolved before planning writes.

Unknown dependency direction blocks write coordination until clarified.

## Integration Points

Integration points may include:

- Shared package or module.
- API contract.
- Schema contract.
- Workflow or release dependency.
- Documentation or policy dependency.
- Data contract.
- Environment or secret dependency.
- Shared test or certification gate.

Integration point discovery is read-only unless each affected repo grants explicit path-level write approval.

## Ownership Boundaries

Each workspace map entry must name:

- Owning team or role.
- Maintainer group.
- Approval contact or approval record.
- Reviewer requirement.
- Escalation path.
- Boundary notes for product, security, release, data, and infrastructure ownership.

Missing owner information blocks cross-repo writes and PR/update behavior.

## Stop Conditions

Stop workspace-map use when:

- A local path resolves outside the approved workspace.
- A remote reference is used for network access without approval.
- A linked repo is not in the repo registry.
- Dependency direction is unknown for a write task.
- Ownership boundary is missing.
- A task requests secrets, private data, production data, PR updates, CI/CD workflow changes, deployment, release, merge, or destructive action without matching authority.

## Non-Authorization

This workspace map does not clone repositories, fetch remotes, create worktrees, create branches, create PRs, access secrets, mutate source files, modify workflows, deploy, release, publish, merge, or create GitHub Releases.
