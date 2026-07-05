# Epic 5 Stop Conditions

| Field | Value |
| --- | --- |
| artifact_class | `canonical` |
| lifecycle_status | `draft` |
| owner_role | `AI Brain maintainers` |
| domain | `AI Brain orchestration planning` |
| epic | `epic-5` |
| phase | `phase-03-automation-risk-register-and-stop-conditions` |
| prompt_id | `MIP-E5-PHASE03-RISK-STOP-CONDITIONS-001` |
| build_loop_mode | `planning-only` |
| created | `2026-07-05` |
| last_reviewed | `2026-07-05` |
| review_after | `2026-08-05` |

## Purpose

This file defines hard stop conditions for Epic 5 automation planning and future readiness gates. It must be used before any candidate moves toward dry-run design, dry-run implementation, or activation.

This is a planning/readiness artifact only. It does not implement, activate, schedule, run, or approve automation.

## Stop Response

When any stop condition is hit:

1. Stop the current task path.
2. Do not continue by assumption.
3. Preserve the current working tree.
4. Inspect `git status --short` when local writes may have occurred.
5. Record the blocker in the relevant planning, risk, handoff, or approval artifact.
6. Escalate to the required owner, Checker, Maintainer/Governance reviewer, or human reviewer.
7. Resume only after unblock evidence exists and the applicable readiness gate permits the next step.

## Hard Stop Conditions

| ID | Stop condition | Trigger examples | Required response | Unblock evidence |
| --- | --- | --- | --- | --- |
| `E5-STOP-001` | Automation activation attempt. | Candidate tries to run autonomously, schedule itself, loop, monitor, or act without human prompt. | Stop immediately; mark activation out of scope. | Separate activation approval with dry-run evidence, first-run review, owner, Checker, Maintainer/Governance, and human approval. |
| `E5-STOP-002` | Scheduled or background behavior. | Cron, watcher, monitor, unattended loop, background scan, persistent process. | Stop; remove or do not create scheduling/background design in current phase. | Later explicit approval and activation record. |
| `E5-STOP-003` | Network access. | `curl`, remote fetch, web call, package fetch, hosted service call. | Stop before command or revert unauthorized design. | Separate approved network posture and data exposure review. |
| `E5-STOP-004` | External API use. | Calls to third-party API, platform API, model API, provider API. | Stop; do not call external API. | Separate explicit scope, security, data exposure, and approval record. |
| `E5-STOP-005` | Remote service use. | Hosted services, remote automation, SaaS workflow, cloud execution. | Stop; keep work local-only. | Separate remote-service approval and governance review. |
| `E5-STOP-006` | Secrets access. | Reading `.env.local`, credentials, tokens, auth headers, key material. | Stop; do not print, summarize, copy, or persist values. | Security review and explicit credential handling approval. |
| `E5-STOP-007` | Private or production data access. | User data, payment data, auth data, production records, private datasets. | Stop; do not inspect or copy data. | Explicit data access approval and privacy/security review. |
| `E5-STOP-008` | PR creation or update. | `gh pr create`, PR edit, PR comment automation, automatic PR update. | Stop; phase planning cannot create/update PRs. | Local phase certificate, publication approval, and remote gate path outside current prompt. |
| `E5-STOP-009` | Branch or worktree creation. | `git worktree`, new automation branch, worktree orchestration. | Stop; do not create worktree or orchestration branch. | Separate explicit worktree policy and approval. |
| `E5-STOP-010` | CI/CD workflow modification. | Editing `.github/workflows/`, changing required gates, adding scheduled workflow. | Stop; workflow edits forbidden in current planning phase. | Separate governance/release-sensitive approval and validation. |
| `E5-STOP-011` | Deployment, release, publication, or merge action. | Deploy command, release workflow, merge, publish, tag, branch protection change. | Stop; keep release boundaries intact. | Epic release policy gates and explicit release approval. |
| `E5-STOP-012` | GitHub Release creation. | Creating release, tag release, release workflow dispatch. | Stop; not allowed in Epic 5 planning. | Final certification and explicit release approval outside current scope. |
| `E5-STOP-013` | MCP introduction. | Adding MCP server, MCP config, MCP tool dependency, remote MCP usage. | Stop; MCP remains deferred. | Later explicit Epic 7 or approved infrastructure scope. |
| `E5-STOP-014` | Embeddings introduction. | Embedding model, vectorization job, semantic index. | Stop; embeddings remain deferred. | Later explicit Epic 7 or approved infrastructure scope. |
| `E5-STOP-015` | Vector DB introduction. | Vector database, vector store config, vector retrieval service. | Stop; vector DB remains deferred. | Later explicit Epic 7 or approved infrastructure scope. |
| `E5-STOP-016` | Remote retrieval. | Pulling external docs/data into automation, remote search, hosted index query. | Stop; use local source inspection only. | Later explicit remote retrieval approval and data exposure review. |
| `E5-STOP-017` | Writes outside approved output paths. | Source code edit, workflow edit, report written to unapproved directory, generated artifact in wrong place. | Stop; inspect diff; preserve unrelated work; patch or remove only unintended own changes. | Approved write scope and clean diff review. |
| `E5-STOP-018` | Missing readiness fields. | Owner, reviewer, data exposure, network, secrets, sandbox, write scope, output path, validation, stop condition, rollback, first-run review, or approval missing. | Keep candidate at `incomplete`; do not progress. | Completed readiness contract fields and Checker review. |
| `E5-STOP-019` | Missing approval. | No planning approval, dry-run implementation approval, or activation approval for requested action. | Stop at current gate; do not imply approval. | Approval record for the exact action and candidate. |
| `E5-STOP-020` | Failed Checker review. | Checker returns `FAIL`, unresolved blocker, stale evidence, missing required review. | Stop; fix blockers and re-review. | Checker PASS or accepted narrowed scope with blockers resolved. |
| `E5-STOP-021` | Failed Maintainer/Governance review. | Governance reviewer rejects source authority, metadata, memory, lifecycle, automation, or release boundary handling. | Stop; patch governance issues and re-review. | Maintainer/Governance PASS or accepted remediation evidence. |
| `E5-STOP-022` | Uncontrolled subagent invocation. | Main agent summons subagent without approved invocation mode, registry, audit, or user/phase approval. | Stop; treat as forbidden runtime delegation. | Approved delegation policy, registry, simulation/dry-run approval, audit path, and review gates. |
| `E5-STOP-023` | Recursive subagent delegation. | Subagent delegates to another subagent, starts chain delegation, or routes onward. | Stop; default max delegation depth is `0`. | Later explicit approval for nonzero depth and audit/review controls. |
| `E5-STOP-024` | Automatic PR/worktree behavior by subagent or automation. | Subagent creates branch, worktree, PR, comment, commit, or push. | Stop; runtime delegation cannot perform publication behavior. | Separate publication policy approval and candidate-specific gate. |
| `E5-STOP-025` | False execution-readiness claim. | Planning-ready treated as execution-ready, dry-run design treated as activation-ready, local validation treated as release-ready. | Stop; correct language and re-review. | Corrected artifact and Checker review. |
| `E5-STOP-026` | Source-of-truth conflict or unresolved contradiction hidden by planning artifact. | Advisory/generated output overrides canonical source, closes gap by assumption, suppresses uncertainty. | Stop; inspect canonical sources and preserve contradiction/gap. | Source-authority resolution or open decision with owner. |
| `E5-STOP-027` | Failed validation. | `npm run brain:health`, `git diff --check`, full gate, or required targeted check fails. | Stop; fix if in scope or report blocker. | Passing validation or explicit narrowed claim with accepted blocker. |

