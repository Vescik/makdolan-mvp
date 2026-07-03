# Epic 3 Context Intake Checklist

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-epic3-context-intake-checklist` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Provides a checklist for applying the Epic 3 Context Intake Contract during Phase 02 and later harness work. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Before Running Epic 3 Commands

- [ ] Goal contract exists or the task is explicitly trivial.
- [ ] Task type is classified as `planning-only`, `implementation`, `checker-only`, `validation-gate`, `release-sensitive`, or `restricted`.
- [ ] Allowed scope and forbidden scope are explicit.
- [ ] Required canonical sources are listed.
- [ ] Phase, epic, product, architecture, validation, security, and release boundaries are known.
- [ ] Secret and restricted-data boundaries are checked.

## Search Intake

- [ ] Run `npm --silent run brain:search -- "<query>" --json` when context is scattered or source authority matters.
- [ ] Record the query.
- [ ] Preserve ranked result IDs or source paths.
- [ ] Preserve source class, authority, confidence, freshness, owner role, validation status, contradictions, gaps, metadata missing, ranking warnings, and next actions.
- [ ] Read direct source paths before using search output as evidence.
- [ ] Do not treat generated search results as source-of-truth decisions.

## Maker Context Intake

- [ ] Run `npm --silent run brain:context -- "<task>" --json --mode=maker --intent=<intent>` for meaningful implementation, planning, docs/schema, governance, or workflow changes.
- [ ] Preserve source records, source evidence, required reads, constraints, contradictions, gaps, open questions, validation requirements, tests/checks, stop conditions, confidence summary, freshness summary, metadata missing, warnings, `safe_to_proceed`, and `human_review_required`.
- [ ] Read required source files from the packet before editing.
- [ ] Stop when `safe_to_proceed=false` unless direct source inspection and validation explicitly resolve the concern.
- [ ] Record required human review when `human_review_required=true`.

## Checker Context Intake

- [ ] Run `npm --silent run brain:context -- "<task>" --json --mode=checker --intent=<intent>` for checker-only, acceptance, certification, or gate tasks.
- [ ] Compare generated checker context against the diff, goal contract, acceptance criteria, source evidence, and validation output.
- [ ] Treat generated checker context as advisory, not as the final PASS/FAIL decision.
- [ ] Preserve blockers, warnings, contradictions, gaps, stale evidence, weak evidence, blocked evidence, unknown metadata, and review requirements.

## Impact Intake

- [ ] Run `npm --silent run brain:impact -- "<change>" --json` when work touches shared domain logic, navigation, persistence, API contracts, CI, release, security, automation, broad AI Brain governance, or broad workflow contracts.
- [ ] Preserve direct impacts, indirect impacts, dependency paths, high-impact dependencies, hidden dependencies, circular dependencies, weak-evidence dependencies, missing-owner dependencies, risks, blockers, gaps, contradictions, validation requirements, operations checks, business impacts, release-readiness warnings, confidence summary, freshness summary, metadata missing, source records, and stop conditions.
- [ ] Treat impact output as generated/advisory.
- [ ] Read affected source docs, code, tests, scripts, and workspace files before planning or editing.

## Uncertainty Handling

- [ ] Contradictions remain visible and unresolved unless a canonical source or owner decision resolves them.
- [ ] Knowledge gaps remain visible until source evidence, owner review, and affected domain refresh exist.
- [ ] `TBD` values remain `TBD` unless source evidence replaces them.
- [ ] Stale or review-soon evidence is rechecked before use.
- [ ] Weak or low-confidence evidence is not used for readiness or approval claims.
- [ ] Blocked validation status remains blocking for the affected claim.
- [ ] Missing owner, authority, freshness, or source metadata is recorded.
- [ ] `safe_to_proceed=false` is preserved as a stop condition.
- [ ] `human_review_required=true` is preserved as a review requirement.

## Final Handoff

- [ ] List Epic 3 commands used.
- [ ] List direct source files inspected after generated outputs.
- [ ] List contradictions, gaps, stale/weak/blocked/unknown evidence, and missing metadata.
- [ ] List validation commands, results, and skipped reasons.
- [ ] List memory update status.
- [ ] List checker or human review requirement.
- [ ] State whether local validation is only local evidence and does not prove PR, merge, production, native, public, or release readiness.
