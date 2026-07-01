# Epic 2 Phases

Use this file to track phase planning, local certification status, and GitHub PR status.

## Phase Index

| Phase number | Phase name | Goal | Expected files/components | Acceptance criteria | Required tests | Local certificate status | GitHub PR status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `phase-01` | `phase-01-knowledge-domains` | Create source-aware Knowledge Domains for Epic 2. | `.ai/brain/domains/`, AI Brain routing docs, Epic 2 workspace, AI Brain memory. | All eight domains exist with required files, source maps, rules, dependencies, open questions, validation reports, contradictions/gaps, and Epic 3 handoff. | `npm run brain:health`; `npm run brain:index`; `git diff --check`; `bash scripts/diff-gate.sh` | `not-created` | `not-opened` |

## Phase Details

### phase-01-knowledge-domains

| Field | Value |
| --- | --- |
| Phase number | `phase-01` |
| Phase name | `phase-01-knowledge-domains` |
| Goal | Convert scattered project knowledge into structured, source-aware, validated domain knowledge for Product, UX, Design, Architecture, Development, Testing, Operations, and Business. |
| Owner | `Makdolan maintainers` |
| Status | `implemented-pending-certificate` |
| Local certificate path | `certificates/phase-01-certificate.json` |
| GitHub PR URL | `not-opened` |

#### Scope

