# Epic 3 Context Intake Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-context-intake-contract` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines how Makdolan agents must consume Epic 3 search, context, and impact outputs before non-trivial work. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This contract defines how agents use Epic 3 Intelligence Layer outputs safely. Epic 3 outputs are deterministic local SDLC support. They are generated or advisory unless the specific file is marked canonical by repository governance, and they never replace direct source inspection.

## Intake Order

Use this order for non-trivial work when context is scattered, cross-domain, review-sensitive, or higher risk:

1. Define the goal contract.
2. Run `npm --silent run brain:search -- "query" --json` to locate source-aware evidence when relevant context is scattered or uncertain.
3. Read the direct source files referenced by search results before planning or editing.
4. Run `npm --silent run brain:context -- "task" --json --mode=maker --intent=<intent>` for meaningful implementation, planning, or documentation changes.
5. Run `npm --silent run brain:context -- "task" --json --mode=checker --intent=<intent>` for checker-only, acceptance, certification, or review tasks.
6. Run `npm --silent run brain:impact -- "change" --json` for shared domain logic, navigation, persistence, API contracts, CI, release, security, automation, AI Brain governance, broad workflow contracts, or broad multi-file work.
7. Carry forward contradictions, gaps, weak evidence, stale evidence, blocked evidence, missing metadata, owner role, validation status, stop conditions, `safe_to_proceed`, and `human_review_required`.
8. Confirm final claims against canonical sources, source code, tests, scripts, active epic workspace files, and validation output.

## When Each Epic 3 Command Is Required

| Command | Required when | Not enough by itself |
| --- | --- | --- |
| `brain:search --json` | Context is scattered, source ownership is unclear, source class matters, or the task needs source-aware discovery. | It does not prove the cited claim; read the source paths. |
| `brain:context --json --mode=maker` | Meaningful planning, implementation, docs/schema, governance, workflow, or AI Brain changes. | It is a task-start map, not approval to implement. |
| `brain:context --json --mode=checker` | Checker-only, acceptance review, certification, or gate tasks. | It is not a PASS/FAIL decision by itself. |
| `brain:impact --json` | Changes touch shared domain logic, navigation, persistence, API, CI, release, security, automation, broad AI Brain governance, or broad multi-file workflow behavior. | It is generated/advisory and must not replace direct repo inspection. |

If a command is skipped, the goal contract must record the reason. A skipped command is acceptable only when the command is irrelevant to the task scope or cannot run in the local environment.

## Required Fields To Preserve

Every intake step must preserve these Epic 3 metadata fields when present:

- `source_path`
- `source_id`
- `source_class`
- `authority`
- `confidence`
- `freshness`
- `domain`
- `owner_role`
- `validation_status`
- `contradictions`
- `gaps`
- `open_questions`
- `metadata_missing`
- `lifecycle_status`
- `generated_at`
- `generated_by`
- `warnings`
- `stop_conditions`
- `safe_to_proceed`
- `human_review_required`

Dropping these fields hides evidence quality and is not allowed for non-trivial goals.

## Direct Source Inspection Requirement

After using generated Epic 3 output, the agent must read the underlying source files before:

- Editing implementation, docs, tests, scripts, governance, or workspace state.
- Approving work.
- Marking acceptance criteria complete.
- Creating or updating a certificate.
- Publishing, merging, deploying, or releasing.
- Claiming source-of-truth, product, architecture, validation, native, production, public, PR, merge, or release readiness.

Search results, context packets, impact reports, generated indexes, metrics, planning reports, logs, and search-evolution artifacts may route work. They do not decide the truth of a claim.

## Handling Unsafe Or Uncertain Context

If an Epic 3 output reports `safe_to_proceed=false`, the agent must stop for the affected claim unless direct source inspection and validation explicitly resolve the reason. The final handoff must state the original stop condition and the evidence that resolved or preserved it.

If an Epic 3 output reports `human_review_required=true`, the agent must request or record the required review before marking the task done unless the condition is clearly irrelevant to the final scope and that irrelevance is documented.

Contradictions must remain visible until a canonical source or owner decision resolves them. Knowledge gaps must remain visible until a source artifact is created or updated, owner review is recorded, and affected domain artifacts are refreshed.

Stale, weak, blocked, low-confidence, `TBD`, unknown, or missing-metadata evidence can support cautionary routing only. It cannot support readiness or approval claims unless stronger source evidence is inspected and recorded.

## Source-Of-Truth Protections

Use `.ai/brain/agent_harness/source_boundaries.md` for authority order. In short:

- Canonical files win within their authority.
- Active epic workspace files win for local epic state.
- Source code, tests, scripts, package scripts, and CI workflows win for shipped/executable behavior.
- Epic 2 domain files route contradictions, gaps, owners, and dependencies; they do not override original sources.
- Epic 3 outputs route and package evidence; they do not replace original sources.
- Memory summarizes history; it does not replace active source documents or workspace state.
- Advisory planning reports are not canonical unless accepted through governance or the active epic workspace.

## Output Requirements

Any final report for a non-trivial goal that used Epic 3 output must include:

- Commands run and whether they passed.
- Generated output references or relevant IDs.
- Direct source files read after generated output.
- Preserved contradictions, gaps, stale/weak/blocked/unknown evidence, and missing metadata.
- `safe_to_proceed` and `human_review_required` status.
- Validation evidence and skipped-check reasons.
- Handoff notes and recommended next step.
