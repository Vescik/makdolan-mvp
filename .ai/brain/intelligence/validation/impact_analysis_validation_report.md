# Impact Analysis Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-impact-analysis-validation-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Records Epic 3 Phase 05 impact/dependency reasoning validation coverage and known limits. |
| domain | AI Brain validation |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Scope

Epic 3 Phase 05 adds deterministic local impact analysis and dependency reasoning through:

```bash
npm run brain:impact
npm run brain:impact:validate
```

The implementation consumes these graph and metadata inputs read-only:

- `.ai/brain/domains/cross_domain_dependency_map.json`
- `.ai/brain/domains/epic_3_impact_analysis_seed_map.json`
- `.ai/brain/domains/domain_registry.yaml`
- `.ai/brain/domains/source_inventory.json`
- `.ai/brain/domains/source_of_truth_resolver.json`
- `.ai/brain/domains/domain_quality_report.json`
- `.ai/brain/domains/contradiction_report.md`
- `.ai/brain/domains/knowledge_gap_report.md`

Generated impact reports are advisory. They are not source of truth and do not prove implementation, staging, production, native, public, or release readiness.

## Validator Coverage

`npm run brain:impact:validate` runs these deterministic local cases:

| Case | Required coverage |
| --- | --- |
| Product feature change impact | Direct impacts, indirect impacts, affected domains, dependency paths, high-impact dependencies. |
| UX flow change impact | UX direct domain matching and direct impacts. |
| Design component change impact | Design direct domain matching and preserved missing metadata. |
| API/data model blocker impact | `KG-IMP-001`, blockers, `safe_to_proceed=false`. |
| Testing coverage impact | Gaps and full-gate validation recommendation. |
| Operations release-readiness impact | Local vs production readiness warnings and checker human review. |
| Business KPI impact | Business impacts and relevant contradictions. |
| Contradiction-driven blocker | `KC-006`, blockers, and unsafe-to-proceed behavior. |
| Missing owner and circular dependency surfacing | Missing owner report and circular dependency report. |
| Multi-domain seed normalization | Semicolon-combined seed domains are split into deterministic single-domain graph edges and report values. |

Every case also validates:

- Required top-level impact report fields from `impact_report.schema.json`.
- `cross_domain_dependency_map.json` and `epic_3_impact_analysis_seed_map.json` are listed in `graph_inputs_used`.
- `impact_summary.advisory_only` is `true`.
- `target_domain`, `target_domains`, affected domains, impact-item domains, dependency path domains, and source-record domains do not contain semicolon-combined domain values.
- Release-readiness warnings include local validation and production readiness.
- No external services, embeddings, vector DB, MCP, runtime search evolution logging, or Epic 4 Agent Harness behavior are enabled.
- `source_of_truth_status` is `generated_advisory_not_source_of_truth`.

## Manual Smoke Commands

Representative commands:

```bash
npm run brain:impact -- "Phase 05 markdown smoke" --output=/tmp/makdolan-phase05-impact-smoke.md
npm --silent run brain:impact -- "Budget-first search product feature change" --json --target=product-feature-001 --entity-type=feature --domain=Product --depth=2
npm --silent run brain:impact -- "KC-006 future Architecture services conflict" --json --target=future-service-contract --entity-type=api --domain=Architecture --depth=2
npm --silent run brain:impact -- "KG-IMP-001 backend API provider contracts missing" --json --target=backend-api-contract --entity-type=api --domain=Architecture --depth=3
```

## Regression Coverage

Phase 05 validation must also confirm earlier phases remain intact:

- Existing human-readable `npm run brain:search -- "query"` behavior.
- Existing source-aware JSON search mode.
- Existing authority-aware ranked JSON retrieval behavior.
- Existing Markdown context packet generation.
- Existing Maker/Checker JSON context packet generation.

Use:

```bash
npm run brain:search -- "budget" --limit=3
npm --silent run brain:search -- "Product MVP budget recommendation" --limit=5 --json
npm run brain:search:validate
npm run brain:context -- "Phase 05 markdown context smoke" --phase=DISCOVER --output=/tmp/makdolan-phase05-context-smoke.md
npm --silent run brain:context -- "Testing coverage smoke diff gate" --json --mode=checker --intent=review --domain=Testing --limit=5
npm run brain:context:validate
```

## Known Limits

- Traversal is deterministic and bounded by `--depth`; it is not a complete semantic dependency engine.
- Relationship matching depends on local graph IDs, labels, domains, source paths, and query tokens.
- Weak-evidence, hidden, missing-owner, circular, contradiction, and gap sections are surfaced when local graph/report data matches the affected dependency IDs or query/domain.
- Reports do not edit Epic 2 source-of-truth artifacts.
- Reports distinguish local validation from production readiness and keep production readiness unknown or blocked without Operations evidence.
- Runtime search evolution logging, embeddings, vector DB, MCP, remote services, external APIs, autonomous SDLC, and Epic 4 Agent Harness behavior remain out of scope for impact analysis.
- Phase 06 search-evolution policy artifacts exist separately under `.ai/brain/intelligence/search_evolution/` and do not change impact traversal behavior.
