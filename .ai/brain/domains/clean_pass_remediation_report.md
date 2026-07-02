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

## Owner Decisions Received

| Topic | Owner input | Clean-pass impact | Status |
| --- | --- | --- | --- |
| MVP location scope | "Only rzeszow is now fine for mvp." | Fixed/default Rzeszow is accepted as current MVP scope. Manual location input, multi-city behavior, distance, and provider discovery remain future scope unless separately approved. | Resolved for current MVP clean-pass scope. |
| Controlled user-test results | "on mvp stage user-test is not needed." | Completed controlled user-test results are not required for current MVP clean-pass scope. User-testing plans and result templates remain future validation inputs. | Resolved for current MVP clean-pass scope. |
| Ownership model | "role owners are fine." | Role-only owners are accepted for current Epic 2 domain artifacts. Named owners remain recommended before public launch, incident operations, KPI accountability, or formal release readiness claims. | Resolved for current Epic 2 clean-pass scope. |
| Browser/component/accessibility tooling | "not needed for now but you can mark it as something for later." | New browser, rendered-component, visual regression, or accessibility execution tooling is not required now. Static dependency-free smoke checks remain current local evidence; richer tooling is future scope. | Resolved for current MVP clean-pass scope. |

Decision record: `docs/epics/epic-2/CLEAN_PASS_DECISIONS.md`.

## Source-Resolved Decisions

| Area | Resolution | Evidence |
| --- | --- | --- |
| Safe reason chips | Approved Product Decisions v2 explicitly permits up to 3 simple reason chips when they do not expose internal scoring or source metadata. Future explanation expansion remains blocked until Product approves new scope. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/USER_STORIES.md`; `src/domain/recommendations/reasonChips.ts`; `src/domain/recommendations/reasonChips.test.ts`; `src/domain/recommendations/scoring.test.ts` |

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
| Public/production readiness scope | The owner asked for clarification, but has not yet decided whether clean pass must prove launch readiness. This affects hosting, deployment, rollback, observability, incident response, secrets/access, backup/restore, support/compliance, and native release evidence. | Approve public/production readiness as future scope for MVP clean pass, or provide the missing launch-readiness evidence. |
| Numeric Product success thresholds | PRD metric signals exist, user testing is deferred for MVP, but no pass/fail thresholds or public-readiness thresholds are approved. | Provide thresholds for success, public readiness, and release-readiness claims, or approve deferral from clean-pass scope. |
| Business KPI formulas, targets, data sources, and baselines | Business artifacts intentionally mark formulas, targets, baselines, and data sources as `TBD`; role-only owners are now accepted. | Provide KPI formulas, target values, data sources, and baselines, or approve measurement evidence as future scope for MVP clean pass. |

## Owner Questions

1. Should public/production readiness be future scope for Epic 2 MVP clean pass? Recommended answer: yes, because Epic 2 is a knowledge-domain/artifact epic, not a launch-readiness certification.
2. Should numeric Product success thresholds and Business KPI formulas, target values, data sources, and baselines be future scope for MVP clean pass? Recommended answer: yes, unless measurement readiness is required now.

## Next Action

Do not change the domain quality verdict to unconditional pass until the remaining owner questions are resolved and the affected domain artifacts, contradiction report, knowledge gap report, quality report, Epic 3 handoff, validation evidence, and phase certificate are refreshed.
