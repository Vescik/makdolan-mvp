# Epic 2 Knowledge Domain Folder Structure

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-domain-folder-structure` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the stable folder and file structure for Epic 2 Knowledge Domains. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Full File Tree

```text
.ai/brain/domains/
  folder_structure.md
  domain_registry.yaml
  cross_domain_dependency_map.md
  cross_domain_dependency_map.json
  source_confidence_policy.md
  freshness_policy.md
  validation_checklist.md
  source_inventory.md
  source_inventory.json
  source_of_truth_resolver.md
  source_of_truth_resolver.json
  contradiction_report.md
  knowledge_gap_report.md
  domain_quality_report.md
  domain_quality_report.json
  clean_pass_remediation_report.md
  clean_pass_remediation_report.json
  epic_2_acceptance_report.md
  epic_3_impact_analysis_seed_map.md
  epic_3_impact_analysis_seed_map.json
  epic_3_handoff_packet.md
  product/
    domain.yaml
    index.md
    source_map.json
    feature_inventory.md
    feature_inventory.json
    roadmap.md
    roadmap.json
    glossary.md
    decisions.md
    rules.md
    dependency_map.md
    open_questions.md
    validation_report.md
  ux/
    domain.yaml
    index.md
    source_map.json
    flow_inventory.md
    flow_inventory.json
    screen_state_map.md
    screen_state_map.json
    accessibility_audit.md
    accessibility_audit.json
    glossary.md
    decisions.md
    rules.md
    dependency_map.md
    open_questions.md
    validation_report.md
  design/
    domain.yaml
    index.md
    source_map.json
    token_map.md
    token_map.json
    component_map.md
    component_map.json
    design_code_mismatch_report.md
    design_code_mismatch_report.json
    glossary.md
    decisions.md
    rules.md
    dependency_map.md
    open_questions.md
    validation_report.md
  architecture/
    domain.yaml
    index.md
    source_map.json
    system_boundary_map.md
    system_boundary_map.json
    data_flow_map.md
    data_flow_map.json
    architecture_risk_report.md
    architecture_risk_report.json
    glossary.md
    decisions.md
    rules.md
    dependency_map.md
    open_questions.md
    validation_report.md
  development/
    domain.yaml
    index.md
    source_map.json
    repository_map.md
    repository_map.json
    api_map.md
    api_map.json
    data_model_map.md
    data_model_map.json
    glossary.md
    decisions.md
    rules.md
    dependency_map.md
    open_questions.md
    validation_report.md
  testing/
    domain.yaml
    index.md
    source_map.json
    glossary.md
    decisions.md
    rules.md
    dependency_map.md
    open_questions.md
    validation_report.md
  operations/
    domain.yaml
    index.md
    source_map.json
    glossary.md
    decisions.md
    rules.md
    dependency_map.md
    open_questions.md
    validation_report.md
  business/
    domain.yaml
    index.md
    source_map.json
    glossary.md
    decisions.md
    rules.md
    dependency_map.md
    open_questions.md
    validation_report.md
