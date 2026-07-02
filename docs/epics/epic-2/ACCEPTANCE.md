# Epic 2 Acceptance

## Definition Of Done

Epic 2 is done only when every applicable item below is complete and supported by evidence.

- [ ] All approved scope in `EPIC.md` is complete.
- [ ] All phases in `PHASES.md` are complete.
- [ ] Every phase has a local certificate with `PASS`.
- [ ] Required GitHub PR checks passed.
- [ ] Required remote Codex review passed.
- [ ] Required human review passed, if applicable.
- [ ] Documentation is updated.
- [ ] Release notes are ready.
- [ ] Rollback notes are ready.
- [ ] Final release certificate has `PASS`.

## Required CI Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| `npm run typecheck` | yes | `PASS via bash scripts/diff-gate.sh on 2026-07-02` |
| `npm run lint` | yes | `PASS via bash scripts/diff-gate.sh on 2026-07-02` |
| `npm run test` | yes | `PASS via bash scripts/diff-gate.sh on 2026-07-02; 28 tests passed` |
| `npm run build:web` | yes for web/app changes | `PASS via bash scripts/diff-gate.sh on 2026-07-02` |
| GitHub Actions required checks | yes before merge | `PR #12 open; required checks must pass for the current head before merge` |
| Remote Codex review | when configured | `Remote Codex review ran on 2026-07-02 and returned P1 fixes; fixes are documented here and require remote rerun before merge` |

## Required Security Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| Security preflight reviewed | yes for large, ambiguous, security-sensitive, automation, governance, or multi-file work | `reviewed on 2026-07-02 before local phase certification audit` |
| No secrets committed | yes | `PASS via npm run brain:health generated text secret scan on 2026-07-02; .env.local values were not read or persisted` |
| Generated text secret scan | when AI Brain, docs, or generated artifacts changed | `PASS via npm run brain:health on 2026-07-02; 350 generated text files scanned` |
| Auth/payment/database/release risk reviewed | when applicable | `not applicable to Phase 01 docs/AI Brain domain artifacts; no app auth, payment, database, deployment, or release behavior changed` |
| Rollback/recovery reviewed | yes | `reviewed on 2026-07-02 in ROLLBACK.md; docs/AI Brain artifact rollback is revert/amend before publication` |

## Required Documentation

| Document | Required? | Status | Notes |
| --- | --- | --- | --- |
| `EPIC.md` | yes | `started` | Epic identity and startup scope recorded. |
| `PHASES.md` | yes | `implemented-certified-pr-open` | Phase 01 Knowledge Domains scope, release-gate updates, acceptance evidence, validation evidence, PR URL, and certificate requirement recorded. |
| `ACCEPTANCE.md` | yes | `updated` | Epic-level and Phase 01 definition of done recorded. |
| `RELEASE_NOTES.md` | yes | `updated` | Developer-facing domain-layer note recorded. |
| `ROLLBACK.md` | yes | `updated` | Phase 01 rollback considerations recorded. |
| `RISK_REGISTER.md` | yes | `updated` | Phase 01 risks recorded. |
| AI Brain memory update | when meaningful durable context changed | `updated` | Implementation history entry recorded for Knowledge Domains. |
| Release-gate workflow notes | yes for PR publication fixes | `updated` | Release notes and rollback notes cover validation smoke scripts, `diff-gate` behavior, and `create-github-release` workflow correction. |

## Phase 01 Acceptance

