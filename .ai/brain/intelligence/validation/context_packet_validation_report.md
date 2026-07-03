# Context Packet Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-context-packet-validation-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Records Phase 04 structured context packet validation coverage and known limits. |
| domain | AI Brain context |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Scope

Epic 3 Phase 04 adds deterministic local JSON context packet generation to the existing `brain:context` command.

Structured JSON usage:

```bash
npm --silent run brain:context -- "Product MVP budget recommendation" --json --mode=maker --intent=implementation --domain=Product --limit=5
npm --silent run brain:context -- "Testing coverage smoke diff gate" --json --mode=checker --intent=review --domain=Testing --limit=5
node .ai/brain/scripts/create-context-pack.mjs "KG-IMP-001 backend API provider contracts missing" --json --mode=checker --intent=gap-review --limit=8
```

Legacy Markdown context packs remain available without `--json`:

```bash
npm run brain:context -- "Short task name" --phase=DISCOVER
```

## Packet Inputs

The command supports:

- Task/query string.
- `--json` for structured JSON packet output.
- `--mode=maker|checker`.
- `--intent=<intent-type>`.
- `--domain=<target-domain>`.
- `--limit=<1-50>`.
- `--phase=DISCOVER|PLAN|EXECUTE|VERIFY|ITERATE|REVIEW|HANDOFF`.
- `--output=<path>` for writing JSON to a file.

## Packet Fields

Generated JSON packets include:

- `packet_id`
- `generated_at`
- `generated_by`
- `objective`
- `intent_type`
- `mode`
- `relevant_domains`
- `source_evidence`
- `ranked_results`
- `facts`
- `constraints`
- `dependencies`
- `contradictions`
- `gaps`
- `open_questions`
- `assumptions_not_allowed`
- `validation_requirements`
- `tests_or_checks`
- `stop_conditions`
- `human_review_required`
- `safe_to_proceed`
- `confidence_summary`
- `freshness_summary`
- `metadata_missing`
- `suggested_next_files`
- `warnings`
- `validation`

## Ranked Retrieval Consumption

Phase 04 calls the local Phase 03 JSON retrieval path and uses returned ranked results as the primary input.

Mapping rules:

- Canonical, source-code, test, config, or high-confidence results become `source_records`, `source_evidence`, and `ranked_results`.
- `ranking_score`, `ranking_tier`, warnings, and missing metadata are preserved in `ranked_results`.
- Related contradictions and gaps are copied from the retrieval envelope and result metadata.
- Missing metadata rows become `metadata_missing` entries and warnings.
- Non-current freshness contributes to `freshness_summary` and warnings.
- Dependencies are derived only from domains already present in retrieved result metadata.

## Maker Mode

Maker packets emphasize:

- Task objective.
- Source-backed facts.
- Relevant domains.
- Implementation constraints.
- Required validation commands.
- Open questions and stop conditions.

Maker mode does not authorize implementation beyond source evidence and does not suppress gaps or contradictions.

## Checker Mode

Checker packets emphasize:

- Source evidence quality.
- Contradictions.
- Gaps.
- Stale, weak, blocked, unknown, or missing metadata.
- Required validation.
- Assumptions that must not be made.
- Human review and acceptance-gate risk.

Checker mode sets `human_review_required` to `true`.

## Validation Cases

`npm run brain:context:validate` covers:

| Case | Query | Expected behavior |
| --- | --- | --- |
| Context packet includes ranked source evidence | `Product MVP budget recommendation` | Packet includes `source_evidence`, `source_records`, and generated ranked results with ranking scores and tiers. |
| Context packet includes confidence summary | `Product MVP budget recommendation` | Packet includes `confidence_summary` with High/Medium/Low/TBD counts and overall label. |
| Context packet includes freshness summary | `Product MVP budget recommendation` | Packet includes `freshness_summary` with Current/Review soon/Stale/TBD counts. |
| Gap-related query surfaces gaps | `KG-IMP-001 backend API provider contracts missing` | Packet includes `KG-IMP-001` and gap stop conditions. |
| Contradiction-related query surfaces contradictions | `KC-006 future Architecture services conflict` | Packet includes `KC-006` and contradiction stop conditions. |
| TBD/unknown metadata is preserved | `External dependency tree node_modules excluded runtime dependency set` | Packet includes `metadata_missing` rows and warnings. |
| Maker mode is implementation-oriented | `Product MVP budget recommendation` | Maker packet includes maker-specific constraints and source-backed facts. |
| Checker mode is validation-oriented | `Testing coverage smoke diff gate` | Checker packet requires human review and includes checker-specific constraints. |
| Generated packet is not source of truth | all validation cases | Packet warnings and assumptions explicitly state generated packet output is advisory. |
| Phase 05 impact traversal is separate from context packets | all validation cases | Packet validation flags keep context packets from performing graph-backed traversal themselves; use `brain:impact` for Phase 05 impact reports. |

## Required Checks

```bash
node --check .ai/brain/scripts/create-context-pack.mjs
node --check .ai/brain/scripts/validate-context-packet.mjs
npm run brain:context:validate
jq empty .ai/brain/intelligence/context/context_packet.schema.json
npm run brain:search:validate
npm run brain:index
npm run brain:health
git diff --check
bash scripts/diff-gate.sh
```

## Known Limits

- Phase 04 context packets inherit Phase 03 ranked retrieval recall limits.
- Phase 04 context packets do not perform graph-backed dependency traversal; Phase 05 provides that behavior through `brain:impact`.
- `dependencies` are derived only from domains already visible in retrieved evidence metadata.
- Generated context packets are advisory and must not replace direct source inspection.
- Use `npm --silent` or direct Node invocation when piping JSON because normal npm output includes a run banner.
