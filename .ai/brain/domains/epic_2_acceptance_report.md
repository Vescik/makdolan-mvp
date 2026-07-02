# Epic 2 Knowledge Domain Acceptance Report

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-domain-acceptance-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Records acceptance evidence for the Epic 2 Knowledge Domain folder structure. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Acceptance Status

| Gate | Evidence | Status |
| --- | --- | --- |
| All eight domains represented | `domain_registry.yaml` and domain folders for Product, UX, Design, Architecture, Development, Testing, Operations, and Business. | PASS |
| Required domain files exist | Each domain folder contains the normalized Epic 2 files listed in `folder_structure.md`. | PASS |
| Shared validation files exist | `validation_checklist.md`, `contradiction_report.md`, `knowledge_gap_report.md`, and this report exist. | PASS |
| Machine-readable routing exists | `domain_registry.yaml`, each `domain.yaml`, and each `source_map.json`. | PASS |
| Domain registry is complete | `domain_registry.yaml` includes all eight domains with purpose, owner role, key artifacts, source-of-truth, update frequency, dependency links, agent access level, validation requirements, and status. | PASS |
| Source inventory exists | `source_inventory.md` and `source_inventory.json` classify 40 source records with confidence, freshness, authority, domain mapping, risks, limitations, conflicts, missing sources, deprecated candidates, and source-of-truth recommendations. | PASS |
| Source-of-truth resolver exists | `source_of_truth_resolver.md` and `source_of_truth_resolver.json` define domain-by-domain authority decisions, conflicts, unresolved questions, deprecated/rejected sources, confidence scores, and cleanup recommendations. | PASS |
| Cross-domain dependency map exists | `cross_domain_dependency_map.md` and `cross_domain_dependency_map.json` define 27 dependencies across all eight domains, high-impact dependency report, circular dependency report, hidden dependency report, missing-owner report, and Epic 3 impact-analysis seed list. | PASS |
| Knowledge contradiction detector exists | `contradiction_report.md` checks required cross-domain pairs and defines 10 contradictions with two-sided source evidence, severity, likely impact, owner-domain routing, unresolved status, critical contradiction list, and resolution queue. | PASS |
| Knowledge gap detector exists | `knowledge_gap_report.md` reviews all eight domains and defines grouped gaps with severity, recommended source, suggested owner, blocking status, blocking gap list, important non-blocking gap list, recommended resolution backlog, and Epic 3 readiness risks. | PASS |
| Epic 3 impact analysis seed map exists | `epic_3_impact_analysis_seed_map.md` and `epic_3_impact_analysis_seed_map.json` define entity-level relationship seeds with source, confidence, impact, evidence status, example questions, high-impact list, weak evidence report, and retrieval/ranking implications. | PASS |
| Domain quality checker exists | `domain_quality_report.md` and `domain_quality_report.json` validate all eight domains for required files, schema/parseability, source confidence, freshness, owner roles, rules, dependencies, open questions, contradictions, future-scope guardrails, domain scores, recommended fixes, and Epic 3 readiness. | PASS |
| Product domain is populated | Product domain artifacts include product vision, goals, users, personas, features, epics/roadmap status, user stories, acceptance criteria, constraints, decisions, out-of-scope items, success metrics, dependencies, open questions, and validation report. | PASS |
| Product feature extraction exists | Product feature inventory includes 24 feature records with status, source evidence, source authority, confidence, freshness, duplicate/conflict reports, missing acceptance criteria, and missing success metrics. | PASS |
| Product roadmap extraction exists | Product roadmap inventory includes 20 roadmap records with phase/status, source evidence, confidence, freshness, now/next/later grouping, blocked items, deprecated items, roadmap gaps, and priority inconsistencies. | PASS |
| Design domain is populated | Design domain artifacts include visual principles, brand-rule gaps, implemented token candidates, component map, layout rules, typography, colors, spacing, motion/icon gaps, responsive behavior, component states, Design decisions, governance rules, dependencies, open questions, validation report, and design-code mismatch report. | PASS |
| Business domain is populated | Business domain artifacts include sourced goals, target markets, customer segments, stakeholder roles, KPI signals, monetization constraints, cost/revenue gaps, go-to-market gaps, compliance needs, support gaps, risks, decisions, Product alignment, Operations dependencies, open questions, validation report, and explicit `TBD` gaps for unsupported assumptions. | PASS |
| Source confidence policy exists | `source_confidence_policy.md`. | PASS |
| Freshness policy exists | `freshness_policy.md`. | PASS |
| Epic 3 can locate artifacts predictably | `epic_3_handoff_packet.md` and `folder_structure.md` define stable paths; `npm run brain:search` includes `.ai/brain/domains` and YAML files. | PASS |

## Validation Evidence

