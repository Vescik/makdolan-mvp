# Knowledge Gap Report

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-domain-knowledge-gap-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Tracks missing, weak, stale, and incomplete evidence for Epic 2 Knowledge Domains before Epic 3 retrieval and reasoning consume the artifacts. |
| domain | Knowledge domains |
| prompt | `MIP-E2-XDOMAIN-003` |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Detector Scope

This report reviews Product, UX, Design, Architecture, Development, Testing, Operations, and Business domain artifacts, including source maps, validation reports, open questions, the source inventory, the source-of-truth resolver, the cross-domain dependency map, and the contradiction report.

This report does not close gaps or invent missing answers. A gap is resolved only when a source artifact is created or updated, owner review is recorded, and affected domain artifacts are refreshed.

## Remediation Update

As of 2026-07-02, local clean-pass remediation has produced candidate resolutions for several source-of-truth gaps:

| Gap ID | Updated disposition | Evidence |
| --- | --- | --- |
| `KG-SOT-001` | Locally remediated by current Product scope docs; pending owner acceptance and downstream artifact refresh before removal from the gap table. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md`; `docs/product/USER_STORIES.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |
| `KG-SOT-002` | Resolved by Product Decisions v2 and downstream artifact refresh. Future explanation expansion remains guarded by Product approval. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/USER_STORIES.md`; `.ai/brain/domains/product/decisions.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |
| `KG-SOT-003` | Partially remediated for the current MVP by a minimal Design authority source; full token/component governance and visual/accessibility evidence remain open. | `docs/design/MINIMAL_DESIGN_AUTHORITY.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |
| `KG-SOT-004` | Locally remediated by current-vs-future Architecture source separation; future service contracts remain blocked until approved and implemented. | `docs/architecture/ARCHITECTURE.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |
| `KG-REQ-003` | Locally remediated for current MVP by fixed/default Rzeszow acceptance criteria; future location behavior remains blocked. | `docs/product/USER_STORIES.md`; `docs/product/MVP_SCOPE.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |

The remaining clean-pass blockers require owner decisions on public/production readiness scope and Product/Business measurement scope. Controlled user-test results, role-only ownership, and new browser/component/accessibility tooling are explicitly resolved for current MVP clean-pass scope in `docs/epics/epic-2/CLEAN_PASS_DECISIONS.md`.

## Domain Review Coverage

| Domain | Review status | Primary evidence reviewed | Gap disposition |
| --- | --- | --- | --- |
| Product | Reviewed | `.ai/brain/domains/product/validation_report.md`; `feature_inventory.md`; `roadmap.md`; `decisions.md`; `open_questions.md`; `source_map.json`; `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md`; `docs/product/PRD.md` | Product scope and feature maps are usable; fixed/default Rzeszow and safe reason chips are resolved for current MVP, but success thresholds and public-readiness criteria remain gaps. |
| UX | Reviewed | `.ai/brain/domains/ux/validation_report.md`; `flow_inventory.md`; `screen_state_map.md`; `accessibility_audit.md`; `open_questions.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `docs/testing/USER_TESTING_PLAN.md` | UX flows and screen states are mapped, but research results, accessibility evidence, native behavior evidence, and several state validations remain gaps. |
| Design | Reviewed | `.ai/brain/domains/design/validation_report.md`; `token_map.md`; `component_map.md`; `design_code_mismatch_report.md`; `open_questions.md`; `src/ui/`; `src/screens/`; `app.json`; `assets/` | Implemented visual evidence is mapped, but formal design-system authority, token approval, visual QA, screenshots, contrast, focus, and native visual evidence remain gaps. |
| Architecture | Reviewed | `.ai/brain/domains/architecture/validation_report.md`; `decisions.md`; `system_boundary_map.md`; `data_flow_map.md`; `architecture_risk_report.md`; `docs/architecture/`; `docs/data/` | Current and planned architecture are mapped, but current-vs-future separation, backend/API/database contracts, security operations, and provider/service readiness remain gaps. |
| Development | Reviewed | `.ai/brain/domains/development/validation_report.md`; `repository_map.md`; `api_map.md`; `data_model_map.md`; `rules.md`; `package.json`; `app/`; `src/`; `scripts/` | Current implementation is mapped, but future backend/API contracts, persistence, native release config, issue/task source linkage, and some ownership evidence remain gaps. |
| Testing | Reviewed | `.ai/brain/domains/testing/validation_report.md`; `coverage_map.md`; `test_strategy.md`; `acceptance_criteria_quality_report.md`; `package.json`; `vitest.config.ts`; `src/**/*.test.ts`; `.github/workflows/`; `scripts/diff-gate.sh` | Unit/domain gates are mapped, but E2E, rendered component, accessibility execution, visual regression, performance, native, contract, and release evidence remain gaps. |
| Operations | Reviewed | `.ai/brain/domains/operations/validation_report.md`; `environment_map.md`; `deployment_runbook.md`; `observability_map.md`; `operational_risk_report.md`; `.github/workflows/`; `docs/epic-branch-policy.md`; `docs/local-phase-certification.md` | Local operations and release gates are mapped, but hosted environments, production deployment, monitoring, alerting, incident ownership, secrets/access, backups, and native release remain gaps. |
| Business | Reviewed | `.ai/brain/domains/business/validation_report.md`; `kpi_map.md`; `stakeholder_map.md`; `business_risk_report.md`; `product_alignment_report.md`; `docs/product/MONETIZATION_PLAN.md`; `docs/testing/USER_TESTING_PLAN.md` | Business hypotheses are clearly marked; role-only owners are accepted for current Epic 2 artifacts, but KPI formulas, targets, data sources, cost/revenue model, go-to-market, compliance, support, and partnership evidence remain future-readiness gaps. |

