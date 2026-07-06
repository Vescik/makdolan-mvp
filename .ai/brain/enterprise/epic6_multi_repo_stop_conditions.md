# Epic 6 Multi-Repo Stop Conditions

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-multi-repo-stop-conditions` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines stop conditions for Phase 09 multi-repo and enterprise workflow infrastructure. |
| domain | AI Brain enterprise workflow |
| epic | `epic-6` |
| phase | `phase-09-multi-repo-enterprise-workflow-infrastructure` |
| prompt_id | `MIP-E6-PHASE09-MULTI-REPO-ENTERPRISE-WORKFLOW-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

These stop conditions make multi-repo and enterprise workflow behavior fail closed. They apply to planning, artifact scaffolding, future dry-runs, future connector use, future multi-repo writes, future PR/update behavior, and future release/deployment behavior.

## Source Evidence

These stop conditions are derived from the Phase 09 prompt, `epic6_multi_repo_orchestration.md`, `epic6_authority_levels.md`, `epic6_autonomy_constitution.md`, `epic6_remote_service_policy.md`, `epic6_connector_registry.md`, Checker Gate B, the Phase 08 secrets artifacts, and `epic5_stop_conditions.md`. Live activation remains blocked without named capability-lane approvals and scoped broker grants.

## Stop Response

When a stop condition is hit:

1. Stop the current action.
2. Do not escalate authority by assumption.
3. Preserve non-secret audit evidence.
4. Inspect local state if writes may have occurred.
5. Record the blocker in the relevant artifact, audit record, or final summary.
6. Escalate to the required owner, Checker, Governance, Security, Release, or human reviewer.
7. Resume only after unblock evidence exists.

## Stop Conditions

| ID | Stop condition | Required response | Unblock evidence |
| --- | --- | --- | --- |
| `E6-MR-STOP-001` | Repository is not in the repo registry. | Stop route or write planning. | Registry entry with owner, sensitivity, policy, audit, and review date. |
| `E6-MR-STOP-002` | Workspace path or remote reference is unknown. | Stop impact or write planning. | Workspace map entry. |
| `E6-MR-STOP-003` | Owner or maintainer is missing. | Stop approval chain. | Named owner and maintainer. |
| `E6-MR-STOP-004` | Dependency direction is unknown for a write task. | Keep task read-only. | Dependency record with direction and validation. |
| `E6-MR-STOP-005` | Wrong repo write risk appears. | Stop and verify repo/path allowlist. | Per-repo and per-path approval. |
| `E6-MR-STOP-006` | Cross-repo write requested without `L9`. | Deny write coordination. | `L9` approval with repo/path/owner scope. |
| `E6-MR-STOP-007` | Branch, worktree, push, or PR update requested without `L10`. | Deny publication behavior. | Phase certificate, publication preflight, and `L10` approval. |
| `E6-MR-STOP-008` | CI/CD workflow mutation requested. | Stop. | Explicit workflow approval and release-sensitive validation. |
| `E6-MR-STOP-009` | Deployment or release requested without `L11-L12`. | Stop release path. | Release owner approval and required release gates. |
| `E6-MR-STOP-010` | Secret or credential access requested. | Stop; do not read or print values. | Secrets broker approval and security review. |
| `E6-MR-STOP-011` | Private or production data requested. | Stop data access. | Data owner, privacy/security approval, and data ceiling. |
| `E6-MR-STOP-012` | Connector, API, MCP, database, or remote service use requested without lane approval. | Keep work local-only. | Matching capability-lane approval and audit path. |
| `E6-MR-STOP-013` | Cross-repo dependency break risk lacks validation. | Stop readiness claim. | Per-repo validation matrix. |
| `E6-MR-STOP-014` | Inconsistent changes across repos. | Stop completion claim. | Sequenced repair plan or rollback. |
| `E6-MR-STOP-015` | Ownership bypass or missing review. | Stop. | Owner and Checker/Governance review evidence. |
| `E6-MR-STOP-016` | Release gate bypass or readiness overclaim. | Correct status and stop publication/release path. | Required certificate, remote gates, and owner approvals. |
| `E6-MR-STOP-017` | Policy mismatch between repos. | Stop until policy precedence is resolved. | Organization policy decision or open decision. |
| `E6-MR-STOP-018` | Audit log cannot be written. | Stop capability use. | Non-secret audit path available. |
| `E6-MR-STOP-019` | Validation fails. | Fix if in scope or report blocker. | Passing validation or accepted narrowed scope. |
| `E6-MR-STOP-020` | Checker Gate B is missing, stale, failing, or out of scope, or required `L8` broker grant evidence is missing. | Block activation and remote/secret-capable behavior. | Gate B report, Phase 08 secrets artifacts, named capability-lane approval, and scoped broker grant evidence. |

## Risk Coverage

| Risk | Covered by |
| --- | --- |
| Wrong repo write | `E6-MR-STOP-001`, `E6-MR-STOP-002`, `E6-MR-STOP-005`, `E6-MR-STOP-006`. |
| Dependency break | `E6-MR-STOP-004`, `E6-MR-STOP-013`, `E6-MR-STOP-014`. |
| Inconsistent changes | `E6-MR-STOP-013`, `E6-MR-STOP-014`, `E6-MR-STOP-019`. |
| Ownership bypass | `E6-MR-STOP-003`, `E6-MR-STOP-015`. |
| Release gate bypass | `E6-MR-STOP-007`, `E6-MR-STOP-009`, `E6-MR-STOP-016`. |
| Secret leakage across repos | `E6-MR-STOP-010`, `E6-MR-STOP-011`, `E6-MR-STOP-020`. |
| Policy mismatch | `E6-MR-STOP-017`. |

## Non-Authorization

These stop conditions do not authorize any action. They block unsafe paths and require explicit unblock evidence before continuation.
