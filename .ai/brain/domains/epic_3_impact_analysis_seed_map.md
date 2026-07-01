# Epic 3 Impact Analysis Seed Map

Metadata:

| Field | Value |
| --- | --- |
| id | `epic3-impact-analysis-seed-map` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Provides source-backed and explicitly inferred relationship seeds for Epic 3 impact analysis, dependency reasoning, retrieval ranking, and structured context assembly. |
| domain | Knowledge domains |
| prompt | `MIP-E2-XDOMAIN-004` |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable companion: `.ai/brain/domains/epic_3_impact_analysis_seed_map.json`.

## Scope

This map converts Epic 2 domain artifacts into relationship seeds that Epic 3 can use for impact analysis. It is more granular than the cross-domain dependency map: it links features, UX flows, Design components, Development APIs/data models, Testing coverage items, Operations signals, and Business KPIs.

Generated domain artifacts remain routing aids. Epic 3 must still retrieve the linked source artifacts and primary source evidence before making implementation or readiness decisions.

## Relationship Type Catalog

| Relationship type | Meaning | Allowed evidence status |
| --- | --- | --- |
| `feature_affects_ux_flow` | Product feature changes can alter a UX flow or user-facing state. | `source-backed`, `inferred`, `weak` |
| `feature_requires_test` | Product feature readiness depends on specific test coverage or manual evidence. | `source-backed`, `weak` |
| `feature_measured_by_kpi` | Product feature is tied to a Business KPI or success signal. | `source-backed`, `weak` |
| `ux_flow_uses_design_component` | UX flow depends on a Design component or screen-level pattern. | `source-backed`, `weak` |
| `design_component_maps_to_code` | Design component maps to implementation source. | `source-backed`, `weak` |
| `code_route_exposes_interface` | Route or module exposes an internal app interface used by flows/features. | `source-backed` |
| `code_interface_uses_data_model` | API/function/route depends on a TypeScript data model or seed-data shape. | `source-backed` |
| `api_requires_test` | API/interface readiness depends on test or smoke evidence. | `source-backed`, `weak` |
| `service_requires_monitoring` | Service, release gate, or future runtime needs observability. | `source-backed`, `inferred`, `weak` |
| `operations_gate_constrains_readiness` | Operations evidence gates Product, Testing, Business, or release claims. | `source-backed` |
| `business_hypothesis_requires_review` | Business hypothesis needs Product, Architecture, Operations, Security, or Testing review before implementation. | `source-backed`, `inferred` |

## Impact-Ready Relationship Map