## Gap Table

| Gap ID | Group | Domain | Missing knowledge | Why it matters | Affected domains | Severity | Recommended source to create or update | Suggested owner | Blocking status | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `KG-SOT-001` | missing source-of-truth | Product | Product Decision Board has not reconciled manual/default location behavior and shipped fixed Rzeszow behavior. | Epic 3 could retrieve stale or conflicting location scope and generate unapproved location UX, tests, or data work. | Product; UX; Development; Testing; Business | High | Update `docs/product/PRODUCT_DECISIONS.md` with a superseding location decision and affected acceptance criteria. | Product owner | Blocks Epic 3 source ranking for location-related scope. | High |
| `KG-SOT-002` | source-of-truth resolved | Product | Safe result-card reason chips are now approved by Product Decisions v2 for the current MVP. | Agents still need a guardrail so they do not expand explanation behavior into scoring, distance, source, confidence, or price-observation metadata without approval. | Product; UX; Design; Development; Testing | Low | Require a new Product decision before expanding reason-chip behavior beyond the approved safe labels. | Product owner | Resolved for current MVP clean-pass scope; future explanation expansion remains blocked without new Product approval. | High |
| `KG-SOT-003` | missing source-of-truth | Design | Formal design-system, token, and component authority is missing. | Epic 3 cannot safely distinguish approved Design tokens/components from implementation-local values. | Design; UX; Development; Testing | High | Create a reviewed design-system source or explicitly designate current `src/ui/`, `src/screens/`, `app/_layout.tsx`, `app.json`, and `assets/` as the minimal implementation baseline. | Design system owner | Blocks design-system retrieval and token/component promotion. | High |
| `KG-SOT-004` | missing source-of-truth | Architecture | Current architecture and future target architecture are not cleanly separated in canonical architecture docs. | Agents may treat future backend/API/database/provider/auth details as shipped implementation. | Architecture; Development; Testing; Operations; Product | High | Update `docs/architecture/ARCHITECTURE.md` and related ADR index with explicit current-vs-future sections. | Architecture owner | Blocks Epic 3 architectural reasoning for backend/API/database claims. | High |
| `KG-SOT-005` | missing source-of-truth | Operations | Remote branch protection state is not proven by local repository evidence. | Release and PR gates could be overstated if workflow files are mistaken for configured remote protections. | Operations; Testing; Development | Medium | Add remote branch-protection evidence or an Operations note that remote state remains `TBD`. | Release manager | Important non-blocker for local docs; blocker for remote merge-readiness claims. | High |
| `KG-OWN-001` | ownership scope resolved for MVP | Business | Role-only owners are accepted for current Epic 2 artifacts; named Business decision makers, KPI owners, support owner, and launch approver are not sourced. | Role ownership is sufficient for current knowledge-domain artifacts, but public launch, incident response, KPI accountability, monetization, and support readiness still need accountable owner assignment. | Business; Product; Operations; Testing | Medium | Keep role owners for current MVP clean-pass scope; create named-owner or accountable-role source before public/KPI/support readiness claims. | Business owner | Resolved for current MVP clean-pass scope; future public/KPI/support readiness remains blocked without accountable ownership. | High |
| `KG-OWN-002` | missing ownership | Operations | Incident, alert, production deployment, native release, and secrets/access owners are missing or role-only. | Operational readiness depends on accountable people or roles before production or public testing. | Operations; Business; Testing; Architecture | High | Create Operations ownership/runbook source covering alert destination, incident escalation, deployment authority, native release ownership, and secrets access. | Operations owner | Blocks production and public-readiness claims. | High |
| `KG-OWN-003` | missing ownership | Design | Design authority owner exists as a role, but approved design governance and review responsibility are not sourced. | Agents cannot know who can approve tokens, component states, visual QA baselines, or brand assets. | Design; Product; UX; Development | Medium | Add design governance section to a reviewed Design source or `docs/product/PRODUCT_DECISIONS.md`. | Design system owner | Important non-blocker; blocker for formal design-system approval. | Medium |
| `KG-REQ-001` | missing requirements | Product | Numeric success thresholds and release-readiness criteria for MVP validation are missing. | Product and Business can define goals, but Testing and Operations cannot prove readiness without measurable thresholds. | Product; Business; Testing; Operations | High | Update Product PRD or Product Decision Board with success thresholds, public-readiness gates, and owner review. | Product owner | Blocks KPI and public-readiness claims. | High |
| `KG-REQ-002` | deferred requirements | UX | Controlled user-test results and UX research findings are absent, and the owner has stated user testing is not needed at MVP stage. | Product, UX, Testing, and Business cannot validate user problem fit, comprehension, or usability claims, but those claims are not required for current MVP clean-pass scope. | UX; Product; Business; Testing | Medium | Create completed user-test result summary from `docs/testing/USER_TESTING_PLAN.md` and feedback template before validated UX, Business demand, or Product success claims. | UX researcher | Deferred for current MVP clean-pass scope; blocks validated UX, Business demand, and Product success claims. | High |
| `KG-REQ-003` | missing requirements | Product | Manual location behavior acceptance criteria remain unresolved. | Future location work could expand MVP scope or tests without a clear approved user outcome. | Product; UX; Development; Testing; Business | Medium | Add acceptance criteria to `docs/product/USER_STORIES.md` or a Product decision for fixed, mocked, disabled, or implemented location behavior. | Product owner | Important non-blocker; blocker for location feature implementation. | High |
| `KG-REQ-004` | missing requirements | Testing | Product feature acceptance criteria are incomplete or proposal-only for several planned, blocked, and future items. | Testing cannot convert planned features into release gates without approved criteria. | Testing; Product; UX; Design; Development | Medium | Promote proposal-only acceptance criteria from `.ai/brain/domains/testing/acceptance_criteria_quality_report.md` into approved Product sources where intended. | Product owner; Testing owner | Important non-blocker for current MVP; blocker for future feature work. | High |
| `KG-DES-001` | missing design detail | Design | Contrast, visible focus, touch-target, and native visual/accessibility evidence are not recorded. | Accessibility and visual readiness could be overstated from props or style inspection alone. | Design; UX; Testing; Development | High | Create a visual/accessibility evidence artifact with contrast checks, keyboard/focus notes, touch-target review, and native smoke observations. | Design system owner; Testing owner | Blocks accessibility and visual-readiness claims. | High |
| `KG-DES-002` | missing design detail | Design | Screenshot baseline, visual regression process, and responsive visual QA evidence are missing. | Epic 3 cannot safely reason about visual drift, layout risk, or release asset rendering evidence. | Design; Testing; Operations; UX | Medium | Add screenshot baseline or visual QA report linked to `docs/testing/MANUAL_SMOKE_CHECKLIST.md`. | Design system owner | Important non-blocker; blocker for visual-regression readiness claims. | High |
| `KG-DES-003` | missing design detail | Design | Brand and release asset approval evidence is missing beyond implementation asset files. | Release asset files exist, but formal brand/release approval and native/web rendering evidence are not established. | Design; Operations; Product | Medium | Add Design/Operations release-asset review evidence for `app.json` and `assets/`. | Design system owner; Release manager | Important non-blocker; blocker for formal brand/release-asset approval. | Medium |
| `KG-IMP-001` | missing implementation mapping | Architecture | Backend, API, provider, authentication, authorization, queue, and event contracts are missing because they are not shipped. | Future agents may implement or test integrations against nonexistent contracts or infer security behavior. | Architecture; Development; Testing; Operations; Product | High | Create approved future-service contract docs only when scope is approved; keep current maps marked `TBD` until implementation exists. | Architecture owner | Blocks future service/provider/auth implementation and Epic 3 service reasoning. | High |
| `KG-IMP-002` | missing implementation mapping | Development | Database schema, ORM models, migrations, persistence lifecycle, backup needs, and migration tests are missing because persistence is not shipped. | Data-flow, testing, rollback, and operations planning cannot rely on persistence behavior. | Development; Architecture; Testing; Operations; Product | High | Create database/persistence design, migration plan, and tests if persistence scope is approved. | Development owner; Architecture owner | Blocks persistence and migration work. | High |
| `KG-IMP-003` | missing implementation mapping | Operations | Native iOS/Android production release path and EAS/native build configuration are missing. | iOS and Android are first-class targets, but production release validation cannot be claimed without a release path. | Operations; Development; Testing; Product | High | Add native release runbook and EAS or equivalent configuration when approved. | Release manager | Blocks native production-readiness claims. | High |
| `KG-IMP-004` | missing implementation mapping | Development | GitHub issue/task descriptions and external planning evidence are unavailable in the local checkout. | Feature provenance, priority, and ownership may be incomplete where local docs do not capture issue context. | Development; Product; Business; Testing | Low | Export or link issue/task source summaries into approved planning docs if needed. | Development owner; Product owner | Non-blocking for current domain map; important for traceability. | Medium |
| `KG-TEST-001` | missing tests | Testing | Automated browser route E2E, route smoke, and completed manual smoke evidence are missing. | Budget-to-details behavior is mapped but not validated end-to-end in a browser or recorded manual evidence artifact. | Testing; Product; UX; Development; Operations | High | Add route E2E tests or completed manual smoke result artifact for budget, preferences, results, details, and profile routes. | Testing owner | Blocks route-flow readiness and release confidence claims. | High |
| `KG-TEST-002` | missing tests | Testing | Rendered component, component-state, accessibility execution, and screen-reader/keyboard/focus tests are missing. | UI components and UX accessibility expectations cannot be verified beyond source inspection. | Testing; Design; UX; Development | High | Add component/rendered tests and accessibility smoke evidence for current UI primitives and screens. | Testing owner; Design system owner | Blocks UI accessibility and component readiness claims. | High |
| `KG-TEST-003` | missing tests | Testing | Contract, integration, security, and migration tests are missing for future backend/API/database scope. | These tests are not required for current local-only MVP, but must block any future service or persistence expansion. | Testing; Architecture; Development; Operations | High | Add contract/security/migration test requirements to future backend/API/database acceptance sources before implementation. | Testing owner; Architecture owner | Blocks future service/persistence implementation readiness. | High |
| `KG-TEST-004` | missing tests | Testing | Performance thresholds and benchmark scripts are not defined. | Recommendation flow and web build performance cannot be evaluated against objective targets. | Testing; Development; Operations; Business | Medium | Add performance thresholds and benchmark or smoke checks to `docs/VERIFY_MATRIX.md` or Testing strategy. | Testing owner | Important non-blocker; blocker for performance-readiness claims. | Medium |
| `KG-OPS-001` | missing operational readiness | Operations | Hosted preview, staging, production deployment, and production web hosting configuration are missing. | Local validation cannot substitute for hosted deploy, rollback, and remote smoke evidence. | Operations; Testing; Product; Business | High | Create hosted environment/deployment source and runbook when deployment target is approved. | Operations owner; Release manager | Blocks public and production-readiness claims. | High |
| `KG-OPS-002` | missing operational readiness | Operations | Production monitoring, logging, metrics, tracing, dashboards, alerts, health checks, uptime checks, error tracking, and performance monitoring are missing. | Runtime failures would not have documented detection, ownership, alerting, or incident routing. | Operations; Architecture; Development; Testing; Business | High | Create observability configuration and runbook with owners, thresholds, alert destinations, and health checks. | Operations owner | Blocks production readiness and public testing readiness. | High |
| `KG-OPS-003` | missing operational readiness | Operations | Secrets, production access control, backup, restore, and incident escalation policies are missing. | Future backend, analytics, provider, or persistence work would have unresolved security, recovery, and support controls. | Operations; Architecture; Development; Business; Testing | High | Create secrets/access policy, backup/restore policy, and incident escalation source before production data or service work. | Operations owner; Security reviewer | Blocks service/provider/persistence production readiness. | High |
| `KG-BIZ-001` | missing business alignment | Business | KPI formulas, data sources, targets, baselines, and review cadence are missing or `TBD`; role-only owners are accepted for current Epic 2 artifacts. | Business goals cannot be measured, and Product feature success metrics remain unvalidated. | Business; Product; Testing; Operations | High | Update KPI source after owner approval, user testing, or analytics approval with formulas, sources, thresholds, baselines, and review cadence. | Business owner | Blocks KPI-readiness and validated Business outcome claims; owner model itself is resolved for current MVP clean-pass scope. | High |
| `KG-BIZ-002` | missing business alignment | Business | Cost model, revenue model, pricing, monetization validation, partnership readiness, and go-to-market plan are unsupported hypotheses. | Agents may over-promote Business hypotheses into Product or Operations work before validation. | Business; Product; Operations; Testing | High | Create reviewed Business plan or explicitly keep monetization, partnership, pricing, and launch items post-MVP. | Business owner | Blocks monetization, partnership, and public-launch implementation. | High |
| `KG-BIZ-003` | missing business alignment | Business | Compliance, provider-terms, data quality, support model, and market-launch risk evidence is incomplete. | Public or provider-backed expansion could create compliance, support, data accuracy, and operational risks. | Business; Operations; Architecture; Product; Testing | High | Add compliance/support review notes and provider/data policy decisions before external data or public launch. | Business owner; Operations owner | Blocks external-provider and public-launch readiness. | High |
| `KG-E3-001` | missing implementation mapping | Development | Epic 3 retrieval output has no authority-aware JSON implementation, ranking contract, or validation harness yet. | Epic 3 can consume these artifacts as documents, but cannot yet rely on implemented retrieval/ranking behavior. | Development; Operations; Testing; All domains | Medium | Implement Epic 3 retrieval contract and validator using `.ai/brain/governance/retrieval-contracts.md` when Epic 3 starts. | Development owner | Blocks Epic 3 implementation readiness, not Epic 2 artifact completion. | High |

