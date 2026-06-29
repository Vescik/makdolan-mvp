# Knowledge Domain Registry

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-domain-registry` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Registers AI Brain Layer 2 Knowledge Domains, owners, purpose, artifacts, source-of-truth routing, dependencies, access, and validation status. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

Machine-readable registry: `.ai/brain/domains/domain_registry.yaml`.

## Registry Table

| Domain | Purpose | Owner role | Source-of-truth | Key artifacts | Dependencies | Agent access | Validation requirements | Update frequency | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Product | Product scope, user problem, MVP boundaries, accepted product decisions, and backlog intake. | Product owner | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md`; `src/screens/`; `src/domain/recommendations/`; `app/`. | `product/domain.yaml`; `product/index.md`; `product/source_map.json`; `product/feature_inventory.md`; `product/feature_inventory.json`; `product/roadmap.md`; `product/roadmap.json`; `product/glossary.md`; `product/decisions.md`; `product/rules.md`; `product/dependency_map.md`; `product/open_questions.md`; `product/validation_report.md`. | UX; Design; Architecture; Business; Development; Testing; Operations. | `read_write_with_validation` | Verify against Product source map and MVP scope/decision docs; record unresolved product facts as `TBD`; run affected validation profile. | Monthly and after accepted product scope, shipped UX flow, or recommendation behavior changes. | `active` |
| UX | User flows, usability research plans, user-facing workflow risks, and accessibility observations. | UX researcher | `app/`; `src/screens/`; `docs/product/USER_STORIES.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md`. | `ux/domain.yaml`; `ux/index.md`; `ux/source_map.json`; `ux/flow_inventory.md`; `ux/flow_inventory.json`; `ux/screen_state_map.md`; `ux/screen_state_map.json`; `ux/accessibility_audit.md`; `ux/accessibility_audit.json`; `ux/glossary.md`; `ux/decisions.md`; `ux/rules.md`; `ux/dependency_map.md`; `ux/open_questions.md`; `ux/validation_report.md`. | Product; Design; Testing; Development. | `read_write_with_validation` | Verify shipped flow claims against app and screen code; do not treat feedback templates as result evidence; keep missing usability/accessibility evidence as `TBD`. | Monthly and after shipped flow, copy, usability evidence, or accessibility-observation changes. | `active` |
| Design | Visual principles, shared UI guidance, implemented UI primitive evidence, and design-system gaps. | Design system owner | `src/ui/`; `src/screens/`; formal design system is `TBD`. | `design/domain.yaml`; `design/index.md`; `design/source_map.json`; `design/glossary.md`; `design/decisions.md`; `design/rules.md`; `design/dependency_map.md`; `design/open_questions.md`; `design/validation_report.md`. | UX; Product; Development; Testing. | `read_write_with_validation` | Verify implemented design against `src/ui/` and `src/screens/`; do not invent tokens, mockups, or screenshot baselines; keep formal design evidence as `TBD`. | Monthly and after UI primitive, screen styling, accessibility, or design-system changes. | `needs-review` |
| Architecture | Accepted stack decisions, ADR-backed architecture, current-vs-future architecture boundaries, and technical constraints. | Architecture review board | `docs/architecture/ADR-*.md`; `package.json`; `app/`; `src/`; shipped backend/API/database contracts are `TBD`. | `architecture/domain.yaml`; `architecture/index.md`; `architecture/source_map.json`; `architecture/glossary.md`; `architecture/decisions.md`; `architecture/rules.md`; `architecture/dependency_map.md`; `architecture/open_questions.md`; `architecture/validation_report.md`. | Product; Development; Operations; Testing. | `read_write_with_validation` | Prefer ADRs for accepted architecture and source/package files for shipped architecture; separate future backend/API/database material from current MVP behavior; escalate validation for architecture-impacting changes. | Monthly and after ADR, dependency, routing, source architecture, or future/current architecture boundary changes. | `active` |
| Development | Code map, module ownership, source-level behavior, local implementation workflow, and developer tooling. | Engineering lead | `package.json`; `app/`; `src/domain/recommendations/`; `src/screens/`; `src/ui/`; `scripts/`. | `development/domain.yaml`; `development/index.md`; `development/source_map.json`; `development/glossary.md`; `development/decisions.md`; `development/rules.md`; `development/dependency_map.md`; `development/open_questions.md`; `development/validation_report.md`. | Architecture; Product; Testing; Operations. | `read_write_with_validation` | Verify implementation claims against source, package scripts, and executable scripts; do not use generated summaries as implementation truth; keep unavailable issue/task details as `TBD`. | Monthly and after source, package script, local tooling, or module ownership changes. | `active` |
| Testing | Validation commands, test strategy, smoke checks, evidence expectations, and local/remote test gate mapping. | Quality lead | `.ai/brain/governance/validation-profiles.md`; `package.json`; `scripts/diff-gate.sh`; `scripts/verify-local.sh`; `src/**/*.test.ts`; `.github/workflows/verify-mobile-web.yml`. | `testing/domain.yaml`; `testing/index.md`; `testing/source_map.json`; `testing/glossary.md`; `testing/decisions.md`; `testing/rules.md`; `testing/dependency_map.md`; `testing/open_questions.md`; `testing/validation_report.md`. | Product; UX; Development; Operations. | `read_write_with_validation` | Use validation profiles and executable scripts as gate authority; do not treat user-test plans/templates as completed evidence; keep native production validation and user-test results as `TBD`. | Monthly and after validation profile, package script, CI workflow, test suite, or gate-script changes. | `active` |
| Operations | CI, release gates, automation policy, security preflight, epic publication gates, and operational runbooks. | Operations owner | `docs/epic-branch-policy.md`; `docs/local-phase-certification.md`; `.github/workflows/*.yml`; `scripts/check-phase-certificate.sh`; `scripts/install-hooks.sh`; `.ai/brain/governance/security-preflight.md`; `.ai/brain/governance/automation-activation-validation.md`; remote protection/production hosting are `TBD`. | `operations/domain.yaml`; `operations/index.md`; `operations/source_map.json`; `operations/glossary.md`; `operations/decisions.md`; `operations/rules.md`; `operations/dependency_map.md`; `operations/open_questions.md`; `operations/validation_report.md`. | Testing; Development; Architecture; Business. | `read_write_with_validation` | Verify workflow and gate claims against local workflow files, scripts, and governance docs; do not infer remote branch protection from local files; keep production release/hosting evidence as `TBD`. | Monthly and after CI, release, automation, security, certificate, or deployment/runbook changes. | `active` |
| Business | Monetization stance, market assumptions, success metrics, commercial unknowns, and business evidence gaps. | Business owner | `docs/product/MONETIZATION_PLAN.md`; `docs/product/PRODUCT_DECISIONS.md`; `docs/product/PRD.md`; metrics and validation evidence are `TBD`. | `business/domain.yaml`; `business/index.md`; `business/source_map.json`; `business/glossary.md`; `business/decisions.md`; `business/rules.md`; `business/dependency_map.md`; `business/open_questions.md`; `business/validation_report.md`. | Product; Operations; UX; Architecture. | `read_write_with_validation` | Treat monetization plan content as hypotheses unless validated; do not expand MVP scope without Product approval; keep business metrics, monetization validation, and user-test results as `TBD`. | Monthly and after monetization, success-metric, user-test, analytics, or product-scope changes. | `needs-review` |

