# Epic 3 Handoff Packet

Metadata:

| Field | Value |
| --- | --- |
| id | `epic3-intelligence-layer-handoff-packet` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Provides the Layer 2 to Layer 3 handoff for future Intelligence Layer work. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Task

Prepare Epic 3 Intelligence Layer to consume structured Knowledge Domains for retrieval, ranking, structured context, impact analysis, dependency reasoning, and search evolution.

## Available Inputs

| Input | Path | Confidence | Freshness |
| --- | --- | --- | --- |
| Domain schema | `.ai/brain/domains/DOMAIN_SCHEMA.md` | High | Current |
| YAML domain schema | `.ai/brain/domains/DOMAIN_SCHEMA.yaml` | High | Current |
| Machine-readable domain registry | `.ai/brain/domains/domain_registry.yaml` | High | Current |
| Domain registry | `.ai/brain/domains/DOMAIN_REGISTRY.md` | High | Current |
| Source confidence policy | `.ai/brain/domains/source_confidence_policy.md` | High | Current |
| Freshness policy | `.ai/brain/domains/freshness_policy.md` | High | Current |
| Normalized dependency map | `.ai/brain/domains/cross_domain_dependency_map.md` | High | Current |
| Machine-readable dependency map | `.ai/brain/domains/cross_domain_dependency_map.json` | High | Current |
| Cross-domain dependency model | `.ai/brain/domains/CROSS_DOMAIN_DEPENDENCIES.md` | High | Current |
| Knowledge source inventory | `.ai/brain/domains/source_inventory.md`, `.ai/brain/domains/source_inventory.json` | High | Current |
| Source-of-truth resolver | `.ai/brain/domains/source_of_truth_resolver.md`, `.ai/brain/domains/source_of_truth_resolver.json` | High | Current |
| Per-domain files | `.ai/brain/domains/*/` | High for routing; source docs still win | Current |
| Retrieval contracts | `.ai/brain/governance/retrieval-contracts.md` | High | Current |

## Epic 3 Requirements

- Preserve source class, authority, confidence, freshness, and domain ownership in retrieval output.
- Use `.ai/brain/domains/source_inventory.json` as the initial source authority corpus before ranking domain claims.
- Use `.ai/brain/domains/source_of_truth_resolver.json` to decide which sources win per domain before ranking generated summaries or advisory notes.
- Use `.ai/brain/domains/cross_domain_dependency_map.json` as the initial impact-analysis graph and seed list for dependency reasoning.
- Prefer canonical/current source code and docs over generated/advisory artifacts.
- Expose contradictions and `TBD` gaps instead of suppressing them.
- Avoid remote services, embeddings, vector databases, or MCP unless explicitly approved by a later epic decision.
- Regenerate indexes after domain changes and validate with `npm run brain:health`.

## Open Handoff Risks

| Risk | Mitigation |
| --- | --- |
| Domain files become stale summaries. | Use `review_after`, source maps, and source-of-truth hierarchy. |
| Retrieval ranks advisory/generated artifacts too highly. | Epic 3 should use class/authority fields from registry and source maps. |
| Missing facts are inferred by agents. | Preserve `TBD` values and open-question files in retrieval results. |
| Search cannot answer cross-domain impact questions. | Use `cross_domain_dependency_map.md` and `cross_domain_dependency_map.json` as the initial dependency graph; keep `CROSS_DOMAIN_DEPENDENCIES.md` as the compatibility reference. |
| Business hypotheses are retrieved as approved scope. | Use Business `source_map.json`, `kpi_map.md`, `stakeholder_map.md`, `business_risk_report.md`, and `product_alignment_report.md` to preserve `TBD` status, Product-scope constraints, and Operations readiness dependencies. |
