# Epic 5 Automation Risk Register

| Field | Value |
| --- | --- |
| artifact_class | `advisory` |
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

This register records Epic 5 automation risks before any dry-run design, dry-run implementation, or activation can be considered.

It is a planning artifact only. It does not implement automation, activate automation, create scheduled/background behavior, create worktrees, create PR behavior, modify workflows, use network, call external APIs, use remote services, introduce MCP, introduce embeddings, introduce vector DB, access secrets, or claim execution readiness.

## Sources Inspected

| Source | Status | Notes |
| --- | --- | --- |
| `.ai/brain/planning/MIP_E5_PLANNING_AUTONOMOUS_SDLC_ORCHESTRATION.md` | `inspected` | Defines Epic 5 planning/readiness scope, approval separation, and non-authorization boundaries. |
| `.ai/brain/agent_harness/orchestration/epic5_automation_candidate_list.md` | `inspected` | Defines inactive automation candidates and dynamic subagent planning constraints. |
| `.ai/brain/agent_harness/orchestration/epic5_candidate_selection_record.md` | `inspected` | Selects Readiness Contract Completeness Checker as safest first candidate. |
| `.ai/brain/agent_harness/orchestration/epic5_orchestration_readiness_contract.md` | `inspected` | Defines required readiness fields, statuses, progression gates, and blockers. |
| `.ai/brain/agent_harness/handoff/epic5_handoff_packet.md` | `inspected` | Defines Epic 5 handoff warnings, approval requirements, and stop-condition expectations. |
| `.ai/brain/agent_harness/orchestration/epic5_handoff_requirements.md` | `inspected` | Defines required warnings, readiness boundaries, contradictions/gaps, and first-run review expectations. |

## Risk Scale

| Scale | Meaning |
| --- | --- |
| Severity `critical` | Could violate security, release, source authority, or autonomous execution boundaries. |
| Severity `high` | Could cause unsafe automation assumptions, unapproved writes, or misleading readiness claims. |
| Severity `medium` | Could weaken planning quality, reviewability, or future gate clarity. |
| Severity `low` | Localized planning hygiene issue with clear recovery path. |
| Likelihood `high` | Plausible during normal Epic 5 planning without active mitigation. |
| Likelihood `medium` | Possible if scope expands or a later prompt is ambiguous. |
| Likelihood `low` | Unlikely under current planning-only rules but still tracked. |

## Risk Register

