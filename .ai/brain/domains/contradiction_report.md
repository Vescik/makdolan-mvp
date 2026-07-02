# Knowledge Contradiction Report

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-domain-contradiction-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Tracks cross-domain contradictions, source mismatches, severity, impact, owner-domain routing, and unresolved resolution status for Epic 2 Knowledge Domains. |
| domain | Knowledge domains |
| prompt | `MIP-E2-XDOMAIN-002` |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Detector Scope

This report checks contradictions and source mismatches across the required Epic 2 domain pairs. It does not silently choose a winner. When the evidence is aligned but incomplete, the pair is recorded in pair coverage as `no active contradiction; explicit gap remains` instead of being promoted into the contradiction table.

## Remediation Update

As of 2026-07-02, local clean-pass remediation has reduced several contradictions but does not close the report as an unconditional pass:

| Contradiction ID | Updated disposition | Evidence |
| --- | --- | --- |
| `KC-001` | Locally remediated in Product scope docs; pending owner acceptance and downstream artifact refresh before the row can be retired. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md`; `docs/product/USER_STORIES.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |
| `KC-002` | Resolved by Product Decisions v2 and downstream artifact refresh. Future explanation expansion remains guarded by Product approval. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/USER_STORIES.md`; `.ai/brain/domains/product/decisions.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |
| `KC-005` | Partially remediated for the current MVP by a minimal Design authority source; full formal token/component governance and visual/accessibility evidence remain unresolved. | `docs/design/MINIMAL_DESIGN_AUTHORITY.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |
| `KC-006` | Locally remediated for current-vs-future architecture separation; future backend/API/database/provider/auth contracts remain blocked until approved and implemented. | `docs/architecture/ARCHITECTURE.md`; `.ai/brain/domains/clean_pass_remediation_report.md` |
| `KC-003`; `KC-004`; `KC-007`; `KC-008`; `KC-009`; `KC-010` | Still unresolved or evidence-dependent. | `.ai/brain/domains/clean_pass_remediation_report.md` |

Future agents must continue using the contradiction table below until the affected domain artifacts, quality report, Epic 3 handoff, and certification evidence are refreshed.

## Pair Coverage

| Required pair | Finding status | Related contradiction IDs | Evidence basis |
| --- | --- | --- | --- |
| Product and UX | Active contradiction found. | `KC-001` | Product location decisions conflict with shipped UX behavior and UX ambiguity reports; safe reason-chip card surface is resolved for current MVP. |
| Product and Development | Active contradiction found. | `KC-001` | Product location scope claims conflict with source behavior in `src/screens/`; safe reason-chip implementation now aligns with Product Decisions v2. |
| Product and Business | Active contradiction found. | `KC-003` | Business launch and monetization hypotheses conflict with MVP scope and controlled-test-only Product decisions. |
| UX and Design | Active source mismatch found. | `KC-004` | UX accessibility/state expectations lack corresponding formal Design evidence and validation. |
| Design and Development | Active source mismatch found. | `KC-005` | Design expects formal tokens/components; Development source contains hardcoded values and screen-local patterns. |
| Architecture and Development | Active contradiction found. | `KC-006` | Target/future architecture docs describe services that current Development source does not ship. |
| Development and Testing | Active validation-scope mismatch found. | `KC-007` | Development validation passes mapping while Testing still marks route/rendered evidence missing. |
| Testing and Operations | Active validation-scope mismatch found. | `KC-008` | Testing release strategy requires evidence that Operations marks missing or local-only. |
| Operations and Business | Active contradiction found. | `KC-009` | Business public-readiness goals conflict with Operations production/support/observability gaps. |
| Architecture and Operations | Active readiness mismatch found. | `KC-010` | Architecture future service/provider/security needs conflict with missing Operations deployment/secrets/monitoring capability. |

## Contradiction Table

| Contradiction ID | Summary | Domains involved | Source A | Source B | Conflicting claims | Severity | Likely impact | Recommended resolution | Owner domain | Confidence | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `KC-001` | Manual/default location remains unresolved against fixed Rzeszow shipped behavior. | Product; UX; Development | `docs/product/MVP_SCOPE.md`; `docs/product/PRD.md`; `docs/product/USER_STORIES.md`; `.ai/brain/domains/product/decisions.md` | `src/screens/HomeBudgetScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx`; `.ai/brain/domains/ux/screen_state_map.md`; `.ai/brain/domains/development/api_map.md` | Product sources allow mocked/default or manual location behavior, while shipped UX/Development behavior routes users through controlled Rzeszow data and no meaningful manual market expansion. | Medium | Agents may design location UX, provider work, tests, or Business claims for behavior that is not shipped or approved. | Product owner must decide whether manual location is removed, copy-only, disabled, or implemented with Rzeszow constraints; keep related scope `TBD` until resolved. | Product | High | unresolved |
| `KC-002` | Safe reason-chip card surface is reconciled for current MVP. | Product; UX; Design; Development; Testing | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/USER_STORIES.md`; `.ai/brain/domains/product/decisions.md` | `src/screens/RecommendationResultsScreen.tsx`; `src/domain/recommendations/reasonChips.ts`; `src/domain/recommendations/reasonChips.test.ts`; `.ai/brain/domains/ux/screen_state_map.md` | Product Decisions v2 and current implementation both allow up to 3 simple reason chips and forbid internal scoring/source metadata. | Low | No current contradiction remains; future explanation expansion could still drift if implemented without Product approval. | Keep current safe reason-chip scope; require a new Product decision before richer explanations, scoring disclosures, distance, source, confidence, or price-observation metadata. | Product | High | resolved |
| `KC-003` | Business public-readiness and monetization hypotheses conflict with controlled-test-only Product scope. | Product; Business; Testing; Operations | `.ai/brain/domains/business/product_alignment_report.md`; `.ai/brain/domains/business/business_risk_report.md`; `docs/product/MONETIZATION_PLAN.md`; `docs/roadmap/ROADMAP.md` | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md`; `docs/product/PRODUCT_CHECKPOINT_3.md`; `.ai/brain/domains/product/decisions.md` | Business artifacts preserve public launch, monetization, partnership, analytics, and self-service hypotheses; Product decisions keep MVP monetization out of scope and permit only controlled 3-5 user testing, not public testing. | High | Future agents may promote Business hypotheses into implementation scope or public-readiness claims before Product and Operations evidence exists. | Keep Business hypotheses explicitly post-MVP or blocked; require Product decision, user-test evidence, KPI thresholds, Operations readiness, and compliance review before promotion. | Product; Business | High | unresolved |
| `KC-004` | UX accessibility/state expectations exceed current Design evidence. | UX; Design; Testing | `.ai/brain/domains/ux/accessibility_audit.md`; `.ai/brain/domains/ux/screen_state_map.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/design/design_code_mismatch_report.md`; `.ai/brain/domains/design/token_map.md` | UX requires keyboard/focus/screen-reader/contrast/touch-target/state evidence; Design records missing formal states, contrast evidence, screenshot baseline, visual QA baseline, and token/component authority. | High | Accessibility or visual readiness could be claimed from implementation props while Design/Testing evidence is missing. | Design must define or explicitly defer visual state, focus, contrast, touch-target, and token authority; Testing must record evidence before readiness claims. | Design; Testing | High | unresolved |
| `KC-005` | Formal Design-system expectations conflict with current Development implementation evidence. | Design; Development; UX; Testing | `.ai/brain/domains/design/token_map.md`; `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/design/design_code_mismatch_report.md` | `src/ui/Button.tsx`; `src/ui/AppShell.tsx`; `src/ui/ScreenText.tsx`; `src/screens/`; `app/_layout.tsx`; `app.json` | Design expects governed tokens, component specs, documented props, and complete states; Development source contains hardcoded values, minimal primitives, screen-local patterns, and release asset config without formal Design approval. | High | Agents may refactor implementation values as approved tokens or reuse screen-local patterns as a component library without governance. | Treat current values as implementation evidence only; create/approve a formal design-system source before tokenization or component promotion. | Design | High | unresolved |
| `KC-006` | Future Architecture services conflict with current local-only Development implementation. | Architecture; Development; Product; Testing; Operations | `docs/architecture/ARCHITECTURE.md`; `docs/data/DATABASE_MODEL.md`; `.ai/brain/domains/architecture/system_boundary_map.md`; `.ai/brain/domains/architecture/data_flow_map.md` | `app/`; `src/domain/recommendations/`; `src/screens/`; `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/development/data_model_map.md`; `.ai/brain/domains/architecture/architecture_risk_report.md` | Architecture/data docs describe backend/API/database/provider/auth/persistence target structures; Development source ships a local Expo app with no backend handlers, database migrations, provider clients, auth, queues, or event handlers. | High | Agents may plan against nonexistent services, skip contract/security/migration work, or overstate integration readiness. | Split current architecture from future target architecture and keep backend/API/database/provider/auth contracts `TBD` until implemented with tests and Operations controls. | Architecture | High | unresolved |
| `KC-007` | Development validation PASS can be overread as route/rendered coverage, while Testing marks that evidence missing. | Development; Testing; UX; Design | `.ai/brain/domains/development/validation_report.md`; `.ai/brain/domains/development/api_map.md`; `.ai/brain/domains/development/repository_map.md` | `.ai/brain/domains/testing/coverage_map.md`; `.ai/brain/domains/testing/test_strategy.md`; `.ai/brain/domains/testing/validation_report.md` | Development artifacts pass repository/API/data/rule mapping; Testing artifacts still mark route E2E, rendered component, accessibility, visual, native, and manual smoke evidence as uncovered, partially covered, or `TBD`. | Medium | Future agents may confuse Development-domain artifact completeness with runtime, UI, or release coverage. | Keep Development PASS scoped to knowledge mapping; require Testing evidence before route-flow, UI, accessibility, visual, native, or release-readiness claims. | Testing | High | unresolved |
| `KC-008` | Testing release strategy requires evidence that Operations marks missing or local-only. | Testing; Operations; Development | `.ai/brain/domains/testing/test_strategy.md`; `.ai/brain/domains/testing/validation_report.md`; `docs/local-phase-certification.md` | `.ai/brain/domains/operations/environment_map.md`; `.ai/brain/domains/operations/deployment_runbook.md`; `.ai/brain/domains/operations/observability_map.md`; `.ai/brain/domains/operations/operational_risk_report.md` | Testing defines release regression, native, smoke, and remote-gate requirements; Operations records no hosted preview/staging/production deployment, no native production release path, no runtime monitoring, and unproven remote branch protection. | High | Release/public-readiness claims could be made from local diff gate or workflow YAML without hosted, native, monitoring, certificate, or remote evidence. | Treat local validation as necessary but insufficient for release; Operations must supply environment, deployment, rollback, observability, native, and remote gate evidence before release readiness. | Operations | High | unresolved |
| `KC-009` | Business public launch goals conflict with Operations production/support readiness gaps. | Operations; Business; Product; Testing | `.ai/brain/domains/business/product_alignment_report.md`; `.ai/brain/domains/business/business_risk_report.md`; `.ai/brain/domains/business/kpi_map.md` | `.ai/brain/domains/operations/environment_map.md`; `.ai/brain/domains/operations/deployment_runbook.md`; `.ai/brain/domains/operations/observability_map.md`; `.ai/brain/domains/operations/operational_risk_report.md` | Business artifacts keep public MVP launch, support, adoption, and KPI goals visible; Operations marks production hosting, deployment, rollback, monitoring, alerting, support owner, incident process, native release, and access rules missing or `TBD`. | High | Business, launch, support, KPI, or adoption claims could be made without operational capability to deploy, monitor, respond, or roll back. | Keep public launch and business readiness blocked until Operations readiness evidence and named owners exist; Business KPIs must remain `TBD` without data sources. | Operations; Business | High | unresolved |
| `KC-010` | Architecture future service/provider/security needs conflict with missing Operations deployment, secret, and monitoring capability. | Architecture; Operations; Security; Testing | `.ai/brain/domains/architecture/architecture_risk_report.md`; `.ai/brain/domains/architecture/system_boundary_map.md`; `.ai/brain/domains/architecture/data_flow_map.md`; `docs/architecture/ADR-0002-data-sources.md` | `.ai/brain/domains/operations/environment_map.md`; `.ai/brain/domains/operations/deployment_runbook.md`; `.ai/brain/domains/operations/observability_map.md`; `.ai/brain/domains/operations/operational_risk_report.md` | Architecture records future provider/API/backend/auth/persistence/data-flow/security risks; Operations has no production deployment provider, secret manager, monitoring, alerting, health check, backup/restore, or incident owner. | High | Provider/backend/auth/persistence work could start without operational controls for secrets, monitoring, rollback, incidents, or privacy-sensitive runtime data. | Require Architecture and Operations joint approval, security preflight, secret/access model, deployment/rollback runbook, observability plan, and tests before future service work. | Architecture; Operations | High | unresolved |

## Critical Contradiction List

| Contradiction ID | Why critical | Required blocker or follow-up |
| --- | --- | --- |
| `KC-003` | Product scope and Business readiness/monetization claims can directly expand MVP scope. | Block implementation of monetization, analytics, partnerships, public launch, or self-service until Product/Business/Operations/Testing approval evidence exists. |
| `KC-004` | Accessibility and visual readiness can be overstated without UX/Design/Testing evidence. | Block accessibility or visual readiness claims until required evidence is recorded. |
| `KC-005` | Hardcoded code values could be mistaken for approved design-system tokens/components. | Block tokenization or component promotion until Design authority exists. |
| `KC-006` | Future architecture can be mistaken for shipped backend/API/database capability. | Block backend/API/database/provider/auth/persistence claims until source/contracts/tests exist. |
| `KC-008` | Release strategy depends on Operations evidence that is currently missing. | Block release/public-readiness claims until Operations gaps are resolved or explicitly accepted. |
| `KC-009` | Business public launch depends on production/support readiness that is not present. | Block public launch and support-readiness claims until Operations and Business owners resolve gaps. |
| `KC-010` | Future service/provider/security work lacks operational controls. | Block service/provider/auth/persistence work until Architecture, Operations, Security, and Testing controls are defined. |

## Recommended Resolution Queue

| Queue ID | Priority | Contradiction IDs | Recommended action | Owner domain | Resolution evidence required |
| --- | --- | --- | --- | --- | --- |
| `KC-QUEUE-001` | P1 | `KC-006`; `KC-010` | Split current architecture from target architecture and define stop conditions for backend/API/database/provider/auth/persistence work. | Architecture | Updated architecture source, explicit current/future labels, contract/security/Operations checklist. |
| `KC-QUEUE-002` | P1 | `KC-008`; `KC-009` | Define production/preview/native deployment readiness, rollback, observability, support, and owner evidence before any public-readiness claim. | Operations | Environment/runbook/observability/support owner evidence or explicit `TBD` blocker. |
| `KC-QUEUE-003` | P1 | `KC-003` | Reconcile Business hypotheses with Product MVP constraints and keep launch/monetization/analytics blocked until evidence exists. | Product; Business | Product decision or Business review note with user-test/KPI/Operations prerequisites. |
| `KC-QUEUE-004` | P2 | `KC-004`; `KC-005` | Define Design authority for tokens/components/states and required accessibility/visual validation evidence. | Design; Testing | Approved Design source or explicit deferral plus Testing evidence plan. |
| `KC-QUEUE-005` | P2 | `KC-001` | Resolve Product UX contradiction for manual location. Reason-chip card surface is resolved for current MVP. | Product | Updated Product Decision Board or superseding decision with affected UX/Development/Testing notes. |
| `KC-QUEUE-006` | P2 | `KC-007` | Clarify Development PASS wording versus Testing runtime/readiness coverage. | Testing; Development | Validation report wording and coverage map references that prevent overclaiming. |

## Owner-Domain Assignments

| Owner domain | Assigned contradictions | Responsibility |
| --- | --- | --- |
| Product | `KC-001`; `KC-003` | Resolve location scope, controlled-testing, and Business promotion decisions. |
| UX | `KC-001`; `KC-004` | Preserve user-facing behavior, accessibility expectations, and state implications while Product/Design decisions are clarified. |
| Design | `KC-004`; `KC-005` | Own formal token/component/state/visual authority and route visual/accessibility evidence requirements. |
| Architecture | `KC-006`; `KC-010` | Own current-vs-future architecture separation, service boundaries, data flows, and future contract/security stop conditions. |
| Development | `KC-001`; `KC-005`; `KC-006`; `KC-007` | Preserve shipped source truth, avoid implementing unresolved scope, and update code maps after approved source changes. |
| Testing | `KC-004`; `KC-007`; `KC-008`; `KC-009`; `KC-010` | Own coverage/readiness evidence and prevent validation PASS overclaims. |
| Operations | `KC-003`; `KC-008`; `KC-009`; `KC-010` | Own deployment, rollback, observability, certificate, remote gate, native release, support, and incident readiness evidence. |
| Business | `KC-003`; `KC-009` | Keep hypotheses, KPI claims, monetization, partnerships, launch, and support assumptions blocked until evidence and owners exist. |

## Handling Rules

- Do not treat any unresolved contradiction as resolved by choosing the newest generated domain artifact.
- Use source code for shipped behavior, Product decisions for approved scope, ADRs for architecture rationale, executable tests for coverage evidence, and Operations runbooks/configuration for release readiness.
- Generated summaries and domain maps route the contradiction; they do not supersede primary sources.
- Future agents must preserve `unresolved` status until a new source explicitly resolves the conflict and affected domain artifacts are updated.