```

Historical uppercase and dash-case files may remain as compatibility artifacts, but the tree above is the Epic 2 normalized structure for new agents and Epic 3 retrieval.

## Shared File Purposes

| File | Purpose |
| --- | --- |
| `domain_registry.yaml` | Machine-readable registry of all eight domains, owner roles, source-of-truth routing, artifacts, update frequency, dependency links, access level, validation requirements, and status. |
| `cross_domain_dependency_map.md` | Human-readable dependency model for cross-domain impact analysis, high-impact dependency reporting, circular dependency reporting, hidden dependency reporting, missing-owner reporting, and Epic 3 seed routing. |
| `cross_domain_dependency_map.json` | Machine-readable cross-domain dependency graph for Epic 3 impact analysis, dependency reasoning, and retrieval ranking. |
| `source_confidence_policy.md` | Confidence scoring rules for claims, sources, and generated summaries. |
| `freshness_policy.md` | Freshness, review, stale-artifact, and refresh rules for domain files. |
| `validation_checklist.md` | Required checks before accepting domain changes or handing artifacts to Epic 3. |
| `source_inventory.md` | Human-readable inventory of source records, missing sources, conflicts, deprecated candidates, and source-of-truth recommendations. |
| `source_inventory.json` | Machine-readable source inventory for future agents and Epic 3 retrieval. |
| `source_of_truth_resolver.md` | Human-readable domain-by-domain source authority decisions, rejected/deprecated sources, conflicts, unresolved questions, confidence scores, and cleanup recommendations. |
| `source_of_truth_resolver.json` | Machine-readable source-of-truth resolver for future agents and Epic 3 retrieval ranking. |
| `contradiction_report.md` | Known source mismatches and contradiction handling decisions. |
| `knowledge_gap_report.md` | Known TBDs and missing evidence that agents must not invent. |
| `domain_quality_report.md` | Human-readable strict domain quality validation for completeness, source quality, schema compliance, contradictions, blockers, domain scores, and Epic 3 readiness. |
| `domain_quality_report.json` | Machine-readable quality-check result for Epic 3 retrieval gating and future validator consumption. |
| `clean_pass_remediation_report.md` | Human-readable tracker for local clean-pass remediation, remaining external or owner-supplied blockers, owner questions, and next action before unconditional pass claims. |
| `clean_pass_remediation_report.json` | Machine-readable clean-pass remediation status for future validators and Epic 3 readiness gating. |
| `epic_2_acceptance_report.md` | Epic 2 structure acceptance evidence and current pass status. |
| `epic_3_impact_analysis_seed_map.md` | Human-readable feature, flow, component, API, model, test, operations, and KPI relationship seeds for Epic 3 impact analysis. |
| `epic_3_impact_analysis_seed_map.json` | Machine-readable relationship seed graph for Epic 3 retrieval, ranking, structured context, and dependency reasoning. |
| `epic_3_handoff_packet.md` | Handoff inputs, constraints, and expectations for Epic 3 retrieval systems. |

## Domain File Purposes

| File | Purpose |
| --- | --- |
| `domain.yaml` | Machine-readable domain metadata, ownership, source-of-truth list, policies, dependencies, and quality gates. |
| `index.md` | Human-readable domain entrypoint with ownership, source hierarchy, structured knowledge, validation, and stop conditions. |
| `source_map.json` | Machine-readable source inventory with source class, usage, confidence, freshness, and verification date. |
| `feature_inventory.md` | Product-domain feature extraction with status groups, source evidence, duplicate/conflict reports, acceptance gaps, metric gaps, confidence, freshness, and source authority legend. |
| `feature_inventory.json` | Machine-readable Product feature inventory for Epic 3 retrieval and reasoning. |
| `roadmap.md` | Product-domain roadmap extraction with roadmap table, now/next/later grouping, blocked/deprecated items, gap report, priority inconsistency report, confidence, freshness, and source authority legend. |
| `roadmap.json` | Machine-readable Product roadmap inventory for Epic 3 retrieval, ranking, and dependency reasoning. |
| `flow_inventory.md` | UX-domain flow extraction with flow table, incomplete-flow report, duplicate-flow report, missing-error-handling report, usability-testing candidates, confidence, freshness, and source authority legend. |
| `flow_inventory.json` | Machine-readable UX flow inventory for Epic 3 retrieval, impact analysis, and testing coverage reasoning. |
| `screen_state_map.md` | UX-domain screen-state extraction with screen-state table, missing-state report, ambiguous interaction report, accessibility notes, testing implications, confidence, freshness, and source authority legend. |
| `screen_state_map.json` | Machine-readable UX screen-state map for Epic 3 retrieval, Product acceptance, Design component mapping, Development impact analysis, and Testing coverage reasoning. |
| `accessibility_audit.md` | UX-domain accessibility audit with knowledge summary, issue severity, rules, open questions, Testing requirements, gap report, confidence, source evidence, and related domain mapping. |
| `accessibility_audit.json` | Machine-readable UX accessibility audit for Epic 3 retrieval, Design/Development/Testing impact analysis, and validation planning. |
| `token_map.md` | Design-domain implemented token-candidate map with color, typography, spacing, radius, border, opacity, motion, breakpoint, shadow, z-index, iconography gaps, duplicate report, unused-token report, hardcoded-value report, naming inconsistency report, Design/code token conflict report, confidence, freshness, and source evidence. |
| `token_map.json` | Machine-readable Design token-candidate map and token extraction reports for Epic 3 retrieval and future tokenization planning. |
| `component_map.md` | Design-domain component and pattern map with shared primitives, screen-level patterns, release asset patterns, props, known/missing/not-applicable states, accessibility requirements, responsive behavior, token dependencies, source evidence, Development dependencies, Testing dependencies, confidence, freshness, undocumented-prop report, accessibility-gap report, Design/code mismatch report, and test coverage implication report. |
| `component_map.json` | Machine-readable Design component map and component extraction reports for Epic 3 retrieval, impact analysis, Development dependency reasoning, and Testing coverage reasoning. |
| `design_code_mismatch_report.md` | Design-domain report of formal-design gaps, code/design mismatch risks, recommended fixes, open questions, Testing requirements, owner domains, severity, confidence, and freshness. |
| `design_code_mismatch_report.json` | Machine-readable Design-code mismatch report for Epic 3 retrieval and validation planning. |
| `system_boundary_map.md` | Architecture-domain map of current and planned system boundaries, responsibilities, dependencies, consumers, trust levels, circular dependency findings, undocumented integrations, and security boundary risks. |
| `system_boundary_map.json` | Machine-readable Architecture system boundary map for Epic 3 retrieval, impact analysis, security review, and dependency reasoning. |
| `data_flow_map.md` | Architecture-domain map of current and planned data flows, data entities, transformations, storage locations, permissions, failure modes, retry behavior, logging, monitoring, tests, sensitive data, validation gaps, monitoring gaps, and failure-handling gaps. |
| `data_flow_map.json` | Machine-readable Architecture data-flow map for Epic 3 retrieval, Product/Testing/Operations impact analysis, and privacy/security planning. |
| `architecture_risk_report.md` | Architecture-domain report of architecture/code drift, hidden dependencies, unclear ownership, security risks, scalability risks, and required follow-up. |
| `architecture_risk_report.json` | Machine-readable Architecture risk report for Epic 3 retrieval and validation planning. |
| `repository_map.md` | Development-domain map of repository folders, modules, config, scripts, tests, docs, generated artifacts, ownership, dependencies, consumers, coverage, unclear folders, dead-code candidates, duplicate modules, missing ownership, and missing READMEs. |
| `repository_map.json` | Machine-readable Development repository map for Epic 3 retrieval, implementation planning, and impact analysis. |
| `api_map.md` | Development-domain map of route, function, CLI, workflow, missing backend/event API surfaces, request/response shape, auth, validation, error behavior, tests, and security concerns. |
| `api_map.json` | Machine-readable Development API/interface map for Epic 3 retrieval, impact analysis, and validation planning. |
| `data_model_map.md` | Development-domain map of shipped TypeScript data models, local seed data, planned persistence models, data-model gaps, and source rules. |
| `data_model_map.json` | Machine-readable Development data-model map for Epic 3 retrieval and source-aware implementation planning. |
| `glossary.md` | Domain terms with definitions, source evidence, confidence, and freshness. |
| `decisions.md` | Accepted, deferred, rejected, proposed, or TBD domain decisions. |
| `rules.md` | Domain-specific operating rules, source requirements, and stop conditions. |
| `dependency_map.md` | Upstream and downstream domain relationships with impact and validation notes. |
| `open_questions.md` | Domain questions, owner roles, source evidence, status, and review timing. |
| `validation_report.md` | Current validation state, required checks, gaps, and evidence expectations. |

## Naming Convention

- Domain folder names are lowercase singular nouns: `product`, `ux`, `design`, `architecture`, `development`, `testing`, `operations`, `business`.
- Normalized shared files use lowercase snake_case.
- Normalized domain files use lowercase snake_case, except `glossary.md` and `rules.md`, which are already stable lowercase names.
- Machine-readable files use `.yaml` or `.json`.
- Human-readable contracts, reports, and maps use `.md`.
- Unknown or unsourced information must be written as `TBD`.

## Folder Ownership Model

| Folder | Owner role | Primary responsibility |
| --- | --- | --- |
| `.ai/brain/domains/` | AI Brain maintainers | Shared policies, registry, validation checklist, contradiction/gap reports, and Epic 3 handoff. |
| `.ai/brain/domains/product/` | Product owner | Product scope, MVP boundaries, and product decisions. |
| `.ai/brain/domains/ux/` | UX researcher | User flows, research evidence, accessibility observations, and usability gaps. |
| `.ai/brain/domains/design/` | Design system owner | Visual design guidance, UI primitive constraints, and design-system gaps. |
| `.ai/brain/domains/architecture/` | Architecture review board | ADRs, stack constraints, and current-vs-future architecture boundaries. |
| `.ai/brain/domains/development/` | Engineering lead | Code map, implementation workflow, local tooling, and source behavior routing. |
| `.ai/brain/domains/testing/` | Quality lead | Validation commands, evidence expectations, and smoke-test routing. |
| `.ai/brain/domains/operations/` | Operations owner | CI, release gates, automation policy, security preflight, and publication gates. |
| `.ai/brain/domains/business/` | Business owner | Monetization stance, market assumptions, metrics, and business evidence gaps. |
