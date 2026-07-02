# Dependency Reasoning Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-dependency-reasoning-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines future deterministic dependency reasoning rules without implementing traversal code. |
| domain | AI Brain impact |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Purpose

This policy defines how future Phase 05 impact and dependency reasoning should use Epic 2 dependency artifacts. It is policy only. It does not implement impact traversal or graph execution.

Phase 05 will implement impact/dependency reasoning using `impact_report.schema.json`.

## Source Inputs

Future dependency reasoning should use:

- `.ai/brain/domains/cross_domain_dependency_map.json` for domain-to-domain dependencies.
- `.ai/brain/domains/epic_3_impact_analysis_seed_map.json` for entity-level feature, flow, component, code, test, operations, and KPI relationships.
- `.ai/brain/domains/source_of_truth_resolver.json` for source authority decisions.
- `.ai/brain/domains/domain_quality_report.json` for readiness and validation constraints.
- `.ai/brain/domains/contradiction_report.md` for contradictions.
- `.ai/brain/domains/knowledge_gap_report.md` for gaps.
- Canonical product, architecture, testing, operations, security, and release docs when the impacted area touches those domains.

## Reasoning Rules

Future impact reports must:

1. Start from explicit change text and matched paths or domains.
2. Use local deterministic matching only.
3. Preserve dependency IDs, relationship IDs, source paths, owner roles, confidence, and high-impact flags.
4. Expand outward across domain dependencies only as far as needed for validation and stop-condition discovery.
5. Mark low-confidence or weak-evidence edges explicitly.
6. Surface contradictions and gaps as first-class report sections.
7. Recommend validation profiles from `.ai/brain/governance/validation-profiles.md`.
8. Keep generated impact reports advisory until direct source inspection confirms the findings.

## Stop Conditions

Future dependency reasoning must stop and report blockers when a change touches:

- Product scope expansion without Product decision evidence.
- Backend, API, provider, auth, analytics, persistence, database, queue, payment, or external data behavior without approved contracts.
- Security, secrets, private data, production data, payment, credential, deployment, release, or destructive operations without explicit approval.
- Public-readiness or release-readiness claims without Operations, Testing, and certification evidence.
- Design-system, accessibility, visual QA, or native-readiness claims without source and validation evidence.
- Contradictions or gaps marked blocking for the affected domain.

## Output Rules

Impact reports must include:

- `matched_domains` with owner roles and confidence.
- `dependency_edges` with source and target domains.
- `impacted_files` with reason and source class.
- `validation_recommendations`.
- `contradictions`.
- `gaps`.
- `risk_level`.
- `stop_conditions`.
- `next_actions`.

Generated impact reports must not edit source-of-truth docs, mark themselves as canonical implementation evidence, or claim that a change is safe without validation.
