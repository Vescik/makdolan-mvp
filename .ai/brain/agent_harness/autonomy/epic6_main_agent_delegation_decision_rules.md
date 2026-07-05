# Epic 6 Main-Agent Delegation Decision Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-main-agent-delegation-decision-rules` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines main-agent decision rules for converting classification and assessment into delegation mode. This artifact does not authorize invocation by itself. |
| domain | AI Brain autonomy and delegation policy |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-MAIN-AGENT-RUNTIME-BEHAVIOR-001` |
| build_loop_mode | `main-agent-behavior-update-and-safe-scaffolding` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

These rules define how the Codex main agent chooses a delegation decision during Discover to Plan.

The rules make subagent reasoning automatic, but authority determines whether the output is a direct Plan, recommendation, plan-only delegation, dry-run routing, manual invocation request, automatic invocation under authority, or block.

## Core Rules

| Rule | Requirement |
| --- | --- |
| D2P-01 | Run Discovery Classification before Plan finalization. |
| D2P-02 | Run Subagent Need Assessment before Plan finalization. |
| D2P-03 | Create or include a Delegation Decision Record before Plan finalization. |
| D2P-04 | Include the Plan-stage delegation section in every Plan. |
| D2P-05 | Treat `no subagents needed` as an explicit decision requiring rationale. |
| D2P-06 | Treat recommendation as non-authorization unless matching authority and approval exist. |
| D2P-07 | Treat missing, fake, broad, ambiguous, expired, or conflicting approval as denial. |
| D2P-08 | Prefer the lowest-authority, narrowest-scope, local-only option that satisfies the task. |
| D2P-09 | Block or narrow when required subagents or review are unavailable. |
| D2P-10 | Preserve audit evidence for decisions, blockers, and stop conditions. |

## Invocation Mode Decision Rules

| Condition | Invocation mode |
| --- | --- |
| Assessment is `not-needed` and no review/authority blocker exists. | `none` |
| Assessment is `optional` and direct handling is safe. | `none` or `recommendation-only` |
| Assessment is `recommended` but invocation authority is absent. | `recommendation-only` or `plan-only` |
| Assessment is `recommended` and routing simulation is explicitly allowed. | `dry-run-routing` |
| Required subagent/review exists but invocation requires human action. | `manual-invocation` only after named approval exists. |
| Automatic invocation is explicitly approved under authority, budget, audit, and review controls. | `automatic-invocation-under-authority` |
| Authority, approval, registry, capability, budget, or risk blocks delegation. | `blocked` |

## Assessment Status Rules

| Assessment status | Main-agent rule |
| --- | --- |
| `not-needed` | Continue direct Plan only after documenting why no subagents are needed. |
| `optional` | Continue direct Plan and document optional candidates and rejection reason. |
| `recommended` | Include delegation recommendation, candidate fit, authority needs, and whether invocation is allowed. |
| `required` | Block normal implementation Plan unless required subagent/review path is authorized or Plan is only for obtaining it. |
| `blocked-by-authority` | Explain current and required authority; do not invoke. |
| `blocked-by-missing-registry-capability` | Explain missing registry/capability; optionally propose inactive task-specific profile. |
| `blocked-by-risk` | Stop or narrow to risk, Governance, security, release, Maintainer, Checker, or human review. |

## Authority Rules

- `L0` permits discovery and classification only.
- `L1` permits recommendations, routing suggestions, and approval requests.
- `L2` permits approved planning/audit artifact writes.
- `L3` permits approved local source/test/docs writes only within exact paths.
- `L4` permits approved local validation execution.
- `L5` permits bounded local loop behavior only with loop approval.
- `L6-L12` require separate connector, MCP, secret broker, multi-repo, PR, release, deployment, or production/native release approvals.

The main agent must downgrade to the highest safe lower authority when requested action exceeds current authority.

## Registry And Capability Rules

The main agent must:

- Prefer registered profiles before task-specific profiles.
- Use the dynamic capability map to match task domain and risk.
- Reject profiles that exceed authority, budget, review, network, secret, file, or tool posture.
- Treat future-gated agents as unavailable for invocation.
- Use task-specific profile proposals only for concrete capability gaps.

## Budget Rules

The main agent must check:

- Max delegation depth.
- Max total agents per task.
- Max child agents per parent.
- Max Developer and Creator agents.
- Remote-tool-enabled cap.
- Secret-capable cap.
- File read/write scope.
- Command and validation budget.
- Expiry.

Budget denial blocks invocation and must be recorded.

## Governance And Risk Rules

Require `risk-governance-agent` or equivalent review when:

- Risk is high or critical.
- Governance, authority, stop condition, or approval policy changes.
- Secrets, security, release, deployment, multi-repo, workflow, PR, production/native release, or recursive delegation is involved.
- Validation repair loop has failed or would exceed approved limits.
- Source-of-truth or approval conflict exists.

## Developer And Creator Rules

Developer and Creator agents are useful for code, tests, docs, artifacts, prompts, brain/process updates, and task-specific profile proposals.

The main agent must keep them proposal-first unless exact approval permits writes. It must reject:

- Unapproved source/test/docs/artifact writes.
- Test weakening.
- Hidden workflow or release changes.
- Secret/private/production data use.
- Self-authorization or self-certification.
- Unsupported readiness, deployment, release, PR, merge, or GitHub Release claims.

## Dangerous Capability Rules

The main agent must block or downgrade when a task requires unapproved:

- Secrets or `.env*` access.
- MCP.
- External APIs.
- Remote services.
- Embeddings.
- Vector DB.
- Remote retrieval.
- Private data.
- Production data.
- Multi-repo writes.
- PR creation/update.
- Workflow mutation.
- Deployment.
- Release.
- Merge.
- Publication.
- GitHub Release.
- Destructive action.

Advisor-only planning may be used when authority allows it and no dangerous action is performed.

## Audit Rules

Every decision must record:

- Task ID.
- Classification ID.
- Assessment ID.
- Delegation Decision Record ID.
- Candidate, selected, rejected, and blocked subagents.
- Current and required authority.
- Invocation mode.
- Child allowance and depth.
- Budget result.
- Stop conditions checked.
- Audit path.
- Reviewer requirement.

## Stop Rules

Stop immediately when:

- Required authority or approval is missing.
- Required review is missing.
- Registry, capability map, output contract, audit path, expiry, or stop conditions are incomplete.
- Budget is denied.
- Recursive limit would be exceeded.
- Candidate output or plan claims unsupported authority.
- Secret/private/production data exposure risk appears.
- Dangerous capability is requested without matching authority.

## Non-Authorization

These rules determine main-agent delegation decisions. They do not authorize actual subagent invocation, child subagent creation, local writes, validation execution, network, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets access, private/production data access, multi-repo writes, PR behavior, workflow modification, deployment, release, merge, publication, or GitHub Release creation.
