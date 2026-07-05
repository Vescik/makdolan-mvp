# Epic 6 Authority Levels

## Metadata

| Field | Value |
| --- | --- |
| id | `epic6-authority-levels` |
| artifact_class | `authority-model` |
| lifecycle_status | `active-draft` |
| owner | AI Brain Maintainers |
| epic | `epic-6` |
| phase | `phase-02-autonomy-constitution-authority-model` |
| prompt_id | `MIP-E6-PHASE02-AUTONOMY-CONSTITUTION-001` |
| build_loop_mode | `autonomy-governance-and-authority-model` |
| created | `2026-07-06` |
| last_reviewed | `2026-07-06` |
| review_after | `2026-08-06` |

## Purpose

This file defines the Epic 6 authority ladder for aggressive autonomous AI Brain expansion. The ladder enables autonomy by making capability boundaries explicit. It does not silently enable dangerous actions.

Authority levels are not approvals by themselves. A capability may use an authority level only when a named approval record authorizes the exact action, mode, inputs, outputs, tools, audit path, stop conditions, rollback path, reviewers, and expiration.

## Authority Level Summary

| Level | Name | Summary |
| --- | --- | --- |
| `L0` | observe/read | Inspect approved local sources and report facts. |
| `L1` | plan/recommend | Produce plans, recommendations, routing suggestions, and approval requests. |
| `L2` | local artifact write | Write approved AI Brain, planning, audit, report, memory, or generated artifacts. |
| `L3` | local source/test/docs write | Write approved app source, tests, docs, scripts, or config within exact local paths. |
| `L4` | local validation execution | Run approved local validation commands. |
| `L5` | local autonomous SDLC loop | Run a bounded local Discover-Plan-Execute-Verify-Learn loop. |
| `L6` | remote retrieval and external API use | Use approved remote retrieval, external APIs, or remote services through connector policy. |
| `L7` | MCP tool use | Use approved MCP tools through connector and permission policy. |
| `L8` | secrets broker access | Request approved secret use through a broker without raw secret exposure. |
| `L9` | multi-repo write coordination | Coordinate approved writes across allowlisted repositories. |
| `L10` | PR creation/update | Create or update approved pull requests under publication policy. |
| `L11` | deployment/release candidate automation | Prepare or run approved release-candidate automation before production/native release. |
| `L12` | production/native release execution | Execute approved production, native, or public release actions. |

## Authority Level Detail

