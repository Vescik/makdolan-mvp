# Epic 6 Cross-Repo Audit Log Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-cross-repo-audit-log-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines non-secret audit evidence for multi-repo and enterprise workflow decisions. Audit records are evidence, not approvals. |
| domain | AI Brain enterprise workflow |
| epic | `epic-6` |
| phase | `phase-09-multi-repo-enterprise-workflow-infrastructure` |
| prompt_id | `MIP-E6-PHASE09-MULTI-REPO-ENTERPRISE-WORKFLOW-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The cross-repo audit log model records what was requested, which repositories and paths were in scope, which approvals existed or were missing, which stop conditions were checked, and which outcome occurred.

Audit records must not contain raw secrets, private data, production data, credentials, auth headers, payment data, or unnecessary raw remote payloads.

## Source Evidence

This audit model is derived from the Phase 09 prompt, `epic6_multi_repo_orchestration.md`, `epic6_authority_levels.md`, `epic6_autonomy_constitution.md`, `epic6_connector_registry.md`, `epic6_remote_service_policy.md`, Checker Gate B, the Phase 08 secrets artifacts, and `epic5_stop_conditions.md`. Live activation remains blocked without named capability-lane approvals and scoped broker grants.

## Audit Event Fields

Every cross-repo audit event must include:

- Audit ID.
- Created at.
- Event type.
- Task ID.
- Workflow ID.
- Agent ID.
- Parent agent ID, when relevant.
- Authority level.
- Approval ID or non-approval reason.
- Repository IDs.
- Repository owners.
- Affected paths.
- Operation.
- Capability lanes.
- Data classification.
- Network posture.
- Secrets posture.
- Input summary.
- Output summary.
- Validation evidence.
- Review evidence.
- Stop conditions checked.
- Stop conditions triggered.
- Rollback or disable path.
- Outcome.

## Event Types

| Event type | Meaning |
| --- | --- |
| `cross-repo-plan-created` | Planning artifact or route created. |
| `repo-registry-reviewed` | Repository entry checked. |
| `workspace-map-reviewed` | Workspace entry checked. |
| `dependency-impact-recorded` | Cross-repo dependency reasoning recorded. |
| `approval-requested` | Approval packet drafted. |
| `approval-denied` | Approval missing, fake, broad, expired, or rejected. |
| `write-coordination-blocked` | `L9` write coordination blocked. |
| `pr-update-blocked` | `L10` PR/update blocked. |
| `release-action-blocked` | `L11-L12` release/deployment blocked. |
| `secret-access-blocked` | Secret access blocked. |
| `stop-condition-triggered` | Stop condition halted the path. |
| `rollback-recorded` | Rollback or supersession evidence recorded. |
| `completed-with-warnings` | Local governance artifact completed with warnings. |

## Dangerous Operation Audit

Dangerous operations require an audit event before denial or execution:

- Cross-repo write.
- Branch creation.
- PR creation or update.
- CI/CD workflow change.
- Deployment.
- Release candidate automation.
- Production/native release.
- Merge or publication.
- Secret or credential use.
- Private or production data access.
- Destructive operation.

In Phase 09, these operations must be recorded as blocked unless a later approval record exists.

## Redaction Rules

Audit logs may include:

- File paths.
- Repo IDs.
- Owner roles.
- Environment variable names when needed.
- Redacted summaries.
- Validation command names and results.

Audit logs must not include:

- Secret values.
- Tokens or credentials.
- Authorization headers.
- Private user data.
- Production records.
- Payment or auth data.
- Raw remote payloads beyond the minimum non-secret summary.

## Rollback And Disable Path

Every audit event that records a write-capable or release-capable request must name:

- Disable path.
- Revert or supersession path.
- Owner notification path.
- Validation rerun command.
- Checker or human review requirement.

## Non-Authorization

Audit evidence does not authorize the action being audited. This model does not execute cross-repo writes, PR updates, workflow changes, remote calls, secret access, deployment, release, merge, publication, or GitHub Release creation.
