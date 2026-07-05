# Epic 6 Discover To Plan Delegation Flow

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-discover-to-plan-delegation-flow` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the ordered Discover to Plan delegation flow for the Codex main agent. This flow does not activate uncontrolled runtime delegation by itself. |
| domain | AI Brain autonomy and planning workflow |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-MAIN-AGENT-RUNTIME-BEHAVIOR-001` |
| build_loop_mode | `main-agent-behavior-update-and-safe-scaffolding` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This flow defines the required ordered behavior for main-agent delegation reasoning during Discover to Plan.

The flow must run before Plan finalization even when the final decision is `no subagents needed`.

## Flow Stages

| Step | Stage | Main-agent action | Output |
| --- | --- | --- | --- |
| 1 | Receive task | Capture user request, scope, phase, constraints, forbidden actions, and current authority context. | Task intake notes. |
| 2 | Enter Discover | Inspect local source-of-truth files and avoid secrets/private/production data. | Source list and assumptions. |
| 3 | Classify task | Classify task type, complexity, risk, domains, uncertainty, validation, security, release, cross-functional impact, and independent review need. | Discovery Classification. |
| 4 | Perform Subagent Need Assessment | Use the assessment matrix to decide `not-needed`, `optional`, `recommended`, `required`, or blocked status. | Subagent Need Assessment. |
| 5 | Check authority level | Compare current authority with required authority and approval state. | Authority decision or blocker. |
| 6 | Check registry/capability map | Match candidate subagents to registry and capability map; detect missing/future-gated agents. | Candidate/selected/rejected/blocked subagent list. |
| 7 | Check delegation budget | Check agent count, depth, child count, Developer/Creator caps, remote-tool caps, secret-capable caps, file/tool scope, and expiry. | Budget decision or blocker. |
| 8 | Decide invocation mode | Choose `none`, `recommendation-only`, `plan-only`, `dry-run-routing`, `manual-invocation`, `automatic-invocation-under-authority`, or `blocked`. | Invocation mode. |
| 9 | Create Delegation Decision Record | Record task, classification, assessment, authority, candidates, child allowance, outputs, risks, stops, audit path, and reviewers. | Delegation Decision Record. |
| 10 | Enter Plan with delegation section | Include the Plan-stage delegation section before implementation steps. | Plan with delegation decision. |

## Flow Decision Table

| Assessment status | Default invocation mode | Plan effect |
| --- | --- | --- |
| `not-needed` | `none` | Continue direct Plan with explicit no-subagents rationale. |
| `optional` | `none` or `recommendation-only` | Continue direct Plan with optional delegation note. |
| `recommended` | `recommendation-only`, `plan-only`, or approved invocation mode | Include delegation recommendation and authority status. |
| `required` | `plan-only`, approved invocation mode, or `blocked` | Block normal implementation Plan until required review/delegation path exists. |
| `blocked-by-authority` | `blocked` | Explain required authority and safe next step. |
| `blocked-by-missing-registry-capability` | `blocked` | Explain missing profile/capability and optional inactive task-specific profile proposal. |
| `blocked-by-risk` | `blocked` | Stop or narrow to risk/governance/security/release/human review. |

## Authority Gate

Authority determines whether the main agent produces a recommendation, a plan, a dry-run routing result, a manual invocation request, an automatic invocation action under policy, or a block.

| Authority posture | Flow result |
| --- | --- |
| `L0` | Discover and classify only; no invocation. |
| `L1` | Recommend, reject, or block delegation; no invocation. |
| `L2` | Write approved planning/audit artifacts; no source writes or invocation unless separately approved. |
| `L3-L4` | Local writes/validation only when exact approval exists; subagent writes/validation remain gated. |
| `L5` | Bounded local loop only with loop approval and D2P record before execution. |
| `L6-L12` | Higher-risk behavior requires specific connector, secret, multi-repo, PR, release, deployment, or production approval. |

## Task-Specific Profile Flow

The main agent may propose a task-specific subagent profile only when:

1. A real capability gap exists.
2. Existing registry profiles cannot safely handle the task.
3. The proposed profile is narrower than broadening an existing profile.
4. Required registry fields are complete.
5. Budget and authority checks pass for proposal.
6. Review requirement and expiry are recorded.
7. The profile remains inactive until approved.

## Child Subagent Flow

Child subagents are request-only unless explicit authority permits actual creation/invocation.

The main agent must:

1. Check parent authority and inheritance.
2. Check max delegation depth.
3. Check max child count and total agent count.
4. Check Developer/Creator, remote-tool, and secret-capable caps.
5. Check registry/capability fit.
6. Check audit path, output contract, expiry, and stop conditions.
7. Record decision in the Delegation Decision Record.

When any child check fails, child allowance is `blocked` and delegation depth allowed is reduced to the highest safe value, usually `0`.

## Dangerous Capability Flow

When secrets, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, private data, production data, multi-repo writes, PR behavior, workflow modification, deployment, release, merge, publication, or GitHub Release are involved:

1. Classify the task as high-risk or critical as appropriate.
2. Require Governance/Risk review or block.
3. Check exact authority level and approval.
4. Use advisor-only planning when safe.
5. Stop before action if authority is missing.

## Audit Events

The flow should produce or reference audit events for:

- `task_intake_recorded`
- `risk_domain_classified`
- `authority_checked`
- `registry_lookup_completed`
- `capability_map_matched`
- `budget_reserved` or `budget_denied`
- `subagent_invocation_blocked` when applicable
- `child_subagent_requested` or `child_subagent_denied` when applicable
- `stop_conditions_checked`
- `merge_decision_recorded` when outputs are later reviewed

For plan-only records, `plan-local` is acceptable as the audit path when a durable audit file is not written.

## Stop Conditions

The flow stops or downgrades when:

- Authority or approval is missing, fake, broad, ambiguous, expired, or conflicting.
- Required subagent or equivalent review is unavailable.
- Registry or capability map is missing for a required subagent.
- Budget cannot be reserved.
- Recursive delegation would exceed limits.
- Dangerous capability is requested without matching authority.
- Output would bypass required review or promote unsupported authority.
- Any artifact would contain secrets, private data, production data, credentials, auth headers, remote payloads, or raw private transcripts.

## Non-Authorization

This flow structures main-agent behavior. It does not authorize actual subagent invocation, child subagent creation, local writes, validation execution, network, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets access, private/production data access, multi-repo writes, PR behavior, workflow modification, deployment, release, merge, publication, or GitHub Release creation.