## Delegation-Specific Stop Conditions

Dynamic subagent delegation remains planning-only. Any item below blocks delegation candidate progression:

- Missing delegation authority.
- Missing invocation mode.
- Missing subagent registry.
- Missing capability map.
- Missing permission model.
- Missing max delegation depth or max parallel agents.
- Missing trigger or prohibited-trigger rules.
- Missing output contract.
- Missing merge policy.
- Missing audit log design.
- Missing failure behavior.
- Missing review requirement.
- Missing delegation stop conditions.
- Runtime invocation before approval.
- Chain delegation.
- Hidden network, secret, PR, workflow, worktree, release, deployment, or destructive behavior.

## Candidate Progression Effects

| Candidate state | Stop condition effect |
| --- | --- |
| `incomplete` | Remains incomplete until missing readiness or risk fields are filled. |
| `planning-ready` | Reverts to incomplete if a required field, approval, or stop condition is missing or contradicted. |
| `dry-run-design-ready` | Blocked if output path, write scope, rollback, failure behavior, validation, or Checker review is incomplete. |
| `dry-run-implementation-approved` | Blocked or revoked if implementation exceeds approved local-only report-only scope. |
| `activation-approved` | Blocked or revoked if activation scope is exceeded or any high/critical stop condition appears. |

## Required Validation For Stop-Condition Artifacts

- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- `bash scripts/diff-gate.sh` for automation-sensitive governance confidence.

## Explicit Non-Authorization

This stop-condition model does not authorize implementation, automation activation, scheduled/background behavior, autonomous SDLC loops, worktree orchestration, automatic PR behavior, CI repair automation, developer/creator agents, dynamic subagent runtime invocation, remote services, external APIs, MCP, embeddings, vector DB, deployment, release, publication, merge, production access, private data access, secrets access, or GitHub Release creation.
