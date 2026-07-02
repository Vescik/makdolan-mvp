# Epic 2 Clean-Pass Decisions

Metadata:

| Field | Value |
| --- | --- |
| Epic ID | `epic-2` |
| Branch | `epic/epic-2` |
| Status | `active` |
| Created | 2026-07-02 |
| Last reviewed | 2026-07-02 |

## Owner Decisions Received

| Topic | Owner input | Clean-pass handling | Status |
| --- | --- | --- | --- |
| MVP location scope | "Only rzeszow is now fine for mvp." | Fixed/default Rzeszow is accepted as current MVP scope. Manual location input, multi-city behavior, distance, and provider discovery remain future scope unless separately approved. | Resolved for current MVP clean-pass scope. |
| Controlled user-test results | "on mvp stage user-test is not needed." | Completed controlled user-test results are not required for current MVP clean-pass scope. User-testing plans and result templates remain future validation inputs. | Resolved for current MVP clean-pass scope. |
| Ownership model | "role owners are fine." | Role-only owners are accepted for current Epic 2 domain artifacts. Named owners remain recommended before public launch, incident operations, KPI accountability, or formal release readiness claims. | Resolved for current Epic 2 clean-pass scope. |
| Browser/component/accessibility tooling | "not needed for now but you can mark it as something for later." | No new browser, rendered-component, visual regression, or accessibility execution tooling is required now. Dependency-free static smoke checks remain current local evidence; richer interactive tooling is future scope. | Resolved for current MVP clean-pass scope. |
| Public/production readiness | "yes add for future." | Launch-level operations evidence is future scope for Epic 2. Hosted preview/staging/production, deployment and rollback, monitoring/alerts, incident ownership, secrets/access, backup/restore, support/compliance, and native app release paths must not block the current knowledge-domain clean pass. | Resolved for current MVP clean-pass scope; future launch-readiness guardrail. |
| Product success thresholds and Business KPI evidence | "for future." | Numeric Product success thresholds, Business KPI formulas, target values, data sources, and baselines are future scope for Epic 2. They must not block the current knowledge-domain clean pass, but remain required before measured Product, Business, public-readiness, or launch claims. | Resolved for current MVP clean-pass scope; future measurement-readiness guardrail. |
| Safe reason chips owner approval | "no needed owner approval." | No additional owner approval is required beyond current Product docs. Product Decisions v2 remains the source of truth for up to 3 safe reason chips. | Resolved for current MVP clean-pass scope. |

## Source-Resolved Decisions

| Topic | Source evidence | Clean-pass handling | Status |
| --- | --- | --- | --- |
| Safe reason chips | `docs/product/PRODUCT_DECISIONS.md` v2 is `Approved` and explicitly allows up to 3 simple reason chips that do not expose internal scoring or source metadata. `docs/product/USER_STORIES.md`, `src/domain/recommendations/reasonChips.ts`, `src/domain/recommendations/reasonChips.test.ts`, and `src/domain/recommendations/scoring.test.ts` align with that limit and hidden-field rule. | Safe reason chips are resolved for current MVP clean-pass scope as source-backed Product behavior. Future explanation expansion remains blocked until Product approves new scope. | Resolved for current MVP clean-pass scope. |

## Clean-Pass Result

All owner decisions needed for current Epic 2 MVP knowledge-domain clean pass are resolved. Public/production readiness and Product/Business measurement evidence are future-scope guardrails, not current clean-pass blockers.

## Non-Goals For Current Clean Pass

- Do not claim public launch readiness without production hosting, deployment, rollback, monitoring, secrets/access, support, compliance, and native release evidence.
- Do not claim measured Product or Business success without approved thresholds, KPI formulas, target values, baselines, and data sources.
- Do not claim accessibility compliance or visual-regression coverage from static source checks alone.
- Do not require new browser/component/accessibility dependencies during the current MVP clean-pass remediation.