## Gaps Grouped By Category

### Missing Source-Of-Truth

- `KG-SOT-001`: Product location decision reconciliation.
- `KG-SOT-002`: Product reason-chip card-surface approval resolved for current MVP; future explanation expansion still requires Product approval.
- `KG-SOT-003`: Design-system, token, and component authority.
- `KG-SOT-004`: Architecture current-vs-future separation.
- `KG-SOT-005`: Remote branch-protection evidence.

### Missing Ownership

- `KG-OWN-001`: Role-only owners accepted for current artifacts; accountable ownership still needed before public/KPI/support readiness.
- `KG-OWN-002`: Operations incident, alert, deployment, native release, and secrets/access owners.
- `KG-OWN-003`: Design governance and approval owner evidence.

### Missing Requirements

- `KG-REQ-001`: Numeric Product success thresholds and release-readiness criteria.
- `KG-REQ-002`: Controlled user-test results deferred for MVP clean-pass scope; required before validated UX/Business/Product success claims.
- `KG-REQ-003`: Manual location acceptance criteria.
- `KG-REQ-004`: Approved criteria for future, blocked, and proposal-only Product items.

### Missing Design Detail

- `KG-DES-001`: Contrast, focus, touch-target, and native visual/accessibility evidence.
- `KG-DES-002`: Screenshot baseline, visual regression, and responsive QA evidence.
- `KG-DES-003`: Brand and release asset approval evidence.

