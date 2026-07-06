# Epic 6 Repository Registry

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-repo-registry` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the repository registry model for future multi-repo coordination. Registry entries do not authorize reads, writes, PRs, deployments, or releases. |
| domain | AI Brain enterprise workflow |
| epic | `epic-6` |
| phase | `phase-09-multi-repo-enterprise-workflow-infrastructure` |
| prompt_id | `MIP-E6-PHASE09-MULTI-REPO-ENTERPRISE-WORKFLOW-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Registry Status

This registry defines required fields and placeholder posture only. It does not approve cross-repo reads, writes, branch creation, PR updates, CI/CD changes, deployment, release, merge, publication, or secret access.

## Source Evidence

This registry model is derived from the Phase 09 prompt, `epic6_multi_repo_orchestration.md`, `epic6_authority_levels.md`, `epic6_connector_registry.md`, `epic6_external_api_gateway.md`, `epic6_remote_service_policy.md`, Checker Gate B, and the Phase 08 secrets artifacts. Live activation remains blocked without named capability-lane approvals and scoped broker grants.

## Repository Registry Fields

Every repository registry entry must include:

- Repo ID.
- Repo name.
- Repo location.
- Owner.
- Maintainers.
- Sensitivity class.
- Default authority level.
- Allowed agents.
- Write policy.
- Branch policy.
- PR policy.
- Release policy.
- Deployment policy.
- Secrets policy.
- Audit path.

Additional required governance fields:

- Read policy.
- Data classification ceiling.
- Network posture.
- Connector identity, if remote access is needed.
- Validation commands.
- Approval requirement.
- Rollback or disable path.
- Expiration or review date.
- Stop conditions.

## Current Repository Entry

| Field | Value |
| --- | --- |
| Repo ID | `repo-makdolan` |
| Repo name | `Makdolan` |
| Repo location | `/Users/dmachowski/Documents/Makdolan` |
| Owner | `AI Brain maintainers` |
| Maintainers | `AI Brain maintainers` |
| Sensitivity class | `project-internal` |
| Default authority level | `L0-L2` for local discovery/planning/artifacts; higher levels require named approval. |
| Allowed agents | `main-agent`, `risk_governance`, `docs_agent`, `verifier`, `knowledge_update`; other agents require task approval. |
| Write policy | Local artifact writes only for approved paths; source/test/docs writes require `L3`; multi-repo writes require `L9`. |
| Branch policy | Do not create branches in Phase 09; epic branch policy applies when explicitly approved. |
| PR policy | No PR creation or update without `L10`, phase certificate, publication preflight, and explicit approval. |
| Release policy | No deployment, release candidate, production/native release, tag, or GitHub Release without `L11-L12` and release gates. |
| Deployment policy | Deployment forbidden in Phase 09. |
| Secrets policy | Direct secret access forbidden; Phase 08 broker files are missing, so secret use is blocked. |
| Audit path | `.ai/brain/enterprise/epic6_cross_repo_audit_log_model.md` and future non-secret audit packets. |

## Placeholder Future Entry Requirements

Future repositories may be added only as disabled or planning-only entries until:

1. Repo owner and maintainers are known.
2. Sensitivity class is set.
3. Local path or remote reference is verified.
4. Data classification ceiling is set.
5. Allowed agents are explicit.
6. Read and write policies are explicit.
7. Branch, PR, release, deployment, and secrets policies are explicit.
8. Validation commands are known.
9. Audit and rollback paths exist.
10. Approval requirement has an evidence link and review date.

## Per-Repo Agent Authority

| Authority | Meaning |
| --- | --- |
| `L0-L1` | Local observation, planning, and recommendation. |
| `L2` | Local AI Brain artifact writes in approved paths. |
| `L3` | Local source/test/docs writes in exact approved paths. |
| `L4` | Local validation commands. |
| `L5` | Bounded local SDLC loop. |
| `L6-L7` | Remote/API/MCP use through approved connector lane. |
| `L8` | Secrets broker use only; direct secret access forbidden. |
| `L9` | Multi-repo write coordination with per-repo and per-path owner approvals. |
| `L10` | PR creation/update under epic publication gates. |
| `L11-L12` | Release/deployment under release gates and explicit owner approval. |

## Stop Conditions

Stop registry use when:

- Repo ID is missing or duplicated.
- Owner or maintainer is missing.
- Sensitivity class is unknown.
- Requested authority exceeds repo default and lacks approval.
- Agent is not allowlisted.
- Write, branch, PR, release, deployment, or secrets policy is missing.
- Audit path or rollback path is missing.
- A remote repository is contacted without connector approval.

## Non-Authorization

A registry entry is not permission. This registry does not clone, fetch, write, branch, push, create PRs, change workflows, access secrets, deploy, release, merge, publish, or create GitHub Releases.
