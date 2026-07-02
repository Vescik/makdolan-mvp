# Source-Of-Truth Resolver

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-source-of-truth-resolver` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Resolves which sources are authoritative for each Epic 2 Knowledge Domain. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Resolver Rules

- Prefer shipped implementation over outdated documentation for actual behavior.
- Prefer approved product specs over informal notes for product scope.
- Prefer ADRs over assumptions for architecture decisions.
- Prefer active source code and UI primitives over missing or one-off design artifacts for implemented design behavior.
- Prefer tests, validation profiles, package scripts, CI workflow files, and local gate scripts over undocumented testing assumptions.
- Prefer deployment and release workflow configuration over old deployment notes.
- Keep contradictory claims visible; do not merge or silently resolve them.
- Generated summaries, planning reports, memory, and domain files are routing or synthesis artifacts. They do not override canonical source docs, source code, tests, governance, or active epic workspaces.
- If no authoritative source exists, the resolver marks source-of-truth as missing with `TBD`.

Machine-readable companion: `.ai/brain/domains/source_of_truth_resolver.json`.

## Domain Resolver Report

### Product

| Field | Decision |
| --- | --- |
| Primary source-of-truth | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md`; source code for shipped behavior in `src/screens/`, `src/domain/recommendations/`, and `app/`. |
| Secondary sources | `docs/product/PRD.md`; `docs/product/USER_STORIES.md`; `README.md`; `docs/data/SCORING_MODEL.md`; `src/domain/recommendations/*.test.ts`; `.ai/brain/domains/product/source_map.json`. |
| Informal sources | `project-context/PRODUCT_BRIEF.md`; `docs/product/PRODUCT_CHECKPOINT_2.md`; `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`; AI Brain memory. |
| Rejected/deprecated sources | Generated summaries without source checks; backlog candidates as committed scope; `project-context/PRODUCT_BRIEF.md` where it exceeds approved MVP scope. |
| Conflicts | Broader provider/user-observation scope remains advisory in `project-context/PRODUCT_BRIEF.md`. Manual location and reason-chip scope were reconciled in `docs/product/PRODUCT_DECISIONS.md` v2 and `docs/product/MVP_SCOPE.md`; current shipped MVP uses fixed/default Rzeszow behavior and approved simple reason chips only. |
| Unresolved questions | Controlled user-test result summary is missing; GitHub issue/task descriptions are not available in the checkout. |
| Confidence score | High, `0.90`. |
| Cleanup recommendation | Keep product checkpoint/backlog files clearly labeled advisory until promoted into `PRODUCT_DECISIONS.md`; add user-test result summary after controlled tests. |

### UX

| Field | Decision |
| --- | --- |
| Primary source-of-truth | Current shipped flows and copy in `app/` and `src/screens/`; accepted user flow intent in `docs/product/USER_STORIES.md`; manual flow checks in `docs/testing/MANUAL_SMOKE_CHECKLIST.md`. |
| Secondary sources | `docs/testing/USER_TESTING_PLAN.md`; `docs/testing/USER_TEST_FEEDBACK_TEMPLATE.md`; `docs/product/MVP_SCOPE.md`; `.ai/brain/domains/ux/source_map.json`. |
| Informal sources | `project-context/PRODUCT_BRIEF.md`; product checkpoint notes; AI Brain memory. |
| Rejected/deprecated sources | Feedback template as evidence of results; generated summaries as evidence of actual UX behavior. |
| Conflicts | No current UX result evidence exists; source code defines shipped behavior while testing plan only defines intended research. |
| Unresolved questions | Controlled usability results are missing; accessibility observations are not captured as a dedicated result artifact. |
| Confidence score | Medium-high, `0.82`. |
| Cleanup recommendation | Add a controlled user-test results summary and accessibility observation record before promoting UX research claims above current implementation. |

### Design

