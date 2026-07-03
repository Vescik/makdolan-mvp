# Source-Aware Search Quality Report

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-search-quality-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Records source-aware retrieval and ranked JSON search quality, validation coverage, and known limits. |
| domain | AI Brain retrieval |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Scope

Epic 3 Phase 02 extended the existing local `npm run brain:search` command with deterministic JSON mode. Epic 3 Phase 03 adds authority-aware ranking to JSON results. The existing human-readable output remains available.

JSON mode usage:

```bash
npm --silent run brain:search -- "budget recommendation" --limit=5 --json
node .ai/brain/scripts/search-brain.mjs "budget recommendation" --limit=5 --json
```

Use `npm --silent` or the direct Node command when piping JSON so npm's run banner does not appear in stdout.

## Retrieval Envelope

JSON output includes:

- `query`
- `generated_at`
- `mode`
- `searched_domains`
- `searched_files`
- `result_count`
- `results`
- `warnings`
- `gaps`
- `contradictions`
- `suggested_next_files`
- `validation`

Each result includes:

- `result_id`
- `title`
- `heading`
- `snippet`
- `snippets`
- `domain`
- `source_path`
- `source_id`
- `source_class`
- `authority`
- `confidence`
- `freshness`
- `owner_role`
- `validation_status`
- `matched_terms`
- `related_entities`
- `contradictions`
- `gaps`
- `open_questions`
- `suggested_next_files`
- `metadata_missing`
- `ranking_score`
- `ranking_tier`
- `ranking_explanation`
- `ranking_signals`
- `ranking_penalties`
- `ranking_warnings`

## Metadata Sources

The search command enriches results from local files only:

- `.ai/brain/domains/domain_registry.yaml`
- `.ai/brain/domains/source_inventory.json`
- `.ai/brain/domains/source_of_truth_resolver.json`
- `.ai/brain/domains/domain_quality_report.json`
- `.ai/brain/domains/contradiction_report.md`
- `.ai/brain/domains/knowledge_gap_report.md`
- `.ai/brain/governance/source-of-truth-map.md`
- `.ai/brain/governance/retrieval-contracts.md`
- domain `source_map.json` files under `.ai/brain/domains/*/`
- `.ai/brain/index/repo-map.json` for existing source/test filename hints

Missing metadata is represented as `unknown` or `TBD` and recorded in `metadata_missing`.

## Domain Coverage

The validator checks representative queries for all eight Epic 2 domains:

| Domain | Representative query | Status |
| --- | --- | --- |
| Product | `Product MVP budget recommendation` | covered |
| UX | `UX budget flow screen state` | covered |
| Design | `Design Button component token` | covered |
| Architecture | `Architecture backend service boundary` | covered |
| Development | `Development API map package scripts` | covered |
| Testing | `Testing coverage smoke diff gate` | covered |
| Operations | `Operations release rollback certificate` | covered |
| Business | `Business KPI monetization hypothesis` | covered |

Additional validator coverage:

- Contradiction lookup: `KC-006 future Architecture services conflict`.
- Knowledge gap lookup: `KG-IMP-001 backend API provider contracts missing`.

## Validation

Required local validation command:

```bash
npm run brain:search:validate
```

The validator checks:

- JSON parseability.
- Envelope fields.
- Required per-result metadata fields.
- All eight searched domains.
- Representative result coverage for each domain.
- Contradiction surfacing.
- Gap surfacing.
- Local-first flags.
- No embeddings, vector DB, MCP, remote services, Phase 04 context generation, or Phase 05 impact traversal.
- Phase 03 ranking fields and deterministic ranking order.

## Phase 06 Search Evolution Signals

Phase 06 adds advisory search-evolution artifacts under `.ai/brain/intelligence/search_evolution/`. Failed, weak, stale, contradictory, low-confidence, and no-result queries may be recorded there as improvement signals for future approved hardening.

Runtime search logging is not enabled by default. The existing `brain:search` human-readable output, JSON output, and ranking behavior remain unchanged.

## Known Limits

- Human-readable result ordering still uses the existing deterministic keyword score for backward compatibility.
- JSON mode applies Phase 03 authority-aware ranking after the existing keyword prefilter; it does not implement a new retrieval engine.
- JSON output is a generated discovery aid and must not be treated as source of truth.
- Markdown table extraction surfaces relevant contradiction and gap rows heuristically; agents must inspect the source report before relying on a finding.
- `npm run brain:search -- --json` prints npm's run banner unless npm is invoked with `--silent`; use `npm --silent run brain:search -- ... --json` for machine consumers.