| Command or check | Result | Evidence |
| --- | --- | --- |
| Structural file check | PASS | All eight domains contain the required normalized files; all shared files exist. |
| YAML parse | PASS | Parsed `domain_registry.yaml` and eight `domain.yaml` files. |
| Domain registry coverage check | PASS | Eight registry entries include required owner, artifact, source-of-truth, dependency, access, validation, update frequency, and status fields. |
| Domain schema-shape check | PASS | Eight `domain.yaml` files include required top-level sections, schema-shaped policies, allowed source classes, and array dependencies. |
| JSON parse | PASS | Parsed eight `source_map.json` files. |
| Source-map authority check | PASS | Eight `source_map.json` files include explicit `authority` for every source record. |
| Source-map class enum check | PASS | Eight `source_map.json` files use schema enum `source_class` values and preserve subtype detail separately. |
| Source inventory structure check | PASS | 40 records include required fields, confidence, freshness, and domain relevance or explicit irrelevant classification. |
| Source-of-truth resolver coverage check | PASS | Eight domain resolutions include primary source-of-truth, conflicts, unresolved questions, confidence scores, and cleanup recommendations. |
| Cross-domain dependency structural check | PASS | Verified 27 dependencies across Product, UX, Design, Architecture, Development, Testing, Operations, and Business with required fields, source/confidence/impact, high-impact report, closed circular report, reciprocal circular flags, hidden report, missing-owner report, and Epic 3 seeds on 2026-07-01. |
| Knowledge contradiction detector structural check | PASS | Verified 10 contradictions across required domain pairs with two-sided source evidence, conflicting claims, severity, likely impact, recommended resolution, owner domain, confidence, unresolved status, critical contradiction list, and resolution queue on 2026-07-01. |
| Knowledge gap detector structural check | PASS | Verified all eight domains reviewed, 30 gap rows, all required gap groups, severity, recommended source, suggested owner role, blocking status, confidence, blocking gap list, important non-blocking gap list, recommended resolution backlog, and Epic 3 readiness risks on 2026-07-01. |
| Epic 3 impact analysis seed map structural check | PASS | Verified 30 relationship seeds, consistent relationship types, source/confidence/impact/example-question coverage, source-backed/inferred/weak evidence labels, high-impact relationship list, weak evidence report, retrieval implications, and ranking implications on 2026-07-01. |
| Epic 2 domain quality checker | PASS | Verified all eight domains have required files, parseable `domain.yaml`, parseable `source_map.json`, owner roles, source confidence, freshness, rules, dependencies, open questions, visible contradictions, visible knowledge gaps, quality scores, recommended fixes, future-scope guardrails, and an Epic 3 readiness score after owner clean-pass decisions on 2026-07-02. |
| Product domain structural check | PASS | Product `domain.yaml` parses; Product `source_map.json` parses; schema-required item fields are present; nine normalized Product files exist; feature map, success metrics, dependencies, acceptance gaps, and `TBD` open questions are present. |
| Product feature extraction check | PASS | Product `feature_inventory.json` parses; 24 features include status, source evidence policy, source authority legend, confidence, and freshness; Markdown includes status groups, duplicate report, conflict report, missing acceptance criteria, and missing success metrics. |
| Product roadmap extraction check | PASS | Product `roadmap.json` parses; 20 roadmap items include phase/status, source evidence, confidence, freshness, acceptance criteria, dependencies, risks, and owner roles; Markdown includes roadmap table, now/next/later grouping, blocked items, deprecated items, gap report, and priority inconsistency report. |
| Design domain structural check | PASS | Parsed Design YAML/JSON artifacts; verified 15 required/new files, shared `DOMAIN_SCHEMA.yaml` keys/enums for entities/relationships/decisions/constraints, 10 source records, token/component/mismatch source-confidence-freshness coverage, component state fields, mismatch severity/owner fields, and central registry/folder/resolver contract wiring on 2026-06-29. |
| Business domain structural check | PASS | Parsed Business YAML/JSON artifacts; verified 9 required files, 8 dedicated Business artifacts, 13 source entries, 9 missing source entries, 8 KPI entries, 10 stakeholder entries, 10 risks, 10 Product alignment entries, 10 open questions, source/confidence/freshness coverage, and central registry/Epic wiring on 2026-07-01. |
| `node --check .ai/brain/scripts/health-check.mjs` | PASS | Health-check script syntax is valid after adding `.ai/brain/domains` scan roots. |
| `npm run brain:index` | PASS | Indexed 428 files across 86 directories after adding Design token/component/mismatch artifacts. |
| `npm run brain:search -- "domain_registry.yaml" --limit=5` | PASS | Top result is `.ai/brain/domains/domain_registry.yaml`. |
| `npm run brain:search -- "Product owner domain.yaml" --limit=5` | PASS | Results include `.ai/brain/domains/product/domain.yaml`. |
| `npm run brain:health` | PASS | 0 errors, 0 warnings; domain local references and generated text secret scan passed after Design domain build. |
| `git diff --check` | PASS | No whitespace or diff hygiene issues. |
| `bash scripts/diff-gate.sh` | PASS | Typecheck, lint, 28 tests, web export, and diff hygiene passed after Design domain build. |
