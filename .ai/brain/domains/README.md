# AI Brain Knowledge Domains

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-knowledge-domains` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the Layer 2 Knowledge Domains entrypoint and routes agents to source-aware domain knowledge. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Knowledge Domains organize Makdolan project knowledge into thin, source-aware, validated domain entrypoints. They do not replace canonical project sources, app source code, tests, AI Brain governance, or epic workspaces.

## Domain Set

| Domain | Owner role | Status | Entrypoint |
| --- | --- | --- | --- |
| Product | Product owner | `active` | `product/README.md` |
| UX | UX researcher | `active` | `ux/README.md` |
| Design | Design system owner | `active` | `design/index.md` |
| Architecture | Architecture review board | `active` | `architecture/README.md` |
| Development | Engineering lead | `active` | `development/README.md` |
| Testing | Quality lead | `active` | `testing/README.md` |
| Operations | Operations owner | `active` | `operations/README.md` |
| Business | Business owner | `active` | `business/README.md` |

## Root Contracts

| File | Purpose |
| --- | --- |
| `folder_structure.md` | Normalized Epic 2 domain folder tree, naming convention, file purposes, and ownership model. |
| `IMPLEMENTATION_PLAN.md` | Epic 2 implementation strategy, build plan, and acceptance criteria. |
| `DOMAIN_SCHEMA.md` | Shared schema every domain must follow. |
| `DOMAIN_SCHEMA.yaml` | Machine-readable structured domain schema for full domain records and future Epic 3 retrieval. |
| `DOMAIN_REGISTRY.md` | Registry of all eight domains, owners, purpose, artifacts, source-of-truth routing, dependencies, access, validation, and status. |
| `domain_registry.yaml` | Machine-readable registry of all eight domains, owner roles, source-of-truth routing, artifacts, update frequency, dependency links, access level, validation requirements, and status. |
| `SKELETON_SPEC.md` | Required per-domain file skeleton. |
| `source_confidence_policy.md` | Confidence scoring policy for domain claims. |
| `freshness_policy.md` | Freshness and review policy for domain claims and files. |
| `CROSS_DOMAIN_DEPENDENCIES.md` | Cross-domain dependency and impact model. |
| `cross_domain_dependency_map.md` | Normalized cross-domain dependency map for Epic 3. |
| `cross_domain_dependency_map.json` | Machine-readable cross-domain dependency graph and Epic 3 impact-analysis seed list. |
| `VALIDATION_MODEL.md` | Validation requirements for domain changes. |
| `validation_checklist.md` | Structural and command checks for accepting domain changes. |
| `SOURCE_AUDIT.md` | Audited source inventory used for initial population. |
| `source_inventory.md` | Detailed source inventory table, missing/conflicting/deprecated source lists, and source-of-truth recommendations. |
| `source_inventory.json` | Machine-readable version of the source inventory for future agents and Epic 3 retrieval. |
| `source_of_truth_resolver.md` | Domain-by-domain source authority decisions, rejected/deprecated sources, conflicts, gaps, confidence scores, and cleanup recommendations. |
| `source_of_truth_resolver.json` | Machine-readable source-of-truth resolver for future agents and Epic 3 retrieval ranking. |
| `CONTRADICTIONS_AND_GAPS.md` | Known contradictions and knowledge gaps. |
| `contradiction_report.md` | Normalized contradiction report. |
| `knowledge_gap_report.md` | Normalized knowledge gap report. |
| `domain_quality_report.md` | Strict domain quality validation with pass/fail, scores, blockers, warnings, fixes, and Epic 3 readiness. |
| `domain_quality_report.json` | Machine-readable quality-check result for Epic 3 gating. |
| `clean_pass_remediation_report.md` | Tracks local remediation completed after the conditional quality pass and the owner or evidence decisions still blocking clean pass. |
| `clean_pass_remediation_report.json` | Machine-readable clean-pass remediation status, unresolved blockers, and owner questions. |
| `epic_2_acceptance_report.md` | Acceptance evidence for the normalized Epic 2 structure. |
| `EPIC3_HANDOFF_PACKET.md` | Handoff packet for Epic 3 Intelligence Layer consumption. |
| `epic_3_handoff_packet.md` | Normalized Epic 3 handoff packet path. |

## Use Rules

- Read `.ai/brain/governance/source-of-truth-map.md` before treating any domain claim as authoritative.
- Follow domain source maps to canonical sources before implementing behavior.
- Treat generated files, context packs, planning reports, review reports, and memory as supporting evidence unless the source-of-truth map says otherwise.
- Mark unknowns as `TBD`; do not infer missing product, release, design, business, or operational decisions.
- Do not copy secrets, `.env.local` values, credentials, private user data, payment data, or raw chat transcripts into domain files.
