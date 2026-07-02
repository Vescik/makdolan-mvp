# Epic 2 Clean-Pass Remediation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-clean-pass-remediation-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Tracks work needed to convert Epic 2 Knowledge Domains from conditional readiness to clean pass readiness. |
| domain | Knowledge domains |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Current Verdict

Epic 2 Phase 01 remains locally certified for publication, but the domain quality layer is not yet a clean pass. The current clean-pass work has reduced local documentation contradictions, but external or owner-supplied evidence is still required before `PASS_WITH_DOWNSTREAM_BLOCKERS` can become an unconditional pass.

## Locally Remediated

| Area | Previous blocker | Remediation | Evidence |
| --- | --- | --- | --- |
| Product location scope | Manual/default location conflicted with shipped fixed Rzeszow behavior. | Product decisions, MVP scope, and user stories now state the current MVP uses fixed/default Rzeszow test-market behavior and defers manual location or multi-city behavior. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md`; `docs/product/USER_STORIES.md`; `src/screens/HomeBudgetScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx` |
| Product reason chips | Product decision authority omitted reason chips while shipped implementation included safe reason chips. | Product decisions and user stories now approve up to 3 simple reason chips when they do not expose scoring, confidence, distance, source, or price-observation metadata. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/USER_STORIES.md`; `src/domain/recommendations/reasonChips.ts`; `src/domain/recommendations/reasonChips.test.ts`; `src/screens/RecommendationResultsScreen.tsx` |
| Architecture current/future separation | Future backend/API/database/provider/auth architecture could be mistaken for shipped capability. | Architecture overview now separates current shipped local Expo app architecture from future target architecture and states that backend/API/database/provider/auth/queue/event systems are not shipped. | `docs/architecture/ARCHITECTURE.md`; `package.json`; `app/`; `src/domain/recommendations/`; `src/screens/`; `src/ui/` |
| Current MVP design authority | No current Design authority source distinguished implemented values from formal design-system claims. | Added a minimal Design authority source for current MVP visual behavior, while preserving non-claims for full token system, visual regression, and accessibility compliance. | `docs/design/MINIMAL_DESIGN_AUTHORITY.md`; `src/ui/`; `src/screens/`; `app/_layout.tsx`; `app.json`; `assets/` |
| Local command validation evidence | Clean-pass remediation lacked a durable local command evidence artifact. | Added a dated local validation results artifact covering JSON/source structure checks, AI Brain smoke checks, index, health, diff gate, and the explicitly unproven areas. | `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md`; `npm run brain:smoke`; `npm run brain:index`; `npm run brain:health`; `bash scripts/diff-gate.sh` |
| Web export smoke evidence | Web export shell and route entrypoints were not checked by a repeatable local command. | Added dependency-free `npm run smoke:web-export` and wired it into `bash scripts/diff-gate.sh` after `build:web`. | `scripts/smoke-web-export.mjs`; `package.json`; `scripts/diff-gate.sh`; `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md` |
| Static accessibility source evidence | Accessibility evidence was requirements-only and not checked by a repeatable local command. | Added dependency-free `npm run smoke:a11y-static` and wired it into `bash scripts/diff-gate.sh` after web export smoke. | `scripts/smoke-accessibility-static.mjs`; `package.json`; `scripts/diff-gate.sh`; `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md` |

## Still Blocking Clean Pass

| Blocker | Why it cannot be closed from current repo evidence | Needed from owner or external evidence |
| --- | --- | --- |
| Controlled user-test results | The repository has a user-testing plan and template, but no completed result summary. | Provide controlled user-test results or approve a documented decision that clean pass does not require user-test evidence yet. |
| Numeric Product success thresholds | PRD metric signals exist, but no pass/fail thresholds or public-readiness thresholds are approved. | Provide thresholds for success, public readiness, and release-readiness claims, or approve deferral from clean-pass scope. |
| Business KPI formulas, targets, data sources, baselines, and owners | Business artifacts intentionally mark these as `TBD`; no analytics or owner source exists locally. | Provide KPI formulas, target values, data sources, baselines, and owner roles/names. |
| Named or approved role-only owners | Business, Operations, Design, and support owners are mostly role-only. | Approve role-only ownership as sufficient for clean pass or provide named owners/decision makers. |
| Production/preview/staging hosting and deployment evidence | No hosting provider, deployment target, staging/production URLs, or production deployment runbook exists. | Provide deployment/hosting evidence or approve production readiness as out of scope for clean pass. |
| Runtime observability, alerting, health checks, incident ownership | CI/local validation exists, but no runtime monitoring provider, alert destination, dashboard, health endpoint, uptime check, or incident owner exists. | Provide observability/incident evidence or approve out-of-scope status for clean pass. |
| Secrets/access, backup/restore, compliance/support readiness | No production secrets/access model, backup/restore process, compliance review, support model, or provider-terms review exists. | Provide policies/reviews or approve these as future work that should not block clean pass. |
| Native production release path | Expo app config exists, but no EAS/native production build/release path or store evidence exists. | Provide native release plan/config evidence or approve native production readiness as out of scope for clean pass. |
| Interactive accessibility and visual execution evidence | Static source-level accessibility and contrast smoke exists, but no keyboard/focus/screen-reader/native visual execution evidence exists. | Approve an interactive/manual accessibility evidence scope or provide completed evidence. |
| Interactive browser route/component/E2E evidence | Unit tests, web export, and static web export smoke pass, but no interactive browser route-flow E2E, rendered component tests, or completed manual smoke artifact exists. | Approve dependency/tooling additions or accept a manual smoke report as sufficient for clean pass. |

## Owner Questions

1. Should clean pass require public/production readiness, or should production hosting, observability, incident response, secrets/access, backup/restore, support, compliance, and native release remain explicit future-scope non-blockers?
2. Do you approve the current MVP Product decisions: fixed/default Rzeszow only, no manual location input, and up to 3 safe reason chips on result cards?
3. Can you provide controlled user-test results and Product success thresholds, or should clean pass explicitly defer these until after controlled testing?
4. Are role-only owners sufficient for clean pass, or should the domain artifacts require named owners for Product, Business, Operations, Design, Testing, support, incidents, and KPIs?
5. Should I add local browser/component/accessibility tooling to create stronger evidence, or should I avoid dependency/tooling changes and use documented manual smoke evidence only?

## Next Action

Do not change the domain quality verdict to unconditional pass until the owner questions are resolved and the affected domain artifacts, contradiction report, knowledge gap report, quality report, Epic 3 handoff, validation evidence, and phase certificate are refreshed.
