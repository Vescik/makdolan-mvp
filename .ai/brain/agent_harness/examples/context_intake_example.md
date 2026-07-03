# Context Intake Example

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-context-intake-example` |
| class | `template` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Example only; demonstrates Phase 02 Epic 3 context intake and does not define current project state. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Example Task

Clarify a local AI Brain validation document without changing executable validation behavior.

## Step 1: Search

Example command:

```bash
npm --silent run brain:search -- "AI Brain validation evidence local readiness" --json
```

Record:

- Query.
- Ranked result `source_path` values.
- `source_id`.
- `source_class` and `authority`.
- `domain` and `owner_role`.
- `confidence` and `freshness`.
- `validation_status` and `lifecycle_status`.
- Contradictions and gaps.
- `open_questions`.
- Ranking warnings and `metadata_missing`.
- `generated_at` and `generated_by` values when present.
- `stop_conditions`.
- `safe_to_proceed`.
- `human_review_required`.

Then read the direct source files before using the result.

## Step 2: Maker Context

Example command:

```bash
npm --silent run brain:context -- "Clarify AI Brain validation evidence wording" --json --mode=maker --intent=implementation --limit=5
```

Record:

- Required reads.
- Source records with `source_path`, `source_id`, `source_class`, `authority`, `confidence`, `freshness`, `domain`, `owner_role`, `validation_status`, `metadata_missing`, `lifecycle_status`, `generated_at`, and `generated_by`.
- Constraints.
- Contradictions, gaps, and open questions.
- Validation requirements.
- Tests or checks.
- Stop conditions.
- `safe_to_proceed`.
- `human_review_required`.

If `safe_to_proceed=false`, stop for the affected claim unless direct source inspection and validation resolve it. If `human_review_required=true`, preserve the review requirement.

## Step 3: Impact

For a narrow wording-only docs change, impact may be skipped with a reason.

Run impact when the change affects shared domain logic, navigation, persistence, API contracts, CI, release, security, automation, validation behavior, broad AI Brain governance, or broad workflow contracts:

```bash
npm --silent run brain:impact -- "Clarify AI Brain validation behavior contract" --json
```

When impact runs, record source records, direct impacts, indirect impacts, dependency paths, risks, blockers, contradictions, gaps, weak evidence, missing owners, validation requirements, operations checks, `freshness`, `confidence`, `metadata_missing`, `stop_conditions`, `generated_at`, and `generated_by` values.

## Step 4: Direct Source Inspection

Generated output is advisory. Read the source paths before editing, especially:

- `AGENTS.md`
- `.ai/brain/governance/source-of-truth-map.md`
- `.ai/brain/governance/validation-profiles.md`
- `scripts/diff-gate.sh` when validation behavior is discussed
- Any target document being edited

## Step 5: Final Evidence

Final handoff should include:

- Epic 3 commands used and skipped.
- Direct source files read after generated output.
- Preserved source metadata: `source_path`, `source_id`, `source_class`, `authority`, `confidence`, `freshness`, `domain`, `owner_role`, `validation_status`, `metadata_missing`, `lifecycle_status`, `generated_at`, and `generated_by`.
- Contradictions, gaps, open questions, stale/weak/blocked/unknown evidence, missing metadata, stop conditions, `safe_to_proceed`, and `human_review_required`.
- Validation commands and results.
- Memory update status.
- Scope confirmation that local validation is not PR, merge, production, native, public, final release, or GitHub Release readiness.
