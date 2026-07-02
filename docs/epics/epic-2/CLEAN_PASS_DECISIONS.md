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

## Source-Resolved Decisions

| Topic | Source evidence | Clean-pass handling | Status |
| --- | --- | --- | --- |
| Safe reason chips | `docs/product/PRODUCT_DECISIONS.md` v2 is `Approved` and explicitly allows up to 3 simple reason chips that do not expose internal scoring or source metadata. `docs/product/USER_STORIES.md`, `src/domain/recommendations/reasonChips.ts`, `src/domain/recommendations/reasonChips.test.ts`, and `src/domain/recommendations/scoring.test.ts` align with that limit and hidden-field rule. | Safe reason chips are resolved for current MVP clean-pass scope as source-backed Product behavior. Future explanation expansion remains blocked until Product approves new scope. | Resolved for current MVP clean-pass scope. |

## Pending Decisions

| Topic | Why it remains pending | Recommended default |
| --- | --- | --- |
| Public/production readiness | The owner asked what this means, but has not yet decided whether production hosting, deployment, rollback, observability, incident response, secrets/access, backup/restore, support/compliance, and native release paths are required for Epic 2 clean pass. | Treat public/production readiness as future scope for MVP knowledge-domain clean pass unless the owner explicitly requires launch readiness now. |
| Product success thresholds and Business KPI evidence | User-test results were deferred, but numeric Product success thresholds, KPI formulas, target values, data sources, and baselines were not explicitly approved or deferred. | Treat numeric thresholds and KPI measurement evidence as future scope for MVP knowledge-domain clean pass unless the owner wants measurement readiness now. |

## Non-Goals For Current Clean Pass

- Do not claim public launch readiness without production hosting, deployment, rollback, monitoring, secrets/access, support, compliance, and native release evidence.
- Do not claim measured Product or Business success without approved thresholds, KPI formulas, target values, baselines, and data sources.
- Do not claim accessibility compliance or visual-regression coverage from static source checks alone.
- Do not require new browser/component/accessibility dependencies during the current MVP clean-pass remediation.
