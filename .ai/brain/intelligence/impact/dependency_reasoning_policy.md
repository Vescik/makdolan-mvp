# Dependency Reasoning Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-dependency-reasoning-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines deterministic dependency reasoning rules for Phase 05 local graph-backed impact reports. |
| domain | AI Brain impact |
| created | 2026-07-02 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-02 |

## Purpose

This policy defines how Phase 05 impact and dependency reasoning uses Epic 2 dependency artifacts. The executable implementation is `npm run brain:impact`, and the report contract is `impact_report.schema.json`.

## Source Inputs

Dependency reasoning uses:

- `.ai/brain/domains/cross_domain_dependency_map.json` for domain-to-domain dependencies.
- `.ai/brain/domains/epic_3_impact_analysis_seed_map.json` for entity-level feature, flow, component, code, test, operations, and KPI relationships.
- `.ai/brain/domains/source_of_truth_resolver.json` for source authority decisions.
- `.ai/brain/domains/domain_quality_report.json` for readiness and validation constraints.
- `.ai/brain/domains/contradiction_report.md` for contradictions.
- `.ai/brain/domains/knowledge_gap_report.md` for gaps.
- Canonical product, architecture, testing, operations, security, and release docs when the impacted area touches those domains.

## Reasoning Rules

Impact reports must:

1. Start from explicit change text and matched paths or domains.
2. Use local deterministic matching only.
3. Preserve dependency IDs, relationship IDs, source paths, owner roles, confidence, and high-impact flags.
4. Expand outward across domain dependencies only as far as needed for validation and stop-condition discovery.
5. Mark low-confidence or weak-evidence edges explicitly.
6. Surface contradictions and gaps as first-class report sections.
7. Recommend validation profiles from `.ai/brain/governance/validation-profiles.md`.
8. Keep generated impact reports advisory until direct source inspection confirms the findings.

## Stop Conditions

Dependency reasoning must stop and report blockers when a change touches:

- Product scope expansion without Product decision evidence.
- Backend, API, provider, auth, analytics, persistence, database, queue, payment, or external data behavior without approved contracts.
- Security, secrets, private data, production data, payment, credential, deployment, release, or destructive operations without explicit approval.
- Public-readiness or release-readiness claims without Operations, Testing, and certification evidence.
- Design-system, accessibility, visual QA, or native-readiness claims without source and validation evidence.
- Contradictions or gaps marked blocking for the affected domain.

## Output Rules

Impact reports must include:

- `report_id`, `generated_at`, `generated_by`, `query`, `change_target`, `target_domain`, `target_domains`, `target_entity_type`, `mode`, and `traversal_depth`.
- `impact_summary`, `affected_domains`, `direct_impacts`, `indirect_impacts`, and `dependency_paths`.
- `high_impact_dependencies`, `hidden_dependencies`, `circular_dependencies`, `weak_evidence_dependencies`, and `missing_owner_dependencies`.
- `risks`, `blockers`, `open_questions`, `validation_requirements`, `tests_or_checks`, `operations_checks`, `business_impacts`, and `release_readiness_warnings`.
- `contradictions`.
- `gaps`.
- `confidence_summary`, `freshness_summary`, `metadata_missing`, and `suggested_next_files`.
- `assumptions_not_allowed`.
- `stop_conditions`.
- `safe_to_proceed` and `human_review_required`.
- `source_records`, `graph_inputs_used`, `graph_normalization`, `domain_quality_findings`, `warnings`, and `validation`.

Generated impact reports must normalize graph domains to canonical single-domain values. If a seed relationship references multiple domains, the report generator must split that relationship into deterministic per-domain graph edges instead of emitting semicolon-combined domain names.

Generated impact reports must not edit source-of-truth docs, mark themselves as canonical implementation evidence, or claim that a change is safe without validation.