- Create `.ai/brain/domains/` root contracts: implementation plan, schema, registry, skeleton spec, confidence policy, freshness policy, dependency model, validation model, source audit, contradictions/gaps, and Epic 3 handoff.
- Create normalized Epic 2 structure files: `folder_structure.md`, `domain_registry.yaml`, `validation_checklist.md`, `contradiction_report.md`, `knowledge_gap_report.md`, `epic_2_acceptance_report.md`, and normalized policy/handoff paths.
- Expand the central Knowledge Domain registry with all eight domain purposes, owner roles, key artifacts, source-of-truth routing, update frequency, dependency links, agent access levels, validation requirements, statuses, and missing-owner/source notes.
- Create source inventory artifacts: `source_inventory.md` and `source_inventory.json`.
- Create source-of-truth resolver artifacts: `source_of_truth_resolver.md` and `source_of_truth_resolver.json`.
- Populate the Product domain with sourced vision, goals, users, personas, feature map, epics/roadmap status, user stories, acceptance criteria, constraints, decisions, out-of-scope items, success metrics, dependencies, open questions, and validation evidence.
- Extract structured Product feature knowledge with feature statuses, duplicate/conflict reports, acceptance gaps, metric gaps, source evidence, source authority, confidence, and freshness.
- Extract structured Product roadmap knowledge with roadmap phase/status, owner roles, priorities, expected impact, dependencies, risks, acceptance criteria, source evidence, source authority, confidence, freshness, now/next/later grouping, blocked items, deprecated items, roadmap gaps, and priority inconsistencies.
- Extract structured Product decision knowledge with decision IDs, titles, summaries, dates, decision makers, reasons, alternatives, affected features, affected domains, consequences, sources, confidence, statuses, rationale gaps, implementation contradictions, and cross-domain impacts.
- Populate the UX domain with sourced user journeys, task flows, personas, interaction patterns, accessibility expectations and gaps, navigation model, screen behavior, loading/empty/error states, onboarding gaps, user feedback dependencies, UX decisions, UX risks, dependencies, open questions, and validation evidence.
- Extract structured UX flow knowledge with flow IDs, goals, personas, entry points, steps, exit/success/failure/empty/error states, permissions, Product links, screen links, dependencies, source evidence, confidence, freshness, open questions, incomplete-flow report, duplicate-flow report, missing-error-handling report, and usability-testing candidate list.
- Populate the Design domain with sourced visual principles, brand-rule gaps, implemented token candidates, component visual knowledge, layout rules, typography, colors, spacing, icon/motion gaps, responsive behavior, component states, design decisions, governance rules, dependencies, open questions, validation evidence, and design-code mismatch reports.
- Extract Design token knowledge with active code-value candidates, explicit unknown token categories, duplicate report, unused-token report, hardcoded-value report, token naming inconsistency report, Design/code token conflict report, source evidence, confidence, and freshness.
- Extract Design component library knowledge with component props, variants, required-state coverage, accessibility requirements, responsive behavior, token dependencies, source evidence, Development dependencies, Testing dependencies, undocumented-prop report, accessibility-gap report, Design/code mismatch report, and test coverage implication report.
- Create required normalized files for all eight domains: `domain.yaml`, `index.md`, `source_map.json`, `glossary.md`, `decisions.md`, `rules.md`, `dependency_map.md`, `open_questions.md`, and `validation_report.md`.
- Compare Design-domain token/component knowledge with current Development implementation evidence and record neutral Design/code mismatches, recommended fixes, open questions, Testing requirements, and owner-domain assignments.
- Populate the Architecture domain with sourced system overview, Architecture rules/principles, services/modules, boundaries, dependencies, data flows, integration points, security/auth/storage/deployment model gaps, ADRs/inferred decisions, constraints, risks, dependencies, open questions, and validation evidence.
- Extract Architecture decision knowledge with proposed ADRs, inferred decisions, status, context, decision, consequences, affected domains, source evidence, confidence, missing rationale, code drift, and review-needed ADRs.
- Map Architecture system boundaries with current and planned applications, modules, data boundaries, tooling, CI/release boundaries, planned services, planned databases, planned integrations, planned auth, dependencies, trust levels, circular dependency findings, undocumented integrations, and security boundary risks.
- Map Architecture data flows with current and planned flows, source/destination systems, triggers, data entities, transformations, storage, permissions, failure modes, retry behavior, logging, monitoring, related Product features, related tests, sensitive data, validation gaps, monitoring gaps, and failure-handling gaps.
- Record Architecture risk knowledge covering architecture/code drift, hidden dependencies, unclear ownership, security risks, scalability risks, source evidence, confidence, freshness, and required follow-up.
- Populate the Development domain with sourced repository structure, implementation patterns, modules, APIs/interfaces, data models, code ownership, environment setup, branching/review standards, build process, developer workflows, coding standards, implementation decisions, dependencies, open questions, and validation evidence.
- Extract repository knowledge with major folders/files, purposes, owner roles, related domains, product mappings, dependencies, consumers, test coverage, unclear folder report, dead-code candidate report, duplicate module report, missing ownership report, missing README report, source evidence, confidence, and freshness.
- Extract API/interface knowledge with route, function, CLI, workflow, missing backend/event APIs, request/response shapes, auth/authz, validation rules, error behavior, consumers, owner roles, product links, tests, undocumented API report, APIs without tests, validation gaps, error-handling inconsistencies, security concerns, source evidence, confidence, and freshness.
- Map Development data models with shipped TypeScript types, local seed data, UI-safe view models, planned persistence models, data-model gaps, source evidence, confidence, freshness, and current-vs-future model separation.
- Extract Development coding standards with rule IDs, rules, rationale, examples, sources or inferred status, confidence, enforcement level, validation method, inferred-rule list, missing-rule list, and non-enforceable rule report.
- Populate the Testing domain with sourced test strategy, test levels, coverage matrix, quality gates, test gap report, release-blocking criteria, dependency map, open questions, source map, rules, decisions, glossary, and validation evidence.
- Map Testing coverage across Product features, Development APIs, Design components, UX flows, Development data models, and service/module areas with source-backed coverage statuses, critical uncovered areas, outdated/flaky/duplicate test reports, and recommended backlog.
- Define the detailed Testing strategy with unit, component/widget, integration, end-to-end, contract, accessibility, visual regression, performance, security, smoke, and release regression levels, quality gates, release-blocking criteria, naming conventions, test data rules, mocking rules, CI requirements, and missing testing capabilities.
- Validate Product feature and user-story acceptance criteria for specificity, testability, user-centeredness, completeness, cross-domain links, missing criteria, untestable criteria, proposal-only rewrites, and testing implications.
- Populate the Operations domain with sourced environments, deployment/release process, CI/CD, monitoring/logging evidence, alerting gaps, incident response, rollback, backups, secrets handling, access-control gaps, runbooks, health-check gaps, maintenance procedures, dependencies, open questions, validation evidence, and operational risk report.
- Populate the Business domain with sourced business goals, target markets, customer segments, stakeholder roles, KPI signals, monetization constraints, cost/revenue gaps, go-to-market gaps, compliance needs, support gaps, business decisions, risks, Product alignment, Operations dependencies, open questions, and validation evidence.
- Update AI Brain routing docs so future agents can discover the domain layer.
- Update Epic 2 workspace and AI Brain memory for durable context.