### Missing Implementation Mapping

- `KG-IMP-001`: Backend/API/provider/auth/queue/event contracts.
- `KG-IMP-002`: Persistence, database, migration, backup, and migration-test mapping.
- `KG-IMP-003`: Native production release path.
- `KG-IMP-004`: GitHub issue/task provenance in local sources.
- `KG-E3-001`: Epic 3 authority-aware retrieval implementation.

### Missing Tests

- `KG-TEST-001`: Browser route E2E, route smoke, and completed manual smoke evidence.
- `KG-TEST-002`: Rendered component, component-state, accessibility execution, and screen-reader/keyboard/focus tests.
- `KG-TEST-003`: Contract, integration, security, and migration tests for future backend/API/database scope.
- `KG-TEST-004`: Performance thresholds and benchmarks.

### Missing Operational Readiness

- `KG-OPS-001`: Hosted preview/staging/production deployment evidence.
- `KG-OPS-002`: Production observability, alerting, health checks, and incident linkage.
- `KG-OPS-003`: Secrets, access control, backup, restore, and escalation policies.

### Missing Business Alignment

- `KG-BIZ-001`: KPI formulas, data sources, targets, baselines, owners, and cadence.
- `KG-BIZ-002`: Cost, revenue, pricing, monetization, partnership, and go-to-market evidence.
- `KG-BIZ-003`: Compliance, support, provider-terms, data quality, and market-launch risk evidence.