- [x] `.ai/brain/domains/DOMAIN_SCHEMA.md` defines shared claim, metadata, and file requirements.
- [x] `.ai/brain/domains/DOMAIN_REGISTRY.md` registers Product, UX, Design, Architecture, Development, Testing, Operations, and Business.
- [x] Every domain directory has `README.md`, `source-map.md`, `glossary.md`, `decision-log.md`, `rules.md`, `dependencies.md`, `open-questions.md`, and `validation-report.md`.
- [x] `.ai/brain/domains/folder_structure.md` defines the normalized Epic 2 file tree, file purposes, naming convention, and ownership model.
- [x] `.ai/brain/domains/domain_registry.yaml` provides the machine-readable domain registry.
- [x] `.ai/brain/domains/domain_registry.yaml` includes all eight domain purposes, owner roles, key artifacts, source-of-truth routing, update frequency, dependency links, agent access levels, validation requirements, statuses, and missing-owner/source notes.
- [x] `.ai/brain/domains/source_inventory.md` and `.ai/brain/domains/source_inventory.json` classify available sources with confidence, freshness, authority, domain relevance, conflicts, missing sources, deprecated candidates, and source-of-truth recommendations.
- [x] `.ai/brain/domains/source_of_truth_resolver.md` and `.ai/brain/domains/source_of_truth_resolver.json` define domain-by-domain source-of-truth decisions, conflicts, unresolved questions, rejected/deprecated sources, confidence scores, and cleanup recommendations.
- [x] `.ai/brain/domains/product/` contains sourced Product vision, goals, users, personas, feature map, roadmap status, user stories, acceptance criteria, constraints, decisions, out-of-scope items, success metrics, dependencies, open questions, and validation report.
- [x] `.ai/brain/domains/product/feature_inventory.md` and `.ai/brain/domains/product/feature_inventory.json` extract Product features with statuses, source evidence, source authority, confidence, freshness, duplicates, conflicts, acceptance gaps, and metric gaps.
- [x] `.ai/brain/domains/product/roadmap.md` and `.ai/brain/domains/product/roadmap.json` extract Product roadmap items with phase/status, source evidence, confidence, freshness, now/next/later grouping, blocked items, deprecated items, roadmap gaps, and priority inconsistencies.
- [x] `.ai/brain/domains/product/decisions.md` extracts Product decisions with source evidence, confidence, status, rationale gaps, implementation contradictions, disputed/unknown decisions, and cross-domain impact.
- [x] `.ai/brain/domains/ux/` contains sourced UX journeys, flow map, screen-state map, accessibility expectations and gaps, Product dependencies, Testing implications, UX decisions, open questions, and validation report.
- [x] `.ai/brain/domains/ux/flow_inventory.md` and `.ai/brain/domains/ux/flow_inventory.json` extract UX flows with source evidence, confidence, freshness, state gaps, Product links, Testing links, incomplete-flow report, duplicate-flow report, missing-error-handling report, and usability-testing candidates.
- [x] `.ai/brain/domains/ux/screen_state_map.md` and `.ai/brain/domains/ux/screen_state_map.json` extract UX screen states with source evidence, confidence, freshness, Product requirement links, Design component links, Testing links, missing-state report, ambiguous interaction report, accessibility notes, and testing implications.
- [x] `.ai/brain/domains/ux/accessibility_audit.md` and `.ai/brain/domains/ux/accessibility_audit.json` audit UX accessibility knowledge with source evidence, confidence, severity, rules content, open questions, Testing requirements, related domain mapping, and explicit no-compliance-claim guardrails.
- [x] `.ai/brain/domains/design/` contains sourced visual principles, brand-rule gaps, implemented token candidates, component visual knowledge, layout rules, typography, colors, spacing, icon/motion gaps, responsive behavior, component states, Design decisions, governance rules, dependencies, open questions, validation report, and design-code mismatch report.
- [x] `.ai/brain/domains/design/token_map.md` and `.ai/brain/domains/design/token_map.json` document implemented values as code values or token candidates, not approved formal tokens, with source evidence, confidence, freshness, token gaps, duplicate token report, unused-token report, hardcoded-value report, naming inconsistency report, and Design/code token conflict report.
- [x] `.ai/brain/domains/design/component_map.md` and `.ai/brain/domains/design/component_map.json` document shared primitives, screen-level patterns, and release asset patterns with props, known/missing/not-applicable states, accessibility requirements, responsive behavior, token dependencies, source evidence, Development dependencies, Testing dependencies, confidence, freshness, undocumented-prop report, accessibility-gap report, Design/code mismatch report, and test coverage implication report.
- [x] `.ai/brain/domains/design/design_code_mismatch_report.md` and `.ai/brain/domains/design/design_code_mismatch_report.json` list paired Design/code evidence for token, component, prop, state, color, spacing, typography, responsive, screenshot, release asset, iconography, and motion gaps with severity, owner domains, downstream impact, recommended fixes, open questions, Testing requirements, and unresolved `TBD` gaps.
- [x] `.ai/brain/domains/architecture/` contains sourced system overview, Architecture rules/principles, services/modules, boundaries, dependencies, data flows, integration points, security/auth/storage/deployment model gaps, decisions, constraints, risks, open questions, and validation report.
- [x] `.ai/brain/domains/architecture/decisions.md` records proposed ADRs, inferred decisions, missing rationale report, code drift/contradiction report, review-needed ADR list, source evidence, confidence, and freshness.
- [x] `.ai/brain/domains/architecture/system_boundary_map.md` and `.ai/brain/domains/architecture/system_boundary_map.json` map current and planned system boundaries with responsibilities, dependencies, consumers, data handled, trust levels, security requirements, circular dependency report, undocumented integration report, and security boundary risk report.
- [x] `.ai/brain/domains/architecture/data_flow_map.md` and `.ai/brain/domains/architecture/data_flow_map.json` map current and planned data flows with data entities, transformations, storage, permissions, failure modes, retry behavior, logging, monitoring, related tests, sensitive data report, missing validation report, missing monitoring report, and failure-handling gap report.
- [x] `.ai/brain/domains/architecture/architecture_risk_report.md` and `.ai/brain/domains/architecture/architecture_risk_report.json` record architecture/code drift, hidden dependencies, unclear ownership, security risks, scalability risks, source evidence, confidence, freshness, and follow-up.
- [x] `.ai/brain/domains/development/` contains sourced repository structure, coding standards, frameworks/libraries, route/function/CLI/workflow APIs, modules, services marked missing or `TBD`, data models, code ownership, environment setup, branching/review standards, build process, developer workflows, implementation decisions, dependencies, open questions, and validation report.
- [x] `.ai/brain/domains/development/repository_map.md` and `.ai/brain/domains/development/repository_map.json` map major folders/files with purpose, owner role, related domains, product mapping, dependencies, consumers, test coverage, source evidence, confidence, freshness, unclear folder report, dead-code candidate report, duplicate module report, missing ownership report, and missing README report.
- [x] `.ai/brain/domains/development/api_map.md` and `.ai/brain/domains/development/api_map.json` map route, function, CLI, workflow, and missing backend/event APIs with request/response shape, authentication, authorization, validation rules, error behavior, consumers, owner roles, related tests, source evidence, confidence, freshness, undocumented API report, APIs without tests, validation gaps, error-handling inconsistencies, and security concerns.
- [x] `.ai/brain/domains/development/data_model_map.md` and `.ai/brain/domains/development/data_model_map.json` map shipped TypeScript data models, runtime view models, local seed data, planned future persistence models, fields, validation rules, relationships, storage location, lifecycle, consumers, related APIs, related product features, related tests, undocumented field report, validation inconsistency report, duplicate model report, migration risk report, source evidence, confidence, freshness, and source rules.
- [x] `.ai/brain/domains/development/rules.md` defines Development coding standards for naming conventions, folder conventions, component conventions, API conventions, error handling, logging, testing, dependency usage, security, performance, documentation, and review checklist with rule IDs, rationale, examples, sources or inferred status, confidence, schema-compatible enforcement level (`required`, `recommended`, or `advisory`), validation method, inferred rule list, missing rule list, and non-enforceable rule report.
- [x] `.ai/brain/domains/testing/` contains sourced Testing strategy, test levels, coverage matrix, quality gates, test gap report, release-blocking criteria, dependencies to Product/UX/Design/Architecture/Development/Operations/Business, source map, open questions, validation report, and explicit `TBD` gaps for uncovered critical areas.
- [x] `.ai/brain/domains/testing/coverage_map.md` and `.ai/brain/domains/testing/coverage_map.json` map features, APIs, components, flows, models, and services to related tests, test types, coverage status, criticality, owner, source, confidence, freshness, critical uncovered areas, outdated/flaky/duplicate test reports, and recommended backlog.
- [x] `.ai/brain/domains/testing/test_strategy.md` and `.ai/brain/domains/testing/test_strategy.json` define the Testing strategy, test-level matrix, quality gates, release-blocking criteria, naming conventions, test data rules, mocking rules, CI requirements, and missing testing capability report.
- [x] `.ai/brain/domains/testing/acceptance_criteria_quality_report.md` and `.ai/brain/domains/testing/acceptance_criteria_quality_report.json` validate Product feature and user-story acceptance criteria with quality statuses, missing criteria, untestable criteria, proposal-only suggested rewrites, source evidence, confidence, freshness, and testing implications.
- [x] `.ai/brain/domains/operations/` contains sourced Operations environment map, deployment/release runbook, CI/CD evidence, observability map, operational risk report, rollback notes, secrets/access-control rules, dependency map, source map, open questions, validation report, and explicit `TBD` gaps for production hosting, monitoring, alerting, health checks, incident ownership, backups, remote branch protection state, production access control, secrets management, and native release path.
- [x] `.ai/brain/domains/operations/environment_map.md` and `.ai/brain/domains/operations/environment_map.json` identify local, development, test, CI, preview, staging, production, release, mobile release, and automation environments or mark them missing, with source evidence, confidence, freshness, secrets handling, access rules, storage dependencies, integrations, logging, monitoring, undocumented environment report, drift report, missing access rules report, secrets risk report, and monitoring gap report.
- [x] `.ai/brain/domains/operations/deployment_runbook.md` documents source-backed deployment prerequisites, branch/release requirements, build steps, test steps, migration steps, deployment steps, verification steps, smoke tests, monitoring checks, rollback process, incident escalation, owners, sources, confidence, freshness, missing step report, migration safety report, smoke test gap report, production access risk report, and release-blocking gaps with unavailable production capabilities marked `TBD`.
- [x] `.ai/brain/domains/operations/observability_map.md` and `.ai/brain/domains/operations/observability_map.json` identify logs, metrics, traces, dashboards, alerts, health checks, uptime checks, error tracking, performance monitoring, owners, alert destinations, thresholds, incident links, source evidence, confidence, freshness, critical monitoring gaps, alert ownership gaps, dashboard gaps, health check gaps, and incident linkage gaps.
- [x] `.ai/brain/domains/business/` contains sourced Business goals, target markets, customer segments, stakeholder roles, KPI signals, monetization constraints, cost/revenue gaps, go-to-market gaps, compliance needs, support gaps, decisions, dependency map, source map, open questions, validation report, and explicit `TBD` gaps for unsupported business assumptions.
- [x] `.ai/brain/domains/business/kpi_map.md` and `.ai/brain/domains/business/kpi_map.json` identify Business KPI signals with definitions, business goals, formulas marked `TBD` where unsupported, missing data sources, owner gaps, target values, review cadence, related Product features, related operational metrics, source evidence, confidence, freshness, undefined KPI report, missing data source report, missing owner report, vanity metric risk report, and Product feature success metric gap report.
- [x] `.ai/brain/domains/business/stakeholder_map.md` and `.ai/brain/domains/business/stakeholder_map.json` map internal role-only owners, controlled testers, target users, future partners, and vendors with responsibilities, decision rights, related domains, related product areas, communication needs, source evidence, confidence, freshness, ownership gaps, missing decision makers, conflicting priorities, and domain ownership implications.
- [x] `.ai/brain/domains/business/business_risk_report.md` and `.ai/brain/domains/business/business_risk_report.json` document 15 Business risks across market, customer, delivery, operational, compliance, financial, and adoption categories with source evidence or explicit inferred status, affected business goal, affected product area, probability, impact, mitigation, owner status, related domains, confidence, freshness, grouped risks, risks without mitigation, risks without owner, and cross-domain risk impact report.
- [x] `.ai/brain/domains/business/product_alignment_report.md` and `.ai/brain/domains/business/product_alignment_report.json` map Business/Product alignment, unsupported assumptions, Product-scope constraints, Operations dependencies, and Testing implications.
- [x] Every domain directory has `domain.yaml`, `index.md`, `source_map.json`, `glossary.md`, `decisions.md`, `rules.md`, `dependency_map.md`, `open_questions.md`, and `validation_report.md`.
- [x] Shared normalized files exist: `cross_domain_dependency_map.md`, `cross_domain_dependency_map.json`, `source_confidence_policy.md`, `freshness_policy.md`, `validation_checklist.md`, `contradiction_report.md`, `knowledge_gap_report.md`, `domain_quality_report.md`, `domain_quality_report.json`, `epic_2_acceptance_report.md`, `epic_3_impact_analysis_seed_map.md`, `epic_3_impact_analysis_seed_map.json`, and `epic_3_handoff_packet.md`.
- [x] `.ai/brain/domains/cross_domain_dependency_map.md` and `.ai/brain/domains/cross_domain_dependency_map.json` map all eight domains with dependency IDs, source and target domains, dependency types, descriptions, related artifacts, related feature/component/service/metric references, impact if changed, owner roles, confidence, source evidence, high-impact dependency report, circular dependency report, hidden dependency report, missing owner report, and Epic 3 impact-analysis seed list.
- [x] `.ai/brain/domains/contradiction_report.md` checks required cross-domain pairs and records contradiction IDs, summaries, domains, two-sided source evidence, conflicting claims, severity, likely impact, recommended resolution, owner domain, confidence, unresolved status, critical contradiction list, resolution queue, and owner-domain assignments.
- [x] `.ai/brain/domains/knowledge_gap_report.md` reviews all eight domains and records missing, weak, stale, and incomplete knowledge with gap IDs, group, domain, missing knowledge, why it matters, affected domains, severity, recommended source, suggested owner role, blocking status, confidence, blocking gaps, important non-blocking gaps, resolution backlog, and Epic 3 readiness risks.
- [x] `.ai/brain/domains/domain_quality_report.md` and `.ai/brain/domains/domain_quality_report.json` validate all eight domains for completeness, source quality, schema compliance, owner roles, rules, dependencies, open questions, contradictions, stale or missing knowledge, domain scores, blocking issues, non-blocking warnings, recommended fixes, and Epic 3 readiness.
- [x] `.ai/brain/domains/epic_3_impact_analysis_seed_map.md` and `.ai/brain/domains/epic_3_impact_analysis_seed_map.json` prepare Epic 2 entity relationships for Epic 3 impact analysis with source-backed or explicitly inferred relationship seeds, source evidence, confidence, impact, example questions, high-impact relationship list, weak evidence report, retrieval implications, and ranking implications.
- [x] `.ai/brain/domains/CONTRADICTIONS_AND_GAPS.md` records contradictions and gaps.
- [x] `.ai/brain/domains/EPIC3_HANDOFF_PACKET.md` prepares Epic 3 Intelligence Layer consumption.

## Required Release Notes

- [x] User-facing changes are documented as none for Phase 01 local work.
- [x] Developer-facing changes are documented.
- [x] Breaking changes are documented or explicitly marked none.
- [x] Migration notes are documented or explicitly marked none.
- [x] Known limitations are documented.

## Required Rollback Notes

- [x] Rollback strategy is documented.
- [x] Database rollback notes are documented or explicitly marked not applicable.
- [x] Feature flag rollback notes are documented or explicitly marked not applicable.
- [x] Deployment rollback notes are documented or explicitly marked not applicable.
- [x] Manual recovery notes are documented.

## Final Acceptance Decision

| Field | Value |
| --- | --- |
| Final verdict | `not-certified` |
| Final release certificate | `certificates/final-release-certificate.json` |
| Decision date | `pending` |
| Decision owner | `Makdolan maintainers` |