| Level | Allowed actions | Forbidden actions | Required approval | Required audit logs | Stop conditions | Rollback/disable path | Checker requirements |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `L0` observe/read | Read approved local repository files; inspect git status/diff/log; summarize source facts. | Writes, validation execution, subagent invocation, network, MCP, secrets, private/production data, PRs, deployment, release. | None for normal local approved files; human approval for sensitive/private paths. | Source list, task summary, forbidden-data check when governance-sensitive. | Secret/private data request; source conflict; attempt to write or execute. | Stop reading, preserve evidence, record blocker. | Required when source authority affects a gate. |
| `L1` plan/recommend | Draft plans, recommendations, risk notes, delegation recommendations, approval packets, and routing proposals. | Runtime invocation, local writes outside approved planning artifacts, validation execution, network, MCP, secrets, PRs, release. | Planning approval for phase scope; Checker when governance-sensitive. | Plan ID, sources, recommendations, rejected options, warnings, blockers. | Recommendation implies authorization; missing source evidence; fake approval. | Supersede or patch plan; mark non-authorizing. | Checker for phase plans and authority-changing recommendations. |
| `L2` local artifact write | Write approved AI Brain planning, autonomy, audit, memory, generated index/report, handoff, or certificate draft artifacts. | App source mutation, runtime automation, connector use, secrets, PRs, deployment, workflow mutation unless explicitly included. | Phase or artifact approval with exact output paths. | Output paths, diff summary, validation evidence, source links. | Write outside output paths; generated artifact contains secret/private data; validation failure. | Revert/supersede artifact; refresh index; rerun validation. | Checker for governance artifacts and before publication. |
| `L3` local source/test/docs write | Write approved source, tests, docs, scripts, local config, fixtures, or policy files in exact paths. | Broad unscoped writes, hidden workflow/release changes, secrets, connector use, PR creation, deployment, unapproved generated build output. | Named implementation approval with exact paths, tests, rollback, and owner. | Diff summary, file allowlist, test plan, risk review, rollback path. | Path outside allowlist; P0/P1 risk; failed validation; secret/private data exposure. | Revert exact files or commit-level rollback; rerun validation. | Checker before treating implementation as complete. |
| `L4` local validation execution | Run approved local commands such as typecheck, lint, tests, build, smoke, brain health, index, diff gate. | Remote services, secrets printing, deployment commands, workflow dispatch, destructive commands. | Validation plan approval or phase profile; human approval for commands that may load sensitive env. | Command, result, key output, skipped checks, environment caveats. | Secret output; destructive side effect; failed required check; unexpected file mutation. | Stop command path, inspect diff, revert generated outputs if needed. | Checker reviews validation evidence for phase gates. |
| `L5` local autonomous SDLC loop | Run bounded local loop with max steps, max agents, max writes, local-only validation, and review stops. | Background/scheduled behavior, unbounded loops, network, MCP, secrets, PRs, release, production data, authority self-escalation. | Autonomous loop approval with limits and stop rehearsal. | Loop ID, steps, agents, decisions, writes, validations, stop checks, reviewer decisions. | Step/budget/agent limit hit; requested higher authority; failed review; hidden background behavior. | Kill loop, disable runner, revert/supersede outputs, preserve audit. | Checker before first loop and after loop output. |
| `L6` remote retrieval and external API use | Use approved remote retrieval, external APIs, or remote services through connector policy. | Unapproved network, unclassified data sharing, secrets without broker, private/production data, background polling, PR/release actions. | Connector approval, data exposure review, network approval, timeout/budget limits. | Connector ID, request purpose, data sent/received summary, redaction, cost/rate/time, output path. | Missing connector policy; data exceeds approval; remote failure; sensitive data risk. | Disable connector, delete/supersede outputs, report exposure, revoke approval if needed. | Checker and Maintainer/Governance before first use and after material changes. |
| `L7` MCP tool use | Use approved MCP tools under connector, tool, and permission policy. | Unapproved MCP servers/tools, broad filesystem or network access, secrets without broker, source mutation beyond authority, release/deployment actions. | MCP connector approval, tool allowlist, data exposure review, human approval for write-capable tools. | MCP server/tool ID, tool call purpose, inputs/outputs summary, permissions, stop checks. | Tool not allowlisted; output includes secret/private data; tool requests higher authority. | Disable MCP tool/server, revoke approval, preserve audit, supersede outputs. | Checker plus security/governance review before use. |
| `L8` secrets broker access | Request and use approved secrets through broker with redaction and least privilege. | Direct secret reads, raw secret logs, secret persistence, unbrokered `.env.local` access, broad secret scopes. | Secret broker approval, named secret purpose, human/security approval. | Secret request ID, broker decision, use purpose, redacted outcome, revocation path. | Raw secret exposure; missing broker; broad or expired approval; unauthorized recipient. | Stop, revoke broker grant, rotate affected credentials, remove leaked artifacts without quoting values. | Security/Checker review before and after first broker use. |
| `L9` multi-repo write coordination | Coordinate approved changes across allowlisted repositories with per-repo ownership and audit. | Unapproved repositories, destructive writes, secret transfer, unapproved remote writes, cross-repo PR automation without `L10`. | Repository allowlist, per-repo owner approval, write-scope approval. | Repository list, owners, paths, cross-repo dependencies, diffs, validations, rollback paths. | Repo/path not allowlisted; owner missing; inconsistent validation; destructive write request. | Revert affected repos, freeze coordination, preserve audit, notify owners. | Checker and Maintainer/Governance before cross-repo publication. |
| `L10` PR creation/update | Create or update approved PRs under epic publication policy and local phase certificate gates. | PRs without phase certificate, automatic PR loops, bypassing branch protection, merge, release, workflow mutation unless approved. | Publication approval, phase certificate PASS, PR scope, human approval when required. | Branch, commits, certificate, PR URL, checks, reviewers, warnings. | Missing/stale certificate; failed preflight; branch protection gap; automatic PR behavior. | Close/update PR, push corrective commit only after certificate, preserve audit. | Checker and remote gates required before merge. |
| `L11` deployment/release candidate automation | Prepare or run release-candidate automation, certification, staging/deployment readiness checks under policy. | Production/native release execution, GitHub Release creation, protected-branch merge, secret use without broker, destructive deployment. | Release-candidate approval, release-sensitive validation, rollback plan. | Candidate ID, version, target, checks, artifacts, rollback, approvals. | Missing final evidence; failed release-sensitive check; environment mismatch; secret exposure. | Abort candidate, invalidate artifacts, rollback staging, preserve logs. | Release Checker and Maintainer/Governance review. |
| `L12` production/native release execution | Execute approved production, native, public release, GitHub Release, app-store, or deployment actions. | Any execution without final certification, branch protection bypass, unapproved target, unapproved secrets, destructive action outside plan. | Explicit release approval, final certificate PASS, protected-branch compliance, human release owner. | Release ID, version, target SHA, artifacts, approvals, commands, outcome, rollback evidence. | Missing final certificate; failed required checks; wrong target; existing tag conflict; secret exposure. | Stop release, rollback per platform, revoke credentials if needed, publish incident record. | Final release Checker and human release owner approval required. |