## Blocking Gaps

These gaps block Epic 3 retrieval readiness, future implementation readiness, or public/release readiness. They do not all block completion of Epic 2 documentation artifacts, but future agents must treat them as active blockers for the named downstream claims.

| Gap ID | Blocking scope | Required resolution evidence |
| --- | --- | --- |
| `KG-SOT-001` | Location-scope retrieval and implementation. | Superseding Product decision and acceptance criteria. |
| `KG-SOT-003` | Design-system retrieval, token promotion, and component promotion. | Reviewed Design authority source or explicit minimal-baseline policy. |
| `KG-SOT-004` | Architecture reasoning about shipped vs future services. | Current-vs-future Architecture source update. |
| `KG-OWN-001` | Business, KPI, public-launch, and support readiness. | Role-only owners accepted for current artifacts; accountable owner source needed before public/KPI/support readiness. |
| `KG-OWN-002` | Production, alert, incident, native release, and secrets/access readiness. | Operations owner/runbook evidence. |
| `KG-REQ-001` | KPI, Product success, and public-readiness claims. | Approved Product thresholds and release-readiness criteria. |
| `KG-REQ-002` | Validated UX, Business demand, and Product success claims. | Completed user-test result source before those future claims; not required for current MVP clean-pass scope. |
| `KG-DES-001` | Accessibility and visual-readiness claims. | Recorded contrast, focus, touch-target, screen-reader, keyboard, and native evidence. |
| `KG-IMP-001` | Future backend/API/provider/auth/queue/event work. | Approved contracts, tests, security/Operations plan. |
| `KG-IMP-002` | Future persistence and migration work. | Database/persistence design, migration plan, rollback plan, and tests. |
| `KG-IMP-003` | Native production readiness. | Native release runbook and build/release configuration. |
| `KG-TEST-001` | Route-flow and release-confidence claims. | E2E or completed manual smoke evidence. |
| `KG-TEST-002` | Component and UI accessibility readiness. | Rendered component tests and accessibility evidence. |
| `KG-TEST-003` | Future service/persistence implementation readiness. | Contract, integration, security, and migration test requirements. |
| `KG-OPS-001` | Public and production readiness. | Hosted environment and deployment evidence. |
| `KG-OPS-002` | Production runtime readiness. | Observability, alerting, health, ownership, and incident evidence. |
| `KG-OPS-003` | Service/provider/persistence production readiness. | Secrets/access, backup/restore, and escalation policy evidence. |
| `KG-BIZ-001` | KPI-readiness and Business outcome claims. | KPI formulas, data sources, targets, baselines, and owners. |
| `KG-BIZ-002` | Monetization, partnership, pricing, and launch implementation. | Reviewed Business plan or explicit post-MVP deferral. |
| `KG-BIZ-003` | External-provider and public-launch readiness. | Compliance, support, provider-terms, and data-quality evidence. |