| Field | Decision |
| --- | --- |
| Primary source-of-truth | `docs/design/MINIMAL_DESIGN_AUTHORITY.md` plus current implemented UI primitives in `src/ui/`, screen-level styling in `src/screens/`, route-shell styling in `app/_layout.tsx`, and release/brand asset configuration in `app.json` plus referenced files in `assets/`. |
| Secondary sources | `.ai/brain/domains/ux/screen_state_map.md` for behavior/component context; `.ai/brain/domains/ux/accessibility_audit.md` for accessibility visual-gap routing; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` for validation expectations; `docs/product/MVP_SCOPE.md` for Product scope constraints; `.ai/brain/domains/design/source_map.json` for Design source routing. |
| Informal sources | Design-domain summaries, token/component/mismatch maps, and open questions until reviewed; product/UX docs that imply visual constraints beyond their owning domain. |
| Rejected/deprecated sources | Missing design-system assumptions; one-off generated summaries; any visual claims not backed by source code or a reviewed design artifact. |
| Conflicts | Minimal current Design authority now exists, but a full design system, formal token taxonomy, Storybook-equivalent component spec, screenshot baseline, contrast report, focus evidence, touch-target evidence, native visual evidence, formal brand approval, and visual QA source remain missing for broader readiness claims. |
| Unresolved questions | Full design-system/tokens/visual QA baseline is missing; design mockups or research artifacts are missing; contrast/focus/touch-target/native visual evidence is missing; formal brand approval and native/web rendering evidence for release assets are missing. |
| Confidence score | Medium-high, `0.82`. |
| Cleanup recommendation | Use `docs/design/MINIMAL_DESIGN_AUTHORITY.md` as current MVP Design authority; create a full design-system source, token taxonomy, component spec, and visual/accessibility evidence before broader Design readiness claims. |

### Architecture

| Field | Decision |
| --- | --- |
| Primary source-of-truth | ADRs in `docs/architecture/ADR-*.md` for architectural decisions; `docs/architecture/ARCHITECTURE.md` for current-vs-future architecture separation; `package.json`, `app/`, and `src/` for exact current shipped architecture. |
| Secondary sources | `docs/data/*.md` for future data architecture and scoring constraints; `knowledge-base/architecture.md`; `.ai/brain/domains/architecture/source_map.json`. |
| Informal sources | `project-context/TECH_STACK.md`; planning reports; AI Brain memory. |
| Rejected/deprecated sources | Proposed-stack language in `project-context/TECH_STACK.md` as current truth; future backend/API/database sections as shipped architecture. |
| Conflicts | `project-context/TECH_STACK.md` still frames Expo as proposed while implementation and ADRs establish Expo React Native as current. Future API/database/provider services remain planning guidance and are explicitly separated from current shipped local deterministic code in `docs/architecture/ARCHITECTURE.md`. |
| Unresolved questions | Backend/API contract and database implementation docs for shipped code are missing because no backend/API/database is currently shipped. |
| Confidence score | High, `0.88`. |
| Cleanup recommendation | Keep current-vs-future architecture separation current when backend/API/database/provider/auth work is approved; update `project-context/TECH_STACK.md` to historical/supporting status. |

### Development

| Field | Decision |
| --- | --- |
| Primary source-of-truth | `package.json`; `app/`; `src/domain/recommendations/`; `src/screens/`; `src/ui/`; root scripts in `scripts/`. |
| Secondary sources | `docs/IMPLEMENTATION_BASELINE.md`; `docs/CODEX_PIPELINE_SETUP.md`; `.agents/skills/`; `.codex/`; `.ai/brain/domains/development/source_map.json`. |
| Informal sources | AI Brain planning reports, memory, and generated domain summaries. |
| Rejected/deprecated sources | Setup docs when they conflict with executable scripts or current package scripts; generated summaries as implementation truth. |
| Conflicts | Setup and planning docs can lag installed scripts and source code; source code and executable scripts win for current behavior. |
| Unresolved questions | GitHub issue/task details are not available locally; future backend/API implementation contracts are missing. |
| Confidence score | High, `0.92`. |
| Cleanup recommendation | Keep implementation baseline docs synchronized after source or script changes; treat `.agents/skills/` as local workflow support, not product implementation authority. |

### Testing

| Field | Decision |
| --- | --- |
| Primary source-of-truth | `package.json`; `vitest.config.ts`; `src/**/*.test.ts`; `scripts/diff-gate.sh`; `scripts/verify-local.sh`; `.github/workflows/*.yml`; `.ai/brain/governance/validation-profiles.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md`. |
| Secondary sources | `docs/VERIFY_MATRIX.md`; `.ai/brain/knowledge/testing-map.md`; `project-context/TEST_STRATEGY.md`; `.ai/brain/domains/testing/source_map.json`; cross-domain Product, UX, Design, Architecture, Development, Operations, and Business artifacts for gap routing only. |
| Informal sources | User-testing plan and feedback template until result evidence exists; AI Brain memory. |
| Rejected/deprecated sources | Generic test-strategy assumptions for auth/API paths beyond current MVP; template files as completed evidence. |
| Conflicts | `project-context/TEST_STRATEGY.md` includes broad/generic paths that exceed current MVP; executable tests, Vitest config, package scripts, local gates, manual smoke requirements, and workflow definitions define current required checks and gaps. |
| Unresolved questions | Completed manual smoke evidence, automated browser/native E2E, component/widget tests, accessibility execution evidence, visual regression/screenshot baseline, backend/API contract tests, persistence/migration tests, performance thresholds, controlled user-test results, and native iOS/Android production build validation path are missing or `TBD`. |
| Confidence score | High, `0.90`. |
| Cleanup recommendation | Keep validation profiles aligned with `scripts/diff-gate.sh` and package scripts; add native/EAS validation guidance when production mobile release path exists. |

### Operations

| Field | Decision |
| --- | --- |
| Primary source-of-truth | `docs/epic-branch-policy.md`; `docs/local-phase-certification.md`; `AGENTS.md`; `README.md`; `package.json`; `app.json`; `.github/workflows/*.yml`; `scripts/verify-local.sh`; `scripts/diff-gate.sh`; `scripts/check-phase-certificate.sh`; `scripts/install-hooks.sh`; `.ai/brain/governance/security-preflight.md`; `.ai/brain/governance/automation-activation-validation.md`; `.ai/brain/governance/validation-profiles.md`. |
| Secondary sources | `docs/GITHUB_SETUP.md`; `docs/CODEX_PIPELINE_SETUP.md`; `.codex/automations/README.md`; `.ai/brain/domains/operations/source_map.json`; `.ai/brain/domains/operations/environment_map.md`; `.ai/brain/domains/operations/deployment_runbook.md`; `.ai/brain/domains/operations/observability_map.md`; `.ai/brain/domains/operations/operational_risk_report.md`. |
| Informal sources | Local Codex config and automation templates unless promoted by governance. |
| Rejected/deprecated sources | Local workflow notes as proof of remote branch protection; generated summaries as release authority. |
| Conflicts | Local workflow files define remote checks, but local files do not prove GitHub branch protection is enabled remotely. Production deployment/hosting configuration, monitoring, alerting, health checks, production access-control/secrets handling, backup/restore policy, and native production release configuration are missing beyond local scripts, GitHub workflows, Expo app config, and local web export. |
| Unresolved questions | Native production release path, production deployment/hosting configuration, production monitoring/logging/alerting provider, production access-control and secrets-management configuration, alert/incident owner, remote branch protection state, backup/restore policy for future persistent data, and scheduled automation ownership are missing or `TBD`. |
| Confidence score | Medium-high, `0.86`. |
| Cleanup recommendation | Record remote branch protection evidence when available; add production hosting/EAS release runbooks, monitoring/alerting/incident ownership, production access-control/secrets handling, and backup/restore policy before final production release readiness claims. |

### Business

| Field | Decision |
| --- | --- |
| Primary source-of-truth | `docs/product/MONETIZATION_PLAN.md` for monetization hypotheses and MVP non-monetization stance; `docs/product/PRODUCT_DECISIONS.md` for MVP product constraints; `docs/product/PRD.md` for success metrics and rationale. |
| Secondary sources | `project-context/PRODUCT_BRIEF.md`; `docs/testing/USER_TESTING_PLAN.md`; `.ai/brain/domains/business/source_map.json`. |
| Informal sources | Roadmap and product checkpoint notes; AI Brain memory. |
| Rejected/deprecated sources | Monetization hypotheses as validated business facts; roadmap items as committed scope; generated summaries as evidence of market validation. |
| Conflicts | Monetization ideas are future hypotheses while MVP scope explicitly excludes subscriptions, premium, paywalls, and recommendation/search limits. |
| Unresolved questions | Business metrics, monetization validation, and actual user-test results are missing. |
| Confidence score | Medium, `0.62`. |
| Cleanup recommendation | Keep business domain in `needs-review` until user-test or metrics evidence exists; add validated metrics/result artifacts before promoting hypotheses. |

## Cross-Domain Resolver Notes

| Issue | Domains | Resolution |
| --- | --- | --- |
| Proposed stack vs implemented stack | Architecture, Development, Operations | Source code, `package.json`, and ADRs win for current implementation; proposed context remains historical/supporting. |
| Future backend/API/database vs local MVP | Product, Architecture, Development, Testing, Operations | Current source code and tests win for shipped behavior; `docs/architecture/ARCHITECTURE.md` now labels future docs as target architecture until implemented. |
| Broader product brief vs MVP scope | Product, UX, Business | `PRODUCT_DECISIONS.md`, `MVP_SCOPE.md`, and current implementation win for current scope. |
| Missing design system | Design, UX, Development, Testing | `src/ui/` and `src/screens/` define current implemented design behavior; full design system remains `TBD`. |
| Missing user-test/business evidence | Product, UX, Testing, Business | User-test and metrics claims remain `TBD` until result artifacts exist. |

## Acceptance Check

- Every domain has either a source-of-truth decision or an explicit missing authoritative source.
- Conflicts are listed instead of merged.
- Deprecated, informal, and generated sources are separated from valid sources.
- Confidence scores are assigned for all eight domains.
