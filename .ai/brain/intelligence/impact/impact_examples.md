# Impact Report Examples

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-impact-examples` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Provides representative deterministic impact and dependency report examples for Epic 3 Phase 05. |
| domain | AI Brain impact |
| created | 2026-07-02 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

Epic 3 Phase 05 implements deterministic local impact and dependency reasoning through:

```bash
npm run brain:impact -- "change description"
npm --silent run brain:impact -- "change description" --json --target=src/domain/recommendations --domain=Development --entity-type=module --depth=2
```

Generated reports are advisory. They are not source of truth, do not prove implementation safety, and do not prove release readiness.

## Input Options

`brain:impact` supports:

- positional query/change description
- `--json`
- `--target=<path|entity|domain>`
- `--entity-type=<type>`
- `--domain=<Product|UX|Design|Architecture|Development|Testing|Operations|Business>`
- `--depth=<1..5>`
- `--mode=<maker|checker>`
- `--output=<path>`

Without `--json`, the command preserves the previous human-readable behavior by writing a Markdown report and printing its path.

## Output Shape

All JSON reports include:

- `report_id`, `generated_at`, `generated_by`
- `query`, `change_target`, `target_domain`, `target_domains`, `target_entity_type`, `mode`, `traversal_depth`
- `impact_summary`, `affected_domains`, `direct_impacts`, `indirect_impacts`, `dependency_paths`
- `high_impact_dependencies`, `hidden_dependencies`, `circular_dependencies`, `weak_evidence_dependencies`, `missing_owner_dependencies`
- `risks`, `blockers`, `gaps`, `contradictions`, `open_questions`
- `validation_requirements`, `tests_or_checks`, `operations_checks`, `business_impacts`, `release_readiness_warnings`
- `confidence_summary`, `freshness_summary`, `metadata_missing`, `suggested_next_files`
- `assumptions_not_allowed`, `stop_conditions`, `safe_to_proceed`, `human_review_required`
- `source_records`, `graph_inputs_used`, `graph_normalization`, `domain_quality_findings`, `warnings`, `validation`

The `validation` object always keeps these Phase 05 guardrails explicit:

```json
{
  "external_services_used": false,
  "embeddings_used": false,
  "vector_db_used": false,
  "mcp_used": false,
  "phase_05_impact_traversal": true,
  "phase_06_search_evolution": false,
  "epic_4_agent_harness_behavior": false,
  "source_of_truth_status": "generated_advisory_not_source_of_truth"
}
```

## Example: Product Feature Change Impact

Command:

```bash
npm --silent run brain:impact -- "Budget-first search product feature change" --json --target=product-feature-001 --entity-type=feature --domain=Product --depth=2
```

Expected behavior:

- `affected_domains` includes `Product`.
- `direct_impacts` includes Product-driven relationships.
- `indirect_impacts` and `dependency_paths` show downstream UX, Design, Development, Testing, Operations, or Business implications where graph data exists.
- `high_impact_dependencies` surfaces high-impact Product edges such as Product to UX/Development/Testing/Operations.

Representative excerpt:

```json
{
  "target_domain": "Product",
  "impact_summary": { "advisory_only": true },
  "affected_domains": [{ "domain": "Product", "impact_type": "direct" }],
  "validation": { "phase_05_impact_traversal": true, "phase_06_search_evolution": false }
}
```

## Example: UX Flow Change Impact

Command:

```bash
npm --silent run brain:impact -- "Preference selection UX flow change" --json --target=UX-FLOW-002 --entity-type=flow --domain=UX --depth=2
```

Expected behavior:

- UX is direct.
- Design and Testing may be affected through flow/component/test dependencies.
- Validation requirements include source inspection for shipped flow claims.

## Example: Design Component Change Impact

Command:

```bash
npm --silent run brain:impact -- "Preference chip design component accessibility state change" --json --target=DESIGN-COMP-006 --entity-type=component --domain=Design --depth=2
```

Expected behavior:

- Design is direct.
- `metadata_missing` preserves missing design authority, owner, or evidence markers when relevant.
- Gaps and contradictions about design-system authority, accessibility evidence, visual readiness, and Testing evidence remain visible.

## Example: API/Data Model Change Impact

Command:

```bash
npm --silent run brain:impact -- "KG-IMP-001 backend API provider contracts missing" --json --target=backend-api-contract --entity-type=api --domain=Architecture --depth=3
```

Expected behavior:

- `gaps` includes `KG-IMP-001`.
- `blockers` is non-empty.
- `safe_to_proceed` is `false`.
- Stop conditions block backend/API/provider/auth work until source contracts, tests, security, and Operations controls exist.

Representative excerpt:

```json
{
  "gaps": [{ "id": "KG-IMP-001", "source_path": ".ai/brain/domains/knowledge_gap_report.md" }],
  "safe_to_proceed": false
}
```

## Example: Testing Coverage Impact

Command:

```bash
npm --silent run brain:impact -- "Testing coverage route E2E and manual smoke gap" --json --target=testing-coverage --entity-type=test --domain=Testing --depth=2
```

Expected behavior:

- Testing is direct.
- Gaps such as route E2E, rendered component, accessibility execution, visual regression, native, or contract tests surface when relevant.
- `tests_or_checks` includes `bash scripts/diff-gate.sh` for broad Testing/Operations implications.

## Example: Operations Release-Readiness Impact

Command:

```bash
npm --silent run brain:impact -- "Operations release readiness production deployment observability native release" --json --target=release-readiness --entity-type=release --domain=Operations --mode=checker --depth=3
```

Expected behavior:

- `release_readiness_warnings` separates `local_validation`, `integration_validation`, `staging_readiness`, and `production_readiness`.
- Local checks are represented as necessary but not sufficient.
- Production readiness remains blocked or unknown without hosted deployment, observability, support, incident, secrets/access, and native release evidence.
- Checker mode sets `human_review_required` to `true`.

## Example: Business KPI Impact

Command:

```bash
npm --silent run brain:impact -- "Business KPI monetization launch public readiness" --json --target=business-kpi --entity-type=kpi --domain=Business --depth=2
```

Expected behavior:

- Business is direct.
- Product, Testing, and Operations dependencies appear when graph traversal finds them.
- Contradictions and gaps related to KPI formulas, launch, monetization, public readiness, owner evidence, and Product scope are surfaced.

## Example: Contradiction-Driven Blocker

Command:

```bash
npm --silent run brain:impact -- "KC-006 future Architecture services conflict" --json --target=future-service-contract --entity-type=api --domain=Architecture --depth=2
```

Expected behavior:

- `contradictions` includes `KC-006`.
- `blockers` includes a contradiction blocker.
- `safe_to_proceed` is `false`.
- Output blocks claims that future backend/API/database/provider/auth capabilities are shipped.

## Example: Knowledge-Gap-Driven Blocker

Command:

```bash
npm --silent run brain:impact -- "KG-IMP-001 backend API provider contracts missing" --json --target=backend-api-contract --entity-type=api --domain=Architecture --depth=3
```

Expected behavior:

- `gaps` includes `KG-IMP-001`.
- `open_questions` asks what source evidence resolves the gap.
- `stop_conditions` blocks service/provider/auth implementation and readiness claims.

## Example: Circular Or Missing-Owner Dependency

Command:

```bash
npm --silent run brain:impact -- "Product Testing acceptance readiness circular dependency missing owner" --json --target=acceptance-readiness --entity-type=release --domain=Product --depth=2
```

Expected behavior:

- `missing_owner_dependencies` includes Product/Testing owner gaps when affected dependency IDs match the graph.
- `circular_dependencies` includes active Product/Testing cycles where graph data exists, such as Product acceptance driving tests while Testing coverage constrains Product readiness.

## Known Limits

- Phase 05 uses deterministic local graph inputs only.
- Traversal starts from matched domains/entities and is bounded by `--depth`.
- Impact reports consume Epic 2 dependency maps and seed maps read-only; they do not overwrite those artifacts.
- Reports surface contradictions, gaps, weak evidence, missing owners, hidden dependencies, and cycles when local graph data matches the target.
- Reports do not implement runtime search evolution behavior, remote retrieval, embeddings, vector databases, MCP, external APIs, autonomous SDLC, or Epic 4 Agent Harness behavior.
