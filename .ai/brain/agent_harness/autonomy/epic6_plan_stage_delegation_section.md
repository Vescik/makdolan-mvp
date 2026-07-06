# Epic 6 Plan-Stage Delegation Section

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-plan-stage-delegation-section` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines the required delegation section for every Plan produced after Discovery. |
| domain | AI Brain planning workflow |
| epic | `epic-6` |
| prompt_id | `MIP-E6-SUPP-D2P-DELEGATION-DECISION-RECORD-001` |
| build_loop_mode | `planning-contract-and-audit-model` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Every Plan produced after Discovery must include a Plan-stage delegation section. The section records the Delegation Decision Record in a concise form that can be reviewed before implementation or loop execution.

This section is required even when the answer is `no subagents needed`.

## Required Plan Section

Every Plan must include this section before implementation steps:

```text
Delegation Decision:
- Task ID:
- Discovery classification:
- Subagent need status:
- Invocation mode:
- Candidate subagents:
- Selected subagents:
- Rejected subagents:
- Reason:
- Authority required:
- Current authority:
- Child subagents:
- Delegation depth allowed:
- Expected outputs:
- Required capability lanes:
- Capability-lane approval status:
- Stop conditions checked:
- Audit reference:
- Reviewer requirement:
```

Plans may add more detail, but they must not omit these fields.

## Plan Behavior By Delegation Decision

| Decision | Plan-stage behavior |
| --- | --- |
| No subagents needed | Continue with a simple Plan. The delegation section must explicitly state `no subagents needed` and explain why. |
| Optional | Continue with direct main-agent Plan, plus optional delegation note and rejected/optional candidates. |
| Recommended | Include a delegation plan or recommendation, selected/rejected candidates, expected outputs, authority needed, and invocation mode. |
| Required | Do not proceed as a normal implementation Plan until required subagent/review path is available. Plan may only cover how to obtain review/approval or reduce scope. |
| Blocked | Explain blocker, authority required, missing registry/capability/risk gate, and safe next step. Do not imply invocation. |

## Invocation Mode Integration

| Invocation mode | Required Plan wording |
| --- | --- |
| `none` | State that no subagents are needed and why. |
| `recommendation-only` | State that delegation is recommended but not invoked. |
| `plan-only` | State that delegation steps are advisory planning only. |
| `dry-run-routing` | State that routing is simulated only and no subagent is invoked. |
| `manual-invocation` | State the exact approval and authority required before any invocation. |
| `automatic-invocation-under-authority` | State that this is future/high-authority and cannot be inferred from planning text. |
| `blocked` | State blocker and required remediation before delegation or implementation. |

## Required Blocking Behavior

The Plan must block or narrow scope when:

- Required subagents or equivalent review are missing.
- Authority or approval is missing, fake, broad, ambiguous, expired, or conflicting.
- Required registry or capability-map entry is missing.
- Child subagent request exceeds depth, count, budget, authority, or review limits.
- Risk requires Governance, security, release, Maintainer, Checker, or human review.
- The task would require unapproved secrets, private/production data, MCP, external APIs, remote services, embeddings, vector DB, remote retrieval, multi-repo writes, PR behavior, workflow modification, deployment, release, merge, publication, or GitHub Release creation.
- The task would require MCP, external APIs, databases, retrieval, embeddings, vector DB, secrets, multi-repo work, PR behavior, deployment, or release behavior and the Plan omits the matching capability-lane decision.

## Audit Linkage

The Plan-stage delegation section must link or embed:

- Discovery Classification ID.
- Subagent Need Assessment ID.
- Delegation Decision Record ID.
- Audit log path or `plan-local`.
- Capability-lane audit packet path when a restricted capability is needed.
- Reviewer requirement.
- Stop conditions checked.

When a durable audit file is not written, `plan-local` is acceptable for a short-lived plan, but the Plan text must still include the full decision section.

## Non-Authorization

The Plan-stage delegation section documents planning intent and blockers. It does not authorize subagent invocation, child creation, local writes, validation execution, connector use, database access, secret access, PR behavior, workflow changes, deployment, release, merge, publication, or GitHub Release creation.
