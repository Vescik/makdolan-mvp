# Authority-Aware Ranking Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-ranking-validation-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Records Phase 03 authority-aware ranking validation coverage and known limits. |
| domain | AI Brain retrieval |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Scope

Epic 3 Phase 03 adds deterministic authority-aware ranking to JSON retrieval output. Human-readable `brain:search` output remains keyword-ranked and unchanged for backward compatibility.

Ranked JSON usage:

```bash
npm --silent run brain:search -- "Product MVP budget recommendation" --limit=5 --json
node .ai/brain/scripts/search-brain.mjs "Product MVP budget recommendation" --limit=5 --json
```

## Ranking Fields

Each JSON retrieval result includes:

- `ranking_score`
- `ranking_tier`
- `ranking_explanation`
- `ranking_signals`
- `ranking_penalties`
- `ranking_warnings`

`rank_explanation` remains as a backward-compatible alias for `ranking_explanation`.

## Ranking Signals

The Phase 03 ranker uses:

- Query term match strength.
- Domain relevance.
- Source class.
- Source authority.
- Source-of-truth signals.
- Confidence.
- Freshness.
- Validation status.
- Owner role presence.
- Source path specificity.
- Contradiction relevance.
- Gap relevance.
- Metadata completeness.

## Ranking Penalties

The ranker penalizes:

- `generated`, `template`, `archive`, and unknown source classes.
- Unknown authority.
- Medium, low, or `TBD` confidence.
- `Review soon`, `Stale`, or `TBD` freshness.
- `needs-review`, `blocked`, and `TBD` validation status.
- Related unresolved contradictions.
- Related high-severity or blocking gaps.
- Missing metadata fields.

## Ranking Tiers

Supported tiers:

- `canonical`
- `strong`
- `usable`
- `weak`
- `blocked`
- `unknown`

## Validation Cases

`npm run brain:search:validate` covers these Phase 03 cases:

| Case | Query | Expected behavior |
| --- | --- | --- |
| Canonical Product source outranks generated Product summary | `Product source map generated feature inventory` | Canonical Product source-map evidence ranks above generated Product domain summaries; the validator requires both stronger and weaker evidence to be present. |
| Architecture source-of-truth outranks informal notes | `Architecture ADR backend service boundary` | Canonical architecture/source-map evidence outranks project-context or advisory notes when both are returned. |
| Current source code evidence outranks stale docs | `src/screens/HomeBudgetScreen.tsx` | Source-code filename evidence ranks above weaker or stale documentation when returned. |
| Freshness penalty is applied | `External dependency tree node_modules excluded runtime dependency set` | At least one non-current returned result carries a `freshness` ranking penalty. |
| Generated summary is not source-of-truth | `Product source map generated feature inventory` | Generated Product summaries remain non-`canonical` tier and carry a `source_class` penalty. |
| Test evidence ranks high for testing coverage | `recommendations reasonChips test` | Testing source maps, coverage maps, or test files appear in the top ranked results. |
| Operations runbook/workflow/config ranks high | `Operations release workflow certificate` | Operational config, epic policy, workflow, certificate, or release sources rank high. |
| Business KPI source ranks high | `Business KPI monetization hypothesis` | Business/KPI sources appear in the top ranked results. |
| Contradiction/gap is surfaced | `KG-IMP-001 backend API provider contracts missing` | Related gaps or contradictions appear in the envelope and result warnings/penalties. |

Static ranking-policy assertions also verify that `Stale`, `Low`, and `generated` scoring weights remain negative in `.ai/brain/scripts/search-brain.mjs`.

The validator also retains Phase 02 coverage for JSON envelope fields, required result metadata, all eight Epic 2 domains, gap surfacing, contradiction surfacing, and forbidden capability flags.

## Known Limits

- Ranking is applied after the existing local keyword prefilter. Phase 03 does not implement a new retrieval engine or full source-code content index.
- Many current domain queries are correctly marked `blocked` because Epic 2 contradiction and gap metadata is intentionally surfaced and penalized.
- Current source metadata has no returned `Stale` examples in the representative query set; the validator covers the `Stale` negative weight statically and covers runtime freshness penalties through `TBD`/non-current returned results.
- Generated ranking output remains advisory and must not be treated as source of truth.
- Phase 04 context packet generation and Phase 05 impact/dependency traversal are implemented and validated in their own later phase reports. This report remains scoped to Phase 03 ranking behavior.
