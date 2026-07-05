# Maker/Checker Example

Metadata:

| Field | Value |
| --- | --- |
| id | `agent-harness-maker-checker-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example-only illustration of the Maker/Checker loop. It is not current project state, certification evidence, or release evidence. |
| prompt | `MIP-E4-PHASE-04-IMPLEMENT` |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Scope

This example shows how a local documentation-only Agent Harness task can move through the Maker/Checker loop. It does not describe product runtime behavior and does not approve publication, merge, deployment, release, or automation.

## Example Goal

| Field | Example value |
| --- | --- |
| Objective | Add a documentation-only Agent Harness contract. |
| Allowed scope | Add or update local `.ai/brain/agent_harness/` documentation for the requested phase. |
| Forbidden scope | Product runtime behavior, dependencies, CI changes, automation, external services, MCP, embeddings, vector databases, publication, merge, deployment, release. |
| Review requirement | Checker review before claiming local acceptance. |
| Validation | Parse any schema files, run AI Brain health/index checks, run diff hygiene, and run full local gate when governance or release-sensitive policy changes. |

## Example State Trace

| State | Example evidence |
| --- | --- |
| `goal_defined` | Goal identifies objective, allowed scope, forbidden scope, required validation, stop conditions, review, memory, and handoff requirement. |
| `context_intake_complete` | Agent reads active harness contracts, governance source map, validation profiles, and active epic workspace. |
| `source_inspection_complete` | Agent inspects direct source files rather than relying only on generated context. |
| `maker_work_in_progress` | Maker adds the requested local contract files and updates active epic workspace state. |
| `maker_handoff_ready` | Maker records changed files, source evidence, validation evidence, blockers, warnings, risks, and next action. |
| `checker_review_in_progress` | Checker reviews scope, source authority, diff, validation, blockers, warnings, and readiness language. |
| `checker_pass` | Checker finds no blockers for the local task. |
| `accepted` | Local task is complete, but phase certification and publication remain separate gates. |

## Example Checker Outcomes

| Outcome | Example reason | Required next step |
| --- | --- | --- |
| `checker_pass` | Required files exist, validation passed, no blockers, no overclaiming. | Local task can be accepted. |
| `checker_conditional_pass` | A non-blocking limitation is recorded, such as native production validation being irrelevant to a docs-only task. | Record condition and avoid broader readiness claims. |
| `checker_fail` | A future phase artifact was added or local validation was overclaimed as release readiness. | Maker rework and validation rerun. |
| `maintainer_review_required` | Source classification or release-sensitive wording is ambiguous. | Maintainer reviews before acceptance. |
| `blocked` | Required approval, source evidence, or validation is missing and affects done criteria. | Stop until evidence or approval exists. |

## Example Handoff Summary

- Files changed: local Agent Harness docs only.
- Direct source read: active harness contracts, governance source map, validation profiles, epic workspace.
- Generated output used: none, or advisory output used only for routing with direct source follow-up.
- Validation: schema parse when applicable, AI Brain index/health, diff hygiene, full gate when required.
- Blockers: none for local acceptance.
- Warnings: local acceptance does not equal phase certification, PR readiness, merge readiness, release readiness, production readiness, public readiness, native readiness, or GitHub Release approval.
- Next action: run checker prompt for the phase.

## Forbidden Example Content

Do not include secrets, credentials, authorization headers, private user data, payment data, production data, raw transcripts without approval, or unnecessary full source dumps in a handoff.