| Relationship ID | Source entity | Source domain | Target entity | Target domain | Relationship type | Evidence status | Change impact | Confidence | Source | Example question this relationship helps answer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `E3-REL-001` | `product-feature-001` Budget-first search | Product | `UX-FLOW-001` Budget-first recommendation flow | UX | `feature_affects_ux_flow` | `source-backed` | Budget-search changes can alter the core home -> preferences -> results -> details path, recovery states, and smoke coverage. | High | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/ux/flow_inventory.md`; `docs/product/MVP_SCOPE.md` | If budget input rules change, which UX flow must be reviewed? |
| `E3-REL-002` | `product-feature-004` Simple preference selection | Product | `UX-FLOW-002` Preference selection flow | UX | `feature_affects_ux_flow` | `source-backed` | Preference vocabulary or optionality changes affect chip UX, route params, scoring, labels, and tests. | High | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/ux/flow_inventory.md`; `src/screens/PreferencesScreen.tsx` | If a new preference tag is added, which flow changes? |
| `E3-REL-003` | `product-feature-006` Simple result cards | Product | `UX-FLOW-005` Recommendation details flow | UX | `feature_affects_ux_flow` | `source-backed` | Card surface or reason-chip changes can alter navigation, detail expectations, hidden-field rules, and Product approval needs. | High | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/ux/flow_inventory.md`; `.ai/brain/domains/contradiction_report.md` | If result-card reason chips change, what UX flow and Product contradiction are affected? |
| `E3-REL-004` | `product-feature-008` Empty and invalid states | Product | `UX-FLOW-003`; `UX-FLOW-004` | UX | `feature_affects_ux_flow` | `source-backed` | Recovery-copy or validation changes affect invalid-budget and no-results flows plus manual smoke requirements. | High | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/ux/flow_inventory.md`; `src/screens/budgetValidation.ts` | Which recovery flows are impacted by validation copy changes? |
| `E3-REL-005` | `product-feature-003` Manual location input | Product | `UX-FLOW-006` Rzeszow test-market orientation flow | UX | `feature_affects_ux_flow` | `weak` | Manual location remains unresolved; implementation or copy changes can break Rzeszow-only framing and Product scope. | Medium | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/ux/flow_inventory.md`; `.ai/brain/domains/knowledge_gap_report.md` | Is manual location safe to implement from current evidence? |
| `E3-REL-006` | `UX-FLOW-001` Budget-first recommendation flow | UX | `DESIGN-COMP-001`; `DESIGN-COMP-002`; `DESIGN-COMP-004`; `DESIGN-COMP-007` | Design | `ux_flow_uses_design_component` | `source-backed` | Flow changes can require AppShell, Button, budget input, and result-card visual/state updates. | High | `.ai/brain/domains/ux/flow_inventory.md`; `.ai/brain/domains/design/component_map.md`; `src/ui/`; `src/screens/` | Which Design components should be reviewed for the main recommendation flow? |
| `E3-REL-007` | `UX-FLOW-002` Preference selection flow | UX | `DESIGN-COMP-006` Preference chip | Design | `ux_flow_uses_design_component` | `source-backed` | Preference flow changes can affect chip selected state, checkbox semantics, tag labels, and accessibility tests. | High | `.ai/brain/domains/ux/flow_inventory.md`; `.ai/brain/domains/design/component_map.md`; `src/screens/PreferencesScreen.tsx` | Which component is impacted by preference-label changes? |
| `E3-REL-008` | `UX-FLOW-003`; `UX-FLOW-004` recovery flows | UX | `DESIGN-COMP-002`; `DESIGN-COMP-008` | Design | `ux_flow_uses_design_component` | `source-backed` | Error or empty-state changes affect Button states, empty-state panel behavior, and recovery action evidence. | High | `.ai/brain/domains/ux/flow_inventory.md`; `.ai/brain/domains/design/component_map.md`; `src/screens/RecommendationResultsScreen.tsx` | Which visual patterns change when no-results recovery changes? |
| `E3-REL-009` | `UX-FLOW-005` Recommendation details flow | UX | `DESIGN-COMP-009`; `DESIGN-COMP-010` | Design | `ux_flow_uses_design_component` | `source-backed` | Detail flow changes can affect reason/tag chip display, semantic grouping, and contrast evidence. | High | `.ai/brain/domains/ux/flow_inventory.md`; `.ai/brain/domains/design/component_map.md`; `src/screens/RecommendationDetailsScreen.tsx` | Which chips need review when details content changes? |
| `E3-REL-010` | `DESIGN-COMP-002` Button | Design | `src/ui/Button.tsx` | Development | `design_component_maps_to_code` | `source-backed` | Button visual/state/a11y changes require source, tests, and manual smoke updates. | High | `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/development/repository_map.md`; `src/ui/Button.tsx` | Where is the Button implemented? |
| `E3-REL-011` | `DESIGN-COMP-006` Preference chip | Design | `src/screens/PreferencesScreen.tsx`; `DEV-API-011`; `DEV-API-013` | Development | `design_component_maps_to_code` | `source-backed` | Chip changes affect screen-local Pressable code, preference parsing, tag labels, and tests. | High | `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/development/api_map.md`; `src/screens/PreferencesScreen.tsx` | What code paths are touched by preference chip changes? |
| `E3-REL-012` | `DESIGN-COMP-007` Result card link | Design | `src/screens/RecommendationResultsScreen.tsx`; `DEV-API-010` | Development | `design_component_maps_to_code` | `source-backed` | Card layout changes can alter UI-safe view models, hidden-field exposure, route navigation, and manual smoke. | High | `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/testing/coverage_map.md` | What implementation surfaces must be checked when result cards change? |
| `E3-REL-013` | `DEV-API-001` Root budget route | Development | `UX-FLOW-001`; `UX-FLOW-003` | UX | `code_route_exposes_interface` | `source-backed` | Route changes affect budget entry, invalid-budget recovery, and route smoke evidence. | High | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/ux/flow_inventory.md`; `app/index.tsx` | Which UX flows use the root route? |
| `E3-REL-014` | `DEV-API-003` Results route | Development | `UX-FLOW-001`; `UX-FLOW-004`; `UX-FLOW-005` | UX | `code_route_exposes_interface` | `source-backed` | Results route changes can affect main flow, empty state, card navigation, and details entry. | High | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/ux/flow_inventory.md`; `app/results.tsx`; `src/screens/RecommendationResultsScreen.tsx` | Which UX states are impacted by results-route changes? |
| `E3-REL-015` | `DEV-API-007` getRecommendationResponse | Development | `DEV-DATA-006`; `DEV-DATA-012`; `DEV-DATA-016` | Development | `code_interface_uses_data_model` | `source-backed` | Scoring changes depend on SearchInput, RecommendationCandidate, and RecommendationResponse shapes and can affect Product, Testing, and Business metrics. | High | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/development/data_model_map.md`; `src/domain/recommendations/scoring.ts` | Which data models are used by recommendation response logic? |
| `E3-REL-016` | `DEV-API-014` Local seed exports | Development | `DEV-DATA-005`; `DEV-DATA-007`; `DEV-DATA-008`; `DEV-DATA-010` | Development | `code_interface_uses_data_model` | `source-backed` | Seed-data changes can affect RestaurantBrand, RestaurantOutlet, MenuItem, price confidence, scoring, Product data reliability, and coverage-gap KPIs. | High | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/development/data_model_map.md`; `.ai/brain/domains/business/kpi_map.md` | Which models must be checked when seed data changes? |
| `E3-REL-017` | `DEV-API-006` validateBudgetInput | Development | `src/screens/budgetValidation.test.ts` | Testing | `api_requires_test` | `source-backed` | Budget validation changes require unit tests and route/manual smoke checks. | High | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/testing/coverage_map.md`; `src/screens/budgetValidation.test.ts` | What tests cover budget validation? |
| `E3-REL-018` | `DEV-API-007`; `DEV-API-008`; `DEV-API-009` scoring interfaces | Development | `src/domain/recommendations/scoring.test.ts` | Testing | `api_requires_test` | `source-backed` | Scoring and ranking changes require unit coverage and Product hidden-field checks. | High | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/testing/coverage_map.md`; `src/domain/recommendations/scoring.test.ts` | Which tests should run after scoring changes? |
| `E3-REL-019` | `DEV-API-012` buildReasonChips | Development | `src/domain/recommendations/reasonChips.test.ts` | Testing | `api_requires_test` | `source-backed` | Reason-chip changes need unit coverage and Product card-surface reconciliation. | High | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/testing/coverage_map.md`; `.ai/brain/domains/contradiction_report.md` | What validates reason-chip logic? |
| `E3-REL-020` | `product-feature-001` Budget-first search | Product | `BIZ-KPI-001` Budget search completion rate | Business | `feature_measured_by_kpi` | `source-backed` | Budget-first success claims need completed user-test or analytics evidence before KPI readiness. | High | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/business/kpi_map.md`; `docs/product/PRD.md` | Which KPI measures budget-search success? |
| `E3-REL-021` | `product-feature-005`; `product-feature-006`; `product-feature-007` recommendations | Product | `BIZ-KPI-002`; `BIZ-KPI-006` | Business | `feature_measured_by_kpi` | `source-backed` | Recommendation changes affect usefulness and trust metrics, both currently missing measured data sources. | High | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/business/kpi_map.md`; `docs/testing/USER_TESTING_PLAN.md` | Which KPIs are affected by recommendation card/detail changes? |
| `E3-REL-022` | `product-feature-009`; `product-feature-016`; `product-feature-019` data coverage | Product | `BIZ-KPI-004`; `BIZ-KPI-007` | Business | `feature_measured_by_kpi` | `source-backed` | Seed-data and reliability changes affect coverage-gap and price-mismatch metrics. | High | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/business/kpi_map.md`; `docs/data/DATA_STRATEGY.md` | Which Business metrics are affected by seed-data expansion? |
| `E3-REL-023` | `product-feature-001` Budget-first search | Product | `coverage_map:product-feature-001` | Testing | `feature_requires_test` | `source-backed` | Core search is partially covered by unit tests and still needs manual route evidence. | High | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/testing/coverage_map.md` | Is budget-first search fully covered? |
| `E3-REL-024` | `product-feature-017` Automated web E2E smoke | Product | `coverage_map:product-feature-017` | Testing | `feature_requires_test` | `weak` | E2E smoke is proposed and uncovered; treat as backlog, not current readiness evidence. | Medium | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/testing/coverage_map.md`; `.ai/brain/domains/knowledge_gap_report.md` | What is missing before web E2E can be claimed? |
| `E3-REL-025` | `DEV-API-018` REST/GraphQL/RPC backend APIs | Development | `coverage_map:DEV-API-018`; `OPS-OBS-009`; `OPS-OBS-010` | Testing; Operations | `api_requires_test` | `weak` | Future backend API work needs contracts, tests, runtime logs, metrics, alerts, and security controls before implementation. | High | `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/testing/coverage_map.md`; `.ai/brain/domains/operations/observability_map.md`; `.ai/brain/domains/knowledge_gap_report.md` | What would be required before adding backend APIs? |
| `E3-REL-026` | `OPS-ENV-004` GitHub Actions CI | Operations | `OPS-OBS-001`; `OPS-OBS-002`; `OPS-OBS-003` | Operations | `service_requires_monitoring` | `source-backed` | CI/review workflow changes affect log evidence, gate thresholds, and PR/release readiness. | High | `.ai/brain/domains/operations/environment_map.md`; `.ai/brain/domains/operations/observability_map.md`; `.github/workflows/` | What observability exists for GitHub Actions gates? |
| `E3-REL-027` | `OPS-ENV-011`; `OPS-ENV-012`; `OPS-ENV-013` preview/staging/production | Operations | `OPS-OBS-009`; `OPS-OBS-010`; `OPS-OBS-012`; `OPS-OBS-013` | Operations | `service_requires_monitoring` | `weak` | Hosted environment work is missing; production readiness needs runtime logs, metrics, dashboards, alerts, health checks, and incident links. | High | `.ai/brain/domains/operations/environment_map.md`; `.ai/brain/domains/operations/observability_map.md`; `.ai/brain/domains/knowledge_gap_report.md` | What monitoring gaps block production readiness? |
| `E3-REL-028` | `OPS-ENV-008` Final epic certification workflow | Operations | Epic release readiness | Operations | `operations_gate_constrains_readiness` | `source-backed` | Release creation depends on final certification PASS and release workflow constraints; local phase work does not imply release readiness. | High | `.ai/brain/domains/operations/environment_map.md`; `.github/workflows/final-epic-certification.yml`; `.github/workflows/create-github-release.yml`; `docs/epic-branch-policy.md` | What gate blocks a GitHub Release? |
| `E3-REL-029` | `BIZ-KPI-008` Willingness-to-pay or conversion signal | Business | `product-feature-020`; `product-feature-021`; `product-feature-022`; `product-feature-024` | Product | `business_hypothesis_requires_review` | `source-backed` | Monetization/conversion work is future-only and requires Product approval, Operations readiness, security/privacy review, and Testing evidence. | Medium | `.ai/brain/domains/business/kpi_map.md`; `.ai/brain/domains/product/feature_inventory.md`; `docs/product/MONETIZATION_PLAN.md` | Which Product features must not be implemented from monetization hypotheses alone? |
| `E3-REL-030` | `product-feature-020` Analytics dashboard | Product | `DEV-API-018`; `OPS-OBS-010`; `BIZ-KPI-001`; `BIZ-KPI-002`; `BIZ-KPI-003`; `BIZ-KPI-004`; `BIZ-KPI-005`; `BIZ-KPI-006`; `BIZ-KPI-007`; `BIZ-KPI-008` | Development; Operations; Business | `business_hypothesis_requires_review` | `inferred` | Analytics would create API/data/observability/privacy work and could change every KPI data source. | Medium | `.ai/brain/domains/product/feature_inventory.md`; `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/operations/observability_map.md`; `.ai/brain/domains/business/kpi_map.md` | What domains are affected by adding analytics? |

## High-Impact Relationship List

| Relationship IDs | Why high impact | Required Epic 3 handling |
| --- | --- | --- |
| `E3-REL-001`; `E3-REL-004`; `E3-REL-013`; `E3-REL-014`; `E3-REL-023` | The budget-first flow is the core Product/UX/Development/Testing path. | Retrieve Product feature, UX flow, route API, coverage, and smoke evidence together. |
| `E3-REL-003`; `E3-REL-009`; `E3-REL-012`; `E3-REL-019`; `E3-REL-021` | Recommendation cards/details connect Product scope, UX, Design chips, code adapters, tests, and Business trust/usefulness KPIs. | Rank Product decisions and contradiction report above generated summaries before changing cards or explanations. |
| `E3-REL-015`; `E3-REL-016`; `E3-REL-018`; `E3-REL-022` | Scoring and seed data drive recommendation correctness, coverage gaps, price reliability, and Business metrics. | Retrieve data models, scoring APIs, tests, Product data decisions, and KPI gaps together. |
| `E3-REL-025`; `E3-REL-027`; `E3-REL-028` | Future backend/production/release work is blocked by tests, observability, operations gates, and missing readiness evidence. | Treat weak or missing Operations/Testing evidence as blockers for production/release claims. |
| `E3-REL-029`; `E3-REL-030` | Business monetization and analytics hypotheses can expand Product, Development, Architecture, Operations, Testing, and privacy scope. | Preserve hypothesis lifecycle and require Product/Business/Operations/Testing review before implementation. |

## Weak Relationship Evidence Report

| Relationship ID | Weak or missing evidence | Impact | Required source to strengthen |
| --- | --- | --- | --- |
| `E3-REL-005` | Manual location remains unresolved between Product docs and shipped fixed Rzeszow behavior. | Location work can expand scope or break market framing. | Superseding Product decision and acceptance criteria. |
| `E3-REL-024` | Web E2E smoke is proposed and uncovered; no harness or completed route evidence exists. | E2E readiness cannot be claimed from current unit tests. | Approved E2E harness or completed manual smoke artifact. |
| `E3-REL-025` | Backend/API implementation, contracts, tests, runtime logs, metrics, and security controls are missing. | Future backend work must be blocked until contracts and controls exist. | Backend/API contract, security preflight, test plan, and Operations runbook. |
| `E3-REL-027` | Hosted preview/staging/production environments and runtime observability are missing. | Production readiness cannot be inferred from local gates. | Hosted environment config, observability config, alert owners, and health checks. |
| `E3-REL-030` | Analytics scope, event model, privacy review, implementation, and KPI data sources are missing. | Analytics can silently create Product, privacy, Operations, and Business scope. | Approved analytics Product decision, data contract, privacy review, and observability plan. |

## Epic 3 Retrieval Implications

- Retrieve relationship seeds as graph edges, not source-of-truth claims.
- For `source-backed` relationships, retrieve the relationship source files plus their primary source references.
- For `inferred` relationships, show inference status and require the user or future Epic 3 implementation to inspect all listed source domains before planning work.
- For `weak` relationships, surface the missing evidence report before any implementation suggestion.
- Always include `confidence`, `evidence_status`, and the example question in structured context so downstream agents know how the edge should be used.
- Prefer Product decisions, source code, tests, Operations workflows, and Business/KPI source docs over generated relationship prose.

## Epic 3 Ranking Implications

| Ranking rule | Applies to | Rationale |
| --- | --- | --- |
| Rank source-backed high-impact relationships first. | Core Product/UX/Development/Testing paths. | These relationships define the highest blast-radius changes and should shape context packs. |
| Rank weak relationships as blockers, not lower-priority facts. | Manual location, E2E, backend, production, analytics. | Weak evidence is a risk signal and must be visible before implementation. |
| Rank Product source-of-truth above Business hypotheses. | Monetization, analytics, launch, partnerships. | Business hypotheses do not approve Product scope. |
| Rank Testing and Operations gaps alongside implementation edges. | APIs, routes, production, release. | Impact analysis must include readiness and publication constraints. |
| Rank generated domain maps below primary source evidence. | All relationships. | Generated maps route retrieval but do not override canonical docs, source code, tests, or workflows. |

## Agent Usage Notes

- Do not add relationships without source evidence or explicit `inferred` status.
- Do not convert `weak` relationships into implementation approval.
- If a relationship changes, update both this Markdown file and `.ai/brain/domains/epic_3_impact_analysis_seed_map.json`.
- Epic 3 should treat this file as an initial seed graph, then evolve it with validators and source-aware ranking.