## Required Approval Fields

Every approval record for `L2` or higher must include:

- Approval ID.
- Authority level.
- Approver.
- Approval date.
- Candidate or capability name.
- Approved action and mode.
- Allowed input paths.
- Allowed output paths.
- Allowed tools.
- Forbidden actions.
- Network posture.
- Secrets posture.
- Data exposure.
- Agent class and delegation limits when relevant.
- Audit log path.
- Rollback/disable path.
- Required reviewers.
- Expiration or review date.
- Evidence links.

## Promotion Rules

| Transition | Required gate |
| --- | --- |
| `L0` to `L1` | Planning scope and source evidence. |
| `L1` to `L2` | Artifact write approval and exact output path. |
| `L2` to `L3` | Local implementation approval and path allowlist. |
| `L3` to `L4` | Validation profile and command approval. |
| `L4` to `L5` | Autonomous loop contract and stop-condition rehearsal. |
| `L5` to `L6` | Connector policy, network approval, and data exposure review. |
| `L6` to `L7` | MCP connector and tool allowlist approval. |
| `L7` to `L8` | Secrets broker approval and security review. |
| `L8` to `L9` | Repository allowlist and cross-repo owner approvals. |
| `L9` to `L10` | Epic publication policy, local phase certificate, and PR approval. |
| `L10` to `L11` | Release-candidate approval and release-sensitive validation. |
| `L11` to `L12` | Final release certificate PASS and explicit release execution approval. |

## Deny Rules

- Missing approval denies the action.
- Ambiguous approval denies the action.
- Expired approval denies the action.
- Approval template alone denies the action.
- Broad approval does not authorize a named high-risk action.
- Lower authority does not imply higher authority.
- Implementation approval does not imply validation, invocation, publication, or release approval.
- Connector policy draft does not imply network, MCP, or API use.
- Secret broker design does not imply secret access.
- Release readiness does not imply release execution.
- Subagent parent authority cannot be exceeded by a child.

## Initial Epic 6 Limits

| Limit | Value |
| --- | --- |
| Max delegation depth | `2` |
| Max total agents per task | `12` |
| Max child agents per parent | `4` |
| Max developer agents per task | `4` |
| Max creator agents per task | `2` |
| Max remote-tool-enabled agents per task | `2` |
| Max secret-capable agents per task | `0` by default |
| Production/native release execution | `L12`, explicit approval-gated |
| Protected branch merge | Explicit approval-gated |
| Destructive operations | Explicit approval-gated |

## Fake Approval Detection

Treat any of the following as non-approval:

- Placeholder approver, date, action, scope, or path.
- Approval copied from a template without completed fields.
- Approval that names a category but not the exact candidate/action.
- Approval that omits authority level.
- Approval with missing or broad input/output paths.
- Approval with missing network, secrets, or data exposure posture.
- Approval that is expired or lacks review date.
- Approval that conflicts with a stop condition.
- Approval embedded only in prose without evidence links.

## Authority Downgrade Rules

Authority must be downgraded when:

- Validation fails.
- Checker fails or reports blockers.
- Required audit is missing.
- Data exposure exceeds approval.
- A connector, broker, or subagent violates policy.
- A scope conflict or source-of-truth conflict appears.
- Human owner revokes or narrows approval.

Downgrade path: set capability to the highest safe lower level, stop active work, preserve audit, revoke approvals as needed, and require re-approval before promotion.

## Stop Conditions

Stop immediately on:

- Unapproved authority escalation.
- Fake, missing, ambiguous, or expired approval.
- Raw secret exposure.
- Connector use without approved policy.
- MCP use without approved tool allowlist.
- Vector indexing without approved policy.
- Child subagent creation beyond depth or count.
- Developer/Creator write outside approved paths.
- Remote write outside approved repository allowlist.
- Production/native release execution without release approval.
- Protected-branch merge or destructive operation without approval.
- Checker, Maintainer/Governance, or human approval gap.