## Important Non-Blocking Gaps

| Gap ID | Why non-blocking now | Required follow-up |
| --- | --- | --- |
| `KG-SOT-002` | Current shipped reason chips are mapped and approved for current MVP; future explanation scope needs Product approval before expansion. | Keep Product Decisions v2 as current source; add new decision before expansion. |
| `KG-SOT-005` | Local Epic 2 work does not push or open PRs, but remote readiness needs proof before publication. | Capture branch-protection evidence before PR or release claims. |
| `KG-OWN-003` | Current implemented design evidence is usable as code evidence, but formal Design approval is still missing. | Add Design governance source. |
| `KG-REQ-003` | Current MVP can remain fixed to controlled Rzeszow data, but future location work is blocked. | Add Product decision and criteria. |
| `KG-REQ-004` | Current MVP docs can remain proposal-only for future features, but future implementation must not start from proposals alone. | Promote approved criteria before implementation. |
| `KG-DES-002` | Source-level visual mapping exists, but visual drift claims need screenshot/QA evidence. | Add visual QA or screenshot baseline. |
| `KG-DES-003` | Asset files exist, but formal brand approval is separate from local source evidence. | Add release asset review evidence. |
| `KG-IMP-004` | Current local artifacts are enough for known repo evidence, but issue provenance would improve traceability. | Export or link issue/task summaries. |
| `KG-TEST-004` | Current MVP can validate functionally without a benchmark, but performance readiness needs thresholds. | Add performance thresholds and scripts. |
| `KG-E3-001` | Epic 2 provides artifacts; Epic 3 implementation is intentionally future work. | Implement retrieval contract and validator in Epic 3. |