| ID | Risk description | Severity | Likelihood | Mitigation | Owner | Detection method | Stop condition if applicable |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `E5-RISK-001` | Scope drifts from planning/readiness into active automation. | `critical` | `medium` | Keep explicit non-authorization language in every Epic 5 artifact; require readiness contract and approval record before any dry-run implementation. | AI Brain maintainers | Diff review; source-path audit; Checker review; search for activation language. | Any implementation, activation, scheduling, background run, or execution-readiness claim. |
| `E5-RISK-002` | Broad subagent expansion starts before delegation policy, registry, capability map, permissions, and audit model exist. | `high` | `medium` | Keep broad expansion deferred; require Phase 08/09 planning and Checker approval before any subagent runtime design. | AI Brain maintainers | Review subagent-related diffs; compare against readiness contract delegation fields. | Any developer/creator agent, CI repair agent, knowledge loop, or runtime subagent capability added before approval. |
| `E5-RISK-003` | Codex main agent invokes subagents without explicit approval. | `critical` | `medium` | Treat dynamic delegation as planning-only; require approved invocation mode and audit log before runtime use. | AI Brain maintainers | Conversation review; tool-use review; handoff audit. | Any subagent runtime invocation or automatic routing outside approved planning/simulation scope. |
| `E5-RISK-004` | Recursive subagent delegation creates uncontrolled chains or diluted accountability. | `critical` | `low` | Default max delegation depth to `0`; require explicit approval before any chain delegation. | AI Brain maintainers | Delegation plan audit; permission model review. | Any delegated agent attempts to summon another agent or route work onward. |
| `E5-RISK-005` | Unexpected file writes occur outside approved planning or report paths. | `high` | `medium` | Define exact write scope and output paths before dry-run design; use diff review and `git status`. | AI Brain maintainers | `git status --short`; diff review; untracked hygiene gate. | Any write outside approved output paths or any runtime/source/workflow write. |
| `E5-RISK-006` | Network access is introduced during planning, dry-run design, or future dry-run implementation. | `critical` | `low` | Network posture must be `none`; external access requires separate explicit approval outside current scope. | AI Brain maintainers | Command review; readiness contract review; Checker review. | Any network call, remote fetch, external API, remote service, remote retrieval, MCP, embedding, or vector DB use. |
| `E5-RISK-007` | Secrets are accessed, printed, summarized, copied, or persisted. | `critical` | `low` | Secrets posture must be `none`; do not read `.env.local`; run AI Brain health secret scan for generated text. | AI Brain maintainers | `npm run brain:health`; diff review; command review. | Any secret, token, credential, auth header, `.env.local` value, or private credential access. |
| `E5-RISK-008` | Private, production, user, payment, or auth data is accessed or copied into artifacts. | `critical` | `low` | Data exposure must exclude private/production data; use local repository planning docs only. | AI Brain maintainers | Data exposure review; source inspection; Checker review. | Any private/production/user/payment/auth data need or exposure. |
| `E5-RISK-009` | PR creation/update, branch publication, or worktree behavior is introduced. | `critical` | `low` | Keep PR/worktree behavior forbidden; require explicit release/publication approvals outside Phase 03. | AI Brain maintainers | `git status`; branch review; command review. | Any PR creation/update, push, branch publication, worktree creation, or worktree orchestration. |
| `E5-RISK-010` | CI/CD workflow modification changes repository gates or enables automation. | `critical` | `low` | Workflow edits are forbidden in Phase 03; require separate governance/release approval. | AI Brain maintainers | Diff path audit for `.github/workflows/`; Checker review. | Any workflow file modification or CI/CD gate change. |
| `E5-RISK-011` | Release, deployment, publication, merge, or GitHub Release behavior is introduced. | `critical` | `low` | Keep release behavior forbidden; preserve epic branch policy and release gate separation. | AI Brain maintainers | Command review; diff review; release artifact audit. | Any deployment, release, merge, publication, tag, GitHub Release, or branch-protection action. |
| `E5-RISK-012` | Incomplete readiness fields are ignored and candidate progresses anyway. | `high` | `medium` | Use readiness statuses and blockers from Phase 02; missing fields block progression. | AI Brain maintainers | Readiness field audit; Checker review. | Any candidate moves beyond `incomplete` or `planning-ready` with missing required fields. |
| `E5-RISK-013` | Approval is ambiguous or conflates planning, dry-run implementation, and activation. | `high` | `medium` | Separate approval records for planning, dry-run implementation, and activation. | AI Brain maintainers | Approval record review; wording audit. | Any approval wording that could authorize implementation or activation by implication. |
| `E5-RISK-014` | Failed Checker review is ignored. | `critical` | `low` | Failed Checker review blocks progression; record blockers and required fixes. | AI Brain maintainers | Checker report review; phase acceptance audit. | Any progression after `FAIL`, unresolved blocking finding, or missing required Checker review. |
| `E5-RISK-015` | False claim of execution readiness appears in planning docs or summaries. | `critical` | `medium` | Require explicit "planning-ready is not execution-ready" wording; audit readiness language. | AI Brain maintainers | Search/readiness-language audit; Checker review. | Any claim that planning, local validation, or dry-run design authorizes execution, activation, release, PR, or production readiness. |
| `E5-RISK-016` | MCP, embeddings, vector DB, remote retrieval, external APIs, or remote services leak into Epic 5 before Epic 7 or later approval. | `critical` | `low` | Keep infrastructure deferred; add hard stop conditions for each forbidden capability. | AI Brain maintainers | Dependency/path audit; command review; planning artifact search. | Any introduction or use of MCP, embeddings, vector DB, remote retrieval, external API, or remote service. |
| `E5-RISK-017` | Report-only candidates mutate source, workflows, runtime code, or release artifacts. | `high` | `medium` | Require exact write scope and approved output path before dry-run implementation. | AI Brain maintainers | Diff path audit; untracked hygiene gate; Checker review. | Any source, runtime, workflow, release, PR, or deployment file mutation by a candidate. |
| `E5-RISK-018` | Active contradictions, gaps, stale evidence, or missing metadata are hidden by generated planning artifacts. | `high` | `medium` | Preserve contradictions and gaps; require direct source inspection after generated/advisory outputs. | AI Brain maintainers | Source-of-truth review; handoff audit; Checker review. | Any candidate closes uncertainty by assumption or suppresses active contradiction/gap evidence. |
| `E5-RISK-019` | First-run review is skipped before repeated dry-run use or activation discussion. | `high` | `medium` | Require first-run review checklist before repeated runs or activation. | AI Brain maintainers | First-run evidence audit; approval record review. | Missing output audit, diff audit, secret scan, data exposure check, stop-condition rehearsal, rollback/disable test, owner review, or Checker review. |
| `E5-RISK-020` | Automation candidates become treated as source of truth instead of advisory planning evidence. | `medium` | `medium` | Mark planning and reports advisory/generated unless promoted by governance. | AI Brain maintainers | Metadata audit; source-of-truth map review. | Any candidate output overrides canonical source without accepted governance. |

## Critical Risks

Critical risks that block progression immediately:

- Active automation or execution behavior.
- Unapproved subagent runtime invocation.
- Recursive subagent delegation.
- Network, external API, remote service, MCP, embedding, vector DB, or remote retrieval use.
- Secret or private/production data access.
- PR, worktree, workflow, release, deployment, merge, publication, or GitHub Release behavior.
- Ignored failed Checker review.
- False execution-readiness claim.

## Dynamic Subagent Delegation Risk Notes

Dynamic subagent delegation is strategically important but high-risk because it changes who can inspect context, make recommendations, and influence the main agent. It remains planning-only until all delegation-specific readiness fields exist and separate approval gates are satisfied.

The highest-risk delegation failure modes are:

- Main-agent implicit invocation before approval.
- Recursive delegation.
- Missing registry or capability map.
- Undefined permission model.
- Subagent output accepted without main-agent and Checker review.
- Missing audit trail.
- Hidden network, secrets, PR, worktree, release, or deployment behavior.

## Validation Expectations

For this risk register:

- `npm run brain:health`
- `npm run brain:index`
- `git diff --check`
- `bash scripts/diff-gate.sh` for automation-sensitive governance confidence.

## Explicit Non-Authorization

This risk register does not authorize implementation, automation activation, scheduled/background behavior, autonomous SDLC loops, worktree orchestration, automatic PR behavior, CI repair automation, developer/creator agents, dynamic subagent runtime invocation, remote services, external APIs, MCP, embeddings, vector DB, deployment, release, publication, merge, production access, private data access, secrets access, or GitHub Release creation.