## Registry Rules

- Every domain must keep source maps, validation rules, freshness rules, dependencies, and open questions current.
- A domain can summarize another domain but cannot override it.
- Cross-domain changes must inspect `cross_domain_dependency_map.md` and the affected domain `dependency_map.md` files.
- Registry `source-of-truth` values are routing decisions from `.ai/brain/domains/source_of_truth_resolver.json`; original sources still win for their own facts.
- Generated summaries, memory, planning reports, and domain synthesis artifacts do not override canonical source docs, source code, tests, governance, or active epic workspaces.

## Missing Owners And Source-Of-Truth Notes

- No real individual owner names are known; registry entries use owner roles only.
- Product has current source-of-truth coverage for MVP scope and shipped behavior.
- UX is missing controlled usability results and a dedicated accessibility observation record; these remain `TBD`.
- Design is missing a formal design system, design tokens, screenshot baseline, visual QA baseline, mockups, and research artifacts; these remain `TBD`.
- Architecture is missing shipped backend/API/database contracts because no backend/API/database is currently shipped; this remains `TBD`.
- Development is missing GitHub issue/task details and future backend/API implementation contracts; these remain `TBD`.
- Testing is missing controlled user-test results and a native iOS/Android production build validation path; these remain `TBD`.
- Operations is missing remote branch protection evidence, production deployment/hosting configuration, and native production release path; these remain `TBD`.
- Business is missing business metrics, monetization validation, and actual user-test result evidence; these remain `TBD`.