## Recommended Resolution Backlog

| Priority | Gap IDs | Backlog item | Owner role | Output artifact |
| --- | --- | --- | --- | --- |
| P1 | `KG-SOT-001`; `KG-REQ-003`; `KG-REQ-004` | Reconcile remaining Product decision gaps for location and proposal-only acceptance criteria. | Product owner | Updated `docs/product/PRODUCT_DECISIONS.md` and affected user stories. |
| P1 | `KG-BIZ-001` | Decide whether numeric Product thresholds and Business KPI formulas, target values, data sources, and baselines are future scope for MVP clean pass. | Product owner; Business owner | KPI update or documented deferral decision. |
| P1 | `KG-SOT-004`; `KG-IMP-001`; `KG-IMP-002`; `KG-OPS-003` | Split current/future architecture and define stop conditions for backend/API/provider/auth/persistence work. | Architecture owner; Operations owner | Updated Architecture source, contract checklist, security/Operations preflight. |
| P1 | `KG-OPS-001`; `KG-OPS-002`; `KG-OWN-002`; `KG-SOT-005` | Capture production/preview/native/remote-gate Operations readiness evidence before publication or release claims. | Operations owner; Release manager | Environment/runbook/observability/branch-protection evidence. |
| P1 | `KG-DES-001`; `KG-TEST-002` | Add accessibility, contrast, focus, touch-target, rendered component, and screen-reader/keyboard evidence. | Design system owner; Testing owner | Accessibility and component validation evidence. |
| P2 | `KG-SOT-003`; `KG-DES-002`; `KG-DES-003`; `KG-OWN-003` | Create or approve minimal Design system governance and visual QA baseline. | Design system owner | Design authority source, screenshot baseline, brand/release asset review. |
| P2 | `KG-TEST-001`; `KG-TEST-004` | Add route-flow validation and performance criteria. | Testing owner | E2E/manual smoke results and performance threshold artifact. |
| P2 | `KG-REQ-002`; `KG-BIZ-002`; `KG-BIZ-003`; `KG-OWN-001` | Keep Business hypotheses blocked until user-test evidence, accountable owners, compliance, support, go-to-market, cost/revenue, and partnership evidence exist. | Business owner; UX researcher | User-test result summary, Business plan, compliance/support review, owner map. |
| P3 | `KG-IMP-004` | Improve traceability by importing or linking issue/task context where it affects scope or priority. | Development owner; Product owner | Approved issue/task source summary. |
| P3 | `KG-E3-001` | Build authority-aware retrieval/ranking implementation and validation in Epic 3. | Development owner | Epic 3 retrieval contract implementation and validator. |

