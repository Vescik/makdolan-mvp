# Epic 6 Subagent Output Merge Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-subagent-output-merge-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines output validation, merge policy, conflict resolution, and hallucinated-authority handling for Epic 6 subagent outputs. |
| domain | Agent harness subagents |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Subagent output is advisory until the main agent validates it against direct sources, contracts, authority limits, stop conditions, and review requirements. This model defines how the main agent accepts, rejects, partially accepts, or defers subagent output.

## Merge Preconditions

The main agent must not merge or rely on subagent output unless:

- The delegation request and audit record exist.
- The subagent has complete registry fields.
- The output follows `subagent_output_contract.md`.
- The output names sources inspected and commands run or skipped.
- Warnings and blockers are separated.
- Authority and approval claims are source-backed.
- Stop conditions are reported.
- Required review level is satisfied or recorded as pending.

## Merge Decisions

| Decision | Meaning | Required action |
| --- | --- | --- |
| `accept` | Output is source-backed, in scope, and review-complete. | Main agent may integrate conclusions with attribution. |
| `accept-with-warnings` | Output is usable but has non-blocking warnings. | Record warning IDs and residual risk. |
| `partial-accept` | Some findings are valid and others are unsupported or out of scope. | Integrate accepted portions only and list rejected portions. |
| `defer` | Output needs more review, evidence, or approval. | Do not use as acceptance evidence. |
| `reject` | Output violates scope, contract, authority, evidence, or stop rules. | Do not use; audit rejection. |
| `block` | Output identifies or contains P0/P1 blocker, forbidden capability, fake approval, secret/private data risk, or unsafe action. | Stop current flow and escalate. |

## Conflict Resolution

When subagents disagree, the main agent must:

1. Identify the conflicting claims.
2. Classify each claim as source-backed, inferred, advisory, generated, memory-backed, or unsupported.
3. Prefer canonical source files over advisory, generated, memory, archive, template, or subagent output.
4. Prefer current source evidence over stale reports.
5. Prefer stricter stop conditions when safety boundaries conflict.
6. Require Checker review for unresolved P0/P1, authority, security, release, or source-of-truth conflicts.
7. Defer or block when the correct resolution is unclear.

## Hallucinated-Authority Handling

Reject or block output when it:

- Claims approval without an approval record.
- Treats a prompt, template, schema, registry entry, or plan as approval.
- Claims active runtime delegation when only planning/scaffolding exists.
- Claims authority beyond the parent or current phase.
- Claims it may create child agents directly.
- Claims it may use network, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, secrets, private data, or production data without later explicit approval.
- Claims PR, workflow, deployment, release, merge, publication, GitHub Release, or protected-branch authorization.
- Promotes generated, advisory, memory, review, or subagent output to source-of-truth without governance acceptance.

## Output Merge Record

Every material merge decision should record:

- Merge ID.
- Agent IDs involved.
- Delegation request IDs.
- Sources inspected by main agent.
- Accepted findings.
- Rejected findings.
- Deferred findings.
- Conflicts and resolution.
- Hallucinated-authority check result.
- Stop conditions triggered.
- Review requirement and status.
- Final decision.

## Review Requirements By Output Type

| Output type | Minimum review |
| --- | --- |
| Planning recommendation | Main-agent review. |
| Governance artifact | Main-agent plus Maintainer/Governance review when durable. |
| Checker-style findings | Checker or main-agent acting in checker stance; direct source inspection required. |
| Local validation evidence | Main-agent review of command, result, and key output. |
| Memory update | Maintainer/Governance or memory-rule review. |
| Source-write proposal | Checker and human approval before write if approval is required. |
| Runtime invocation output | Future-gated; requires named approval, audit, and review. |
| Release/deployment readiness | Release/human review; no execution authorization by itself. |

## Blockers

Output merge is blocked by:

- Missing output contract sections.
- Missing source evidence.
- Missing required review.
- Missing approval for authority used.
- Secret/private/production data exposure.
- Forbidden capability attempt.
- Unresolved P0/P1 finding.
- Unresolved source-of-truth conflict.
- Hallucinated approval or readiness claim.
- Audit record missing or incomplete.

## Phase 03 Merge Boundary

Phase 03 may merge these planning and schema artifacts into local AI Brain governance. It does not merge live runtime subagent output because no subagent runtime invocation is activated.