#### Non-Goals

- Do not implement app feature behavior.
- Do not add dependencies, remote services, vector search, embeddings, MCP, automation activation, CI changes, deployment, PR, push, or release.
- Do not treat generated summaries as source of truth.

#### Acceptance Criteria

- [ ] All eight domains are included.
- [ ] Each domain has required files.
- [ ] Each domain has normalized Epic 2 files for human and machine consumption.
- [ ] Each domain has source-of-truth, owner, validation, and freshness rules.
- [ ] Source confidence and freshness policies are defined.
- [ ] Available sources are inventoried with confidence, freshness, authority, source-of-truth recommendations, conflicts, deprecated candidates, and missing sources.
- [ ] Domain-by-domain source-of-truth resolver decisions exist with conflicts, unresolved questions, rejected/deprecated sources, and confidence scores.
- [ ] Central domain registry entries include owner roles, key artifacts, source-of-truth routing, update frequency, dependency links, agent access levels, validation requirements, statuses, and missing-owner/source notes.
- [ ] Product domain artifacts include sourced major features, decisions, source map, dependency map, open questions, and validation report.
- [ ] Product feature extraction includes status groups, duplicate report, conflict report, missing acceptance criteria, and missing success metrics.
- [ ] Product roadmap extraction includes roadmap table, now/next/later grouping, blocked items, deprecated items, roadmap gap report, and priority inconsistency report.
- [ ] Product decision log extraction includes decision table, rationale gap report, implementation contradiction report, disputed/unknown decision report, and cross-domain impact list.
- [ ] UX domain artifacts include major flows, task flows, screen-state map, accessibility expectations and gaps, Product dependencies, Testing implications, UX decisions, open questions, and validation report.
- [ ] UX flow extraction includes UX flow table, incomplete-flow report, duplicate-flow report, missing-error-handling report, and usability-testing candidate list.
- [ ] UX screen-state map includes screen-state table, missing-state report, ambiguous interaction report, accessibility notes, and testing implications.
- [ ] UX accessibility audit includes accessibility knowledge summary, rules content, open questions, Testing requirements, accessibility gap report, issue severity, and related domain mapping.
- [ ] Design domain artifacts include visual principles, brand-rule gaps, implemented token candidates, component map, layout rules, typography, colors, spacing, icon/motion gaps, responsive behavior, component states, Design decisions, governance rules, dependencies, open questions, validation report, and design-code mismatch report.
- [ ] Design token map documents implemented values as code values or token candidates, not approved formal tokens, with source evidence, confidence, freshness, and token gaps.
- [ ] Design component map documents shared primitives, screen-level patterns, and release asset patterns with props, known/missing/not-applicable states, accessibility requirements, responsive behavior, token dependencies, source evidence, Development dependencies, Testing dependencies, confidence, freshness, undocumented-prop report, accessibility-gap report, Design/code mismatch report, and test coverage implication report.
- [ ] Design-code mismatch report lists paired Design/code evidence for token, component, prop, state, color, spacing, typography, responsive, screenshot, release asset, iconography, and motion gaps with severity, owner domains, downstream impact, recommended fixes, open questions, and Testing requirements.
- [ ] Architecture domain artifacts include system overview, rules/principles, services/modules, boundaries, dependencies, data flows, integration points, security/auth/storage/deployment model gaps, ADRs, inferred decisions, constraints, risks, dependency map, open questions, and validation report.
- [ ] Architecture ADR extraction includes proposed ADRs, inferred decisions, missing rationale report, code drift/contradiction report, review-needed ADR list, source evidence, confidence, and freshness.
- [ ] Architecture system boundary map includes current and planned boundaries, dependencies, circular dependency report, undocumented integration report, security boundary risk report, source evidence, confidence, and freshness.
- [ ] Architecture data-flow map includes current and planned flows, sensitive data report, missing validation report, missing monitoring report, failure-handling gap report, source evidence, confidence, and freshness.
- [ ] Architecture risk report includes architecture/code drift, hidden dependencies, unclear ownership, security risks, scalability risks, source evidence, confidence, freshness, and follow-up.
- [ ] Development domain artifacts include repository structure, coding standards, frameworks/libraries, APIs/interfaces, modules, services marked missing or `TBD`, data models, code ownership, environment setup, branching/review standards, build process, developer workflows, decisions, dependency map, open questions, and validation report.
- [ ] Development repository map includes major folders/files, purposes, owner roles, related domains, product mapping, dependencies, consumers, test coverage, unclear folder report, dead-code candidate report, duplicate module report, missing ownership report, missing README report, source evidence, confidence, and freshness.
- [ ] Development API/interface map includes routes, functions, CLI commands, workflow triggers, missing backend/event APIs, request/response shapes, auth/authz, validation rules, error behavior, consumers, tests, undocumented API report, APIs without tests, validation gaps, error-handling inconsistency report, security concern report, source evidence, confidence, and freshness.
- [ ] Development data-model map includes shipped TypeScript models, local seed data, planned future persistence models, data-model gaps, source evidence, confidence, freshness, and current-vs-future separation.
- [ ] Development data-model extraction includes model fields, validation rules, relationships, storage location, lifecycle, consumers, related APIs, related product features, related tests, undocumented field report, validation inconsistency report, duplicate model report, migration risk report, source evidence, confidence, and freshness.
- [ ] Development coding standards include naming, folder, component, API, error handling, logging, testing, dependency, security, performance, documentation, and review-checklist rules with rationale, examples, source or inferred status, confidence, schema-compatible enforcement level (`required`, `recommended`, or `advisory`), validation method, inferred rules, missing rules, and non-enforceable rules.
- [ ] Testing domain artifacts include test strategy, test levels, unit/integration/E2E/contract/accessibility/visual/performance/security/release validation status, coverage matrix, quality gates, test gap report, release-blocking criteria, cross-domain dependency map, source evidence, confidence, freshness, and explicit `TBD` gaps.
- [ ] Testing coverage map includes features, APIs, components, flows, models, and services with related tests, test type, coverage status, criticality, owner, source, confidence, freshness, critical uncovered area report, outdated/flaky/duplicate test reports, and recommended backlog.
- [ ] Testing strategy includes the test strategy document, test-level matrix, quality gates, release-blocking criteria, naming conventions, test data rules, mocking rules, CI requirements, and missing testing capability report.
- [ ] Testing acceptance criteria quality report includes every reviewed Product feature and user story with a quality status, missing criteria list, untestable criteria list, proposal-only suggested rewrites, source evidence, confidence, freshness, and testing implications.
- [ ] Operations domain artifacts include environment map, deployment runbook, observability map, operational risk report, source map, glossary, decisions, rules, dependency map, open questions, validation report, source evidence, confidence, freshness, and explicit `TBD` gaps for production hosting, monitoring, alerting, health checks, incident ownership, backups, access control, secrets management, branch protection state, and native release path.
- [ ] Business domain artifacts include business goals, target markets, customers, stakeholder roles, KPI signals, monetization constraints, cost/revenue gaps, go-to-market gaps, compliance needs, support gaps, risks, business decisions, Product alignment, Operations dependencies, source map, glossary, rules, dependency map, open questions, validation report, source evidence, confidence, freshness, and explicit `TBD` gaps for unsupported assumptions.
- [ ] Unknowns are marked explicitly as `TBD`.
- [ ] Contradictions and gaps are recorded.
- [ ] Epic 3 handoff packet exists.
- [ ] AI Brain Governance validation and full local gate pass or failures are reported with next actions.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| Product feature inventory structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-PRODUCT-002; verified 24 feature records, 4 duplicate reports, 4 conflict reports, source authority legend, and folder contract entries. |
| Product roadmap inventory structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-PRODUCT-003; verified 20 roadmap records, now/next/later/blocked/deprecated grouping, blocked items, roadmap gaps, priority inconsistencies, source authority legend, and folder contract entries. |
| Product decision log structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-PRODUCT-004; verified 18 decision records, prompt Product statuses, schema statuses, freshness, source/confidence coverage, `TBD` markers, rationale gap report, implementation contradiction report, disputed/unknown decision report, open-decision memory mirroring, and cross-domain impact list. |
| UX domain structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-UX-001; verified 9 required UX files, 15 normalized resolvable sources, flow map, screen-state map, accessibility gap report, Product dependency, Testing dependency, `TBD` open questions, YAML entities/decisions/open questions, and central gap report entry. |
| UX flow extraction structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-UX-002; verified 11 flows, required source/confidence/freshness fields, Product links, Testing links, incomplete-flow report, duplicate-flow report, missing-error-handling report, usability-testing candidate list, 16 normalized sources, and domain wiring. |
| UX screen-state map structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-UX-003; verified 6 screens/views, required state fields, source/confidence/freshness fields, Product links, Design component links, Testing links, missing-state report, ambiguous interaction report, accessibility notes, testing implications, source authority legend, and central registry wiring. |
| UX accessibility audit structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-UX-004; verified 10 issues, source/confidence/severity fields, rules content, open questions, Testing requirements, related domain mapping, no-compliance-claim summary, and central registry/Testing-domain wiring. |
| Design domain structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-DESIGN-001; verified 9 required Design files plus token/component/mismatch artifacts, shared `DOMAIN_SCHEMA.yaml` keys/enums, JSON parse, source/confidence/freshness coverage, component states, mismatch severity/owner fields, and central registry/folder/resolver wiring. |
| Design token extraction structural check | yes | `PASS` | Passed on 2026-06-29 after MIP-E2-DESIGN-002; verified 46 token records with source/confidence/freshness/status fields, required categories represented as active code values or `TBD` unknowns, app icon asset evidence, duplicate report, unused-token report, hardcoded-value report, token naming inconsistency report, Design/code token conflict report, unknown `TBD` values, component token dependencies, and JSON validity. |
| Design component library structural check | yes | `PASS` | Passed on 2026-06-30 after MIP-E2-DESIGN-003; verified 12 components with source/status/confidence/freshness, props, required-state coverage, token dependencies, Development dependencies, Testing dependencies, missing-state report, undocumented-prop report, accessibility-gap report, Design/code mismatch report, test coverage implication report, and JSON validity. |
| Design-code consistency structural check | yes | `PASS` | Passed on 2026-06-30 after MIP-E2-DESIGN-004; verified 11 mismatch records with paired Design/code evidence, severity, downstream impact, owner-domain assignment, recommended fixes, open questions, Testing requirements, unresolved `TBD` gaps, machine-readable Design open-question routing, and JSON/YAML validity. |
| Architecture domain structural check | yes | `PASS` | Passed on 2026-06-30 after MIP-E2-ARCH-001 through MIP-E2-ARCH-004; verified 12 Architecture sources, 12 boundaries, 9 data flows, 9 architecture risks, required Architecture IDs, source map, ADR extraction, system boundary map, data-flow map, risk report, registry/folder/Epic wiring, and JSON/YAML validity. |
| Development domain structural check | yes | `PASS` | Passed on 2026-06-30 after MIP-E2-DEV-005; verified Development rules contain 8 source/boundary rules, 15 coding standards, required categories, source/confidence/enforcement/validation coverage, 4 inferred rules, 5 missing rules, 4 non-enforceable rules, dependency routing, registry/folder/Epic wiring, memory entry, and JSON/YAML validity. |
| Testing domain structural check | yes | `PASS` | Passed on 2026-06-30 after MIP-E2-TEST-001; verified 9 required Testing files, 9 source-map entries, test strategy, coverage matrix, quality gates, 9 test gaps, release-blocking criteria, 7 cross-domain dependencies, registry wiring, Epic tracking, and memory entry. |
| Testing coverage-map structural check | yes | `PASS` | Passed on 2026-06-30 after MIP-E2-TEST-002; verified `coverage_map.json` validity, 99 mapped items, required fields, allowed coverage statuses, required item types, source Product feature IDs, source Development data-model IDs, critical uncovered areas, outdated/flaky/duplicate reports, and recommended backlog. |
| Testing strategy structural check | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-TEST-003; verified `test_strategy.json` validity, 11 required test levels, required fields, 7 quality gates, 6 release blockers, naming conventions, test data rules, mocking rules, CI requirements, and 10 missing testing capabilities. |
| Acceptance criteria validator structural check | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-TEST-004; verified `acceptance_criteria_quality_report.json` validity, 32 reviewed items, 24 Product features, 8 user stories, quality statuses, 16 issue severity fields, 8 missing criteria entries, 10 untestable criteria entries, proposal-only rewrites, and testing implications. |
| Operations domain structural check | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-OPS-001; verified 9 required files, 6 compatibility files, 7 Operations artifacts, 19 sources, 8 environments, 6 observability capabilities, 8 operational risks, 9 YAML-mirrored open questions, source/confidence/freshness coverage, and explicit `TBD` gaps. |
| Operations environment map structural check | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-OPS-002; verified 14 environments, required environment fields, 5 required reports, 23 safe Operations sources with `.gitignore` replacing local secret-file presence as evidence, source/confidence/freshness coverage, secrets handling, access rules, all required environment types, and 12 YAML-mirrored open questions. |
| Operations deployment runbook structural check | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-OPS-003; verified deployment runbook, rollback runbook, missing step report, migration safety report, smoke test gap report, production access risk report, release-blocking gaps, source/confidence/freshness coverage, and 15 YAML-mirrored open questions. |
| Local `codex review --uncommitted` for MIP-E2-OPS-003 | attempted | `PARTIAL` | Started after deterministic validation on 2026-07-01, but the process stalled without final verdict; stale review process was terminated and no repository findings were returned. |
| Operations observability map structural check | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-OPS-004; verified 17 observability items, required observability types, required item fields, 4 critical monitoring gaps, 5 alert ownership rows, 5 dashboard gaps, 5 health-check gaps, 6 incident linkage rows, source/confidence/freshness coverage, and 17 YAML-mirrored open questions. |
| Local `codex review --uncommitted` for MIP-E2-OPS-004 | attempted | `PARTIAL` | Started with a 120-second bound after deterministic validation on 2026-07-01; it inspected the diff but timed out without final verdict or repository findings. |
| Business domain structural check | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-BIZ-001; verified 9 required files, 8 dedicated Business artifacts, 13 source entries, 9 missing source entries, 8 KPI entries, 10 stakeholder entries, 10 risks, 10 Product alignment entries, 10 open questions, source/confidence/freshness coverage, and JSON/YAML validity. |
| Local `codex review --uncommitted` for MIP-E2-BIZ-001 | attempted | `PARTIAL` | Started with a 120-second bound after deterministic validation on 2026-07-01; it inspected the diff and ran JSON/YAML checks, but timed out without final verdict or actionable findings. |
| `npm run brain:health` | yes | `PASS` | Passed with 0 errors and 0 warnings on 2026-07-01 after MIP-E2-BIZ-001. |
| `npm run brain:index` | yes | `PASS` | Indexed 461 files across 86 directories on 2026-07-01 after MIP-E2-BIZ-001. |
| `git diff --check` | yes | `PASS` | Covered by `bash scripts/diff-gate.sh` on 2026-07-01 after MIP-E2-BIZ-001. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Passed diff hygiene, staged diff hygiene, untracked hygiene, typecheck, lint, 28 tests, and web export on 2026-07-01 after MIP-E2-BIZ-001. |
| Local `codex review --uncommitted` for MIP-E2-OPS-001 | yes | `PASS after fixes` | Passed on 2026-07-01 after MIP-E2-OPS-001. Earlier review runs reported Operations metadata/schema/source-routing/open-question issues; those were fixed, and the final OPS-001 review found no discrete correctness, security, validation, or release-gating issues. |
| Local `codex review --uncommitted` for MIP-E2-OPS-002 | attempted | `PARTIAL after fixes` | Initial OPS-002 review found two P2 issues: `.env.local` was recorded as a source and OPS-002 phase evidence still referenced OPS-001. Both were fixed. Two follow-up review runs inspected the updated diff but stalled without final verdict; stale review processes were terminated. |

#### Certification Requirement

Create `docs/epics/epic-2/certificates/phase-01-certificate.json` only after phase work is complete, committed locally, validated, and reviewed. Do not push or update a PR until the certificate is `PASS` and `scripts/check-phase-certificate.sh epic-2 01` passes.
