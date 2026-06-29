# Design Dependency Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-dependency-map` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Maps Design dependencies, ownership boundaries, downstream impacts, and validation routing. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Dependency Table

| Direction | Domain | Dependency | Design responsibility | Impact | Validation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Upstream | Product | Product owns MVP scope, visible result-card/detail fields, hidden internal fields, and approved future scope. | Keep visual presentation inside Product boundaries. | Visual changes can accidentally expand product scope. | Inspect Product docs before result-card/detail visual changes. | `docs/product/MVP_SCOPE.md`; `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| Upstream | UX | UX owns user flows, screen behavior, states, accessibility expectations, and usability gaps. | Express visual states and component patterns without overriding behavior. | Missing UX states can create incomplete Design component states. | Inspect UX screen-state map and accessibility audit. | `.ai/brain/domains/ux/screen_state_map.md`; `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| Downstream | Development | Development owns code implementation in `src/ui`, `src/screens`, and `app/_layout.tsx`. | Provide source-aware visual constraints and component/token maps. | Shared primitive/token changes can affect all screens. | Run source validation for any app-code change. | `src/ui/`; `src/screens/`; `app/_layout.tsx` | High | Current |
| Downstream | Testing | Testing owns smoke evidence, contrast checks, responsive checks, touch-target checks, native checks, and release validation evidence. | State Design validation requirements and block readiness claims without evidence. | Visual readiness and accessibility claims depend on Testing results. | Use manual smoke checklist, AI Brain health, and full local gate as applicable. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `.ai/brain/domains/testing/` | High | Current |
| Downstream | Operations | Operations owns publication, phase certification, release gates, and remote protection policy. | Ensure Design readiness evidence is not overstated in release/certification contexts. | Missing Design evidence can block publication or release readiness claims. | Phase certificate must include validation evidence before push/PR. | `docs/epic-branch-policy.md`; `docs/local-phase-certification.md` | High | Current |
| Peer | Architecture | Architecture owns route stack, platform, and current/future system boundaries. | Keep visual assumptions compatible with Expo React Native Web and native targets. | Layout or platform changes can alter visual validation needs. | Inspect architecture/development domains before navigation/platform changes. | `app/_layout.tsx`; `package.json`; `.ai/brain/domains/architecture/` | Medium | Current |

## Dependency Notes

- Design can summarize Product, UX, Development, Testing, Operations, and Architecture evidence, but cannot override those domains.
- Component maps should use UX screen-state IDs when mapping behavior and source-code paths when mapping implementation.
- Testing evidence is required before claims of visual readiness, contrast readiness, focus readiness, or native readiness.
- Formal design-system adoption would require updates to Development, Testing, UX, and this domain.
