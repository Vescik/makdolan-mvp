# UX Dependency Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux-dependency-map` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Maps UX dependencies, downstream impacts, and validation routing. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Impact | Validation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product defines MVP scope, target users, out-of-scope features, result-card restrictions, and unresolved decisions. | UX cannot approve new flows or feature behavior by itself. | Check Product decisions before UX implementation. | `docs/product/MVP_SCOPE.md`, `.ai/brain/domains/product/decisions.md` | High | Current |
| Upstream | Product | Manual/default location remains unresolved against fixed Rzeszow behavior. | Location UX must stay Rzeszow-framed and must not imply broader market behavior. | Require Product decision before manual location changes. | `.ai/brain/domains/product/decisions.md`, `.ai/brain/domains/contradiction_report.md` | Medium | Review soon |
| Upstream | Design | Design owns visual system, typography, spacing, colors, and component styling conventions. | UX may identify accessibility or interaction needs but should not define visual design tokens. | Inspect Design domain for visual changes. | `src/ui/`, `.ai/brain/domains/design/` | Medium | Review soon |
| Upstream | Development | Implementation in `app/` and `src/screens/` is the current source for shipped UX behavior. | UX domain must reflect shipped routes, states, and interactions. | Inspect screens before using UX claims. | `app/`, `src/screens/` | High | Current |
| Downstream | Testing | Testing validates budget flow, preference selection, cards, details, hidden fields, empty states, responsive behavior, and native smoke. | UX changes require smoke/test updates. | Run UI/screens validation profile and manual smoke where applicable. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/screens/budgetValidation.test.ts` | High | Current |
| Downstream | Operations | Operations controls broader testing, release readiness, certificates, and publication gates. | UX readiness claims affect test/release gates. | Do not publish without phase certificate and applicable validation evidence. | `docs/epic-branch-policy.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| Downstream | Business | Business and Product need user-test evidence before broader market or success claims. | UX test outcomes may affect market, monetization, and roadmap decisions. | Keep success thresholds and public-readiness claims `TBD` until evidence exists. | `docs/product/PRD.md`, `.ai/brain/domains/product/decisions.md` | Medium | Current |
| Bidirectional | Architecture | Future remote data, provider boundary, persistence, auth, or analytics would create new UX loading/error/privacy states. | Architecture changes can force UX state expansion. | Require impact analysis before architecture-backed UX changes. | `docs/architecture/ARCHITECTURE.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Review soon |

## Dependency Rule

When UX behavior changes, update at least Product, Testing, and Development dependency evidence. Escalate to Design when visual presentation changes and to Operations/Business when testing or public-readiness claims change.