## Epic 3 Readiness Risks

| Risk ID | Risk | Related gaps | Impact on Epic 3 | Handling |
| --- | --- | --- | --- | --- |
| `E3-RISK-001` | Retrieval may rank generated domain summaries above primary sources. | `KG-SOT-001`; `KG-SOT-003`; `KG-SOT-004`; `KG-E3-001` | Agents could consume synthesized artifacts as source-of-truth and miss unresolved conflicts. | Epic 3 must implement authority-aware source ranking and keep generated summaries advisory. |
| `E3-RISK-002` | Future architecture could be mistaken for shipped services. | `KG-SOT-004`; `KG-IMP-001`; `KG-IMP-002`; `KG-TEST-003`; `KG-OPS-003` | Impact analysis could route changes to nonexistent backend/API/database systems or skip required contracts. | Current-vs-future labels must be enforced before Architecture or Development retrieval. |
| `E3-RISK-003` | Design and accessibility readiness may be overclaimed from implementation inspection. | `KG-SOT-003`; `KG-DES-001`; `KG-DES-002`; `KG-TEST-002` | UX/Design/Test agents could approve UI changes without contrast, focus, screen-reader, native, or component evidence. | Epic 3 context packs must surface Design and Testing gaps alongside UI source evidence. |
| `E3-RISK-004` | Release readiness may be inferred from local gates. | `KG-SOT-005`; `KG-OPS-001`; `KG-OPS-002`; `KG-OPS-003`; `KG-IMP-003` | Agents could recommend push, PR, release, or public testing without remote, hosted, native, observability, or incident evidence. | Epic 3 must distinguish local validation from publication and release gates. |
| `E3-RISK-005` | Business hypotheses may be promoted as validated facts. | `KG-OWN-001`; `KG-REQ-001`; `KG-REQ-002`; `KG-BIZ-001`; `KG-BIZ-002`; `KG-BIZ-003` | Product and Business agents could expand scope into monetization, launch, partnerships, analytics, or support before validation. | Epic 3 retrieval must preserve hypothesis, blocked, and `TBD` lifecycle status. |

## Acceptance Check

- Every domain was reviewed.
- Every gap includes domain, missing knowledge, why it matters, affected domains, severity, recommended source, suggested owner, blocking status, and confidence.
- Required gap groups are represented.
- Blocking gaps are separated from important non-blocking gaps.
- Resolution backlog and Epic 3 readiness risks are explicit.
- Missing answers remain `TBD` or unresolved; no missing facts were invented.
