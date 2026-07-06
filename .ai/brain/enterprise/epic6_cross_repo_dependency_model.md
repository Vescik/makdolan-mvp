# Epic 6 Cross-Repo Dependency Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-cross-repo-dependency-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines cross-repo dependency reasoning for Epic 6. Dependency reasoning does not authorize cross-repo writes. |
| domain | AI Brain enterprise workflow |
| epic | `epic-6` |
| phase | `phase-09-multi-repo-enterprise-workflow-infrastructure` |
| prompt_id | `MIP-E6-PHASE09-MULTI-REPO-ENTERPRISE-WORKFLOW-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Cross-repo dependency reasoning helps AI Brain identify likely blast radius, owner review needs, validation commands, sequencing, and rollback requirements across repositories.

It is read/planning-only unless a named `L9` multi-repo approval exists. A dependency edge is evidence for review, not permission to edit another repository.

## Source Evidence

This model is derived from the Phase 09 prompt, `epic6_multi_repo_orchestration.md`, `epic6_authority_levels.md`, `epic6_autonomy_constitution.md`, `epic6_remote_service_policy.md`, `epic6_connector_registry.md`, Checker Gate B, and the Phase 08 secrets artifacts. Live activation remains blocked without named capability-lane approvals and scoped broker grants.

## Dependency Record Fields

Every dependency record must define:

- Dependency ID.
- Source repo ID.
- Target repo ID.
- Dependency direction.
- Dependency type.
- Integration point.
- Owner boundary.
- Sensitivity class.
- Authority needed for read.
- Authority needed for write.
- Validation required in source repo.
- Validation required in target repo.
- Release coupling.
- Rollback coupling.
- Risk level.
- Audit path.
- Approval requirement.
- Stop conditions.

## Dependency Types

| Type | Meaning | Default write posture |
| --- | --- | --- |
| `code-package` | Shared package, module, generated artifact, or source dependency. | `L9` plus owner approval. |
| `api-contract` | HTTP, SDK, event, or command contract. | `L9` plus contract owner review. |
| `schema-contract` | JSON, database, data, or validation schema. | `L9` plus migration and compatibility review. |
| `workflow-policy` | CI/CD, release, gate, or policy dependency. | `L10-L12` if publication or release behavior changes. |
| `documentation-policy` | Product, architecture, governance, or onboarding reference. | `L2-L3` local docs only unless cross-repo write approved. |
| `secret-or-env` | Shared secret, env var, or credential dependency. | Blocked without `L8` secrets broker and security review. |
| `data-contract` | Seed, fixture, analytics, production, or private data dependency. | Blocked for private/production data without explicit approval. |

## Cross-Repo Read Policy

Cross-repo reads require:

- The repository is allowlisted in `epic6_repo_registry.md`.
- The workspace map identifies the local path or approved remote reference.
- Sensitivity class is within the task's data ceiling.
- Secret-bearing, private, production, payment, auth, and credential data are excluded.
- Remote reads use an approved connector and audit path.

Local source inspection of the current repository remains `L0` when approved by task scope. Other repositories require explicit registry and workspace-map evidence.

## Cross-Repo Write Policy

Cross-repo writes require all of:

- `L9` multi-repo write coordination approval.
- Per-repo owner approval.
- Per-path write allowlist.
- Agent allowlist.
- Validation commands per repository.
- Rollback plan per repository.
- Audit log entry.
- Checker/Governance review before publication readiness.

Writes are blocked when any repo, path, owner, validation command, rollback path, or audit path is missing.

## Risk Model

| Risk | Mitigation |
| --- | --- |
| Wrong repo write | Registry allowlist, workspace path check, per-path approval. |
| Dependency break | Dependency record, bidirectional validation, owner review. |
| Inconsistent changes | Sequenced plan, validation matrix, cross-repo audit. |
| Ownership bypass | Required owner and maintainer fields. |
| Release gate bypass | `L10-L12` authority gates and epic release policy. |
| Secret leakage across repos | Secrets broker only; direct reads blocked. |
| Policy mismatch | Organization policy precedence and conflict stop condition. |

## Rollback And Disable

Rollback must identify:

- Repositories affected.
- Files or paths changed.
- Commit or artifact references when available.
- Validation commands to rerun.
- Owner notification path.
- PR close/revert path if `L10` was later approved.
- Release/deployment abort path if `L11-L12` was later approved.

## Non-Authorization

This dependency model does not read remote repositories, write repositories, create PRs, modify workflows, access secrets, deploy, release, merge, publish, or create GitHub Releases.
