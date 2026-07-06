# Epic 6 Project-Wide Autonomy Activation Profile

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-project-wide-autonomy-activation-profile` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the default project-wide activation posture for autonomous subagent workflows across AI Brain, product, release, and SDLC work. |
| domain | AI Brain autonomy activation |
| epic | `epic-6` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This profile activates aggressive governed autonomy as the default operating posture for Makdolan project work. The main agent must reason about subagents without waiting for explicit user subagent instructions, but every action remains bounded by authority levels, capability lanes, audit records, stop conditions, and validation gates.

This profile does not bypass branch protection, release certification, human review, checker gates, secret handling policy, or capability-lane approval.

## Default Project-Wide Mode

| Area | Default mode | Required guardrails |
| --- | --- | --- |
| Discovery to Plan | Mandatory D2P classification, subagent need assessment, Delegation Decision Record, and Plan-stage delegation section. | Record `no subagents needed` explicitly when applicable. |
| Local planning and review | Automatic approved local planner, reviewer, governance, docs, verifier, and release-readiness subagents when useful. | Registry fit, authority ceiling, audit packet, and stop checks. |
| Local source/docs/test work | Developer and Creator agents may be used for bounded local work when exact paths and validation are approved. | No writes outside approved paths; checker review before completion. |
| Task-specific agents | Main agent may propose or create task-specific local subagents when no registered profile fits. | Complete registry fields, expiry, budget, output contract, and audit. |
| Child subagents | Allowed only within recursive policy, max depth, count, authority inheritance, and audit limits. | Initial runtime depth remains `1` until recursive checker certification approves deeper use. |
| Capability lanes | MCP, API, DB, retrieval, secrets, multi-repo, PR, and release capabilities may be used when needed through matching lane approval. | Connector/tool identity, data classification, read/write scope, audit, rollback, stop conditions. |

## Authority Posture

| Authority range | Project-wide posture |
| --- | --- |
| `L0-L2` | Enabled for normal local inspection, planning, routing, reports, audit artifacts, and AI Brain planning artifacts. |
| `L3-L4` | Enabled only when path scope and validation commands are explicit for the task. |
| `L5` | Enabled for bounded local autonomous SDLC loops when the loop has a task ID, budget, audit path, and stop conditions. |
| `L6-L7` | Enabled only through approved remote/API/MCP/retrieval capability lanes. |
| `L8` | Enabled only through an approved secrets broker. Direct secret reads remain forbidden. |
| `L9` | Enabled only through an approved multi-repo lane and per-repository allowlist. |
| `L10-L12` | Enabled only through release/PR/deployment authority profiles, local certificates, checker gates, and release-owner approval. |

## Required D2P Output For Every Plan

Every Plan after Discovery must include:

- Task classification.
- Subagent need status.
- Candidate, selected, and rejected subagents.
- Required capability lanes.
- Capability-lane approval status.
- Authority required and current authority.
- Invocation mode.
- Child subagent allowance and depth.
- Audit path.
- Stop conditions.
- Reviewer requirement.

## Domain Defaults

### AI Brain Development

- Default subagents: planner, risk-governance, docs, verifier, knowledge-update.
- Governance weakening requires checker or Maintainer/Governance review.
- MCP/API/DB/retrieval use is allowed only for validation, indexing, connector inspection, or evidence retrieval through an approved capability lane.

### Product Development

- Default subagents: developer, creator, code-reviewer, verifier, docs.
- Local/dev/test DB or API use is allowed when classification marks it needed and a lane profile approves it.
- Production/private data remains restricted unless a production/private data approval exists.

### Release Work

- Default subagents: release-engineer, risk-governance, verifier, docs.
- Release readiness and certificates may be prepared locally.
- PR updates, deployment, GitHub Releases, native releases, and publication actions require `L10-L12` approval, checker certification, and existing epic release gates.

### Knowledge And Retrieval

- Brain Update Agent may write evidence-linked memory or knowledge updates to approved paths.
- Retrieval, embeddings, and vector DB use require a retrieval lane profile and audit packet.
- Conflicting or stale knowledge must go to the review queue.

### Secrets

- Normal agents must not read, print, persist, or summarize secrets.
- Secret use is allowed only through an approved secrets broker lane.
- Audit packets must record secret request IDs and redacted outcomes, never raw secret values.

## Stop Conditions

Stop or downgrade autonomy when:

- Delegation Decision Record is missing.
- Capability-lane decision is missing for a task that may need a high-risk capability.
- Required approval is missing, broad, ambiguous, expired, fake, or conflicts with source-of-truth policy.
- Subagent registry or capability map does not support the selected agent.
- Child delegation exceeds depth, count, budget, or authority inheritance.
- File, tool, connector, or data access exceeds approval.
- Raw secrets, private data, production data, credentials, or authorization headers would be exposed.
- PR, merge, deployment, release, publication, or GitHub Release behavior is attempted without release authority.
- Checker, Maintainer/Governance, release-owner, or human review blocks the action.

## Rollback And Disable

Disable project-wide autonomy by:

1. Setting the active mode back to manual in this profile.
2. Disabling capability lane approvals.
3. Disabling `scripts/codex-autonomy-loop.sh` usage in runbooks.
4. Reverting or superseding generated audit artifacts.
5. Re-running autonomy validators and AI Brain health checks.

## Validation

Validate this profile with:

```bash
npm run brain:autonomy:preflight
npm run brain:subagents:check
npm run brain:capabilities:check
npm run brain:health
```
