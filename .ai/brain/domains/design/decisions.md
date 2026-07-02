# Design Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-decision-log` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Lists sourced Design decisions, inferred implementation decisions, deferred decisions, and affected domains. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Decision Table

| Decision ID | Decision title | Status | Summary | Date | Decision maker | Reason | Alternatives considered | Affected components | Affected domains | Consequences | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `DESIGN-DEC-001` | Existing shared primitives are the current UI baseline | active | Current UI work should inspect and preserve `AppShell`, `Button`, and `ScreenText` before introducing new visual abstractions. | TBD | TBD | Shipped implementation uses these primitives across screens. | TBD | `AppShell`, `Button`, `Title`, `Subtitle`, `BodyText`, `Label` | UX, Development, Testing | Encourages reuse, but does not define a full design system. | `src/ui/`, `src/screens/` | High | Current |
| `DESIGN-DEC-002` | Screen-local styles remain implementation evidence | active | Text input, panels, chips, cards, reason chips, and tags are documented as screen-level patterns, not formal component specs. | TBD | TBD | These patterns are implemented in screen-local StyleSheet objects. | TBD | Budget input, market panel, preference chip, result card, empty-state panel, detail panel, reason chip, tag chip | UX, Development, Testing | Agents can map current visuals without inventing shared components. | `src/screens/` | High | Current |
| `DESIGN-DEC-003` | Formal design tokens are deferred | deferred | Hardcoded values may be captured as implemented token candidates, but formal token status remains TBD. | 2026-06-29 | Design system owner role | No token file or design-system source was found. | Treat code values as approved tokens was rejected. | Colors, typography, spacing, radius, borders, motion, breakpoints | Development, Testing, UX | Prevents false certainty and keeps token creation as a future design decision. | Repo inspection; `src/ui/`; `src/screens/` | High | Current |
| `DESIGN-DEC-004` | Visual readiness requires validation evidence | active | Do not claim contrast, focus, responsive, screenshot, touch-target, or native visual readiness until Testing evidence exists. | 2026-06-29 | Design system owner role; Testing lead role | UX accessibility audit and manual smoke checklist identify missing evidence. | Claim readiness from source inspection alone was rejected. | All visual components and screens | UX, Testing, Development, Operations | Keeps readiness claims blocked until smoke/contrast/native evidence is recorded. | `.ai/brain/domains/ux/accessibility_audit.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `DESIGN-DEC-005` | Product scope constrains recommendation card/details presentation | active | Design must not expose internal scoring/source fields or expand visible recommendation content without Product approval. | TBD | Product owner role | Product docs define MVP-visible boundaries and hidden internal fields. | TBD | Result card, detail panels, reason chips, tag chips | Product, UX, Development, Testing | Visual iteration must preserve product-approved visible information. | `docs/product/MVP_SCOPE.md`; `docs/product/PRODUCT_DECISIONS.md`; `src/screens/RecommendationResultsScreen.tsx` | High | Current |

## Decisions Missing Rationale

| Decision ID | Missing rationale | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `DESIGN-DEC-001` | Original rationale, date, and decision maker for shared primitive creation are not documented. | `src/ui/` | High | Current |
| `DESIGN-DEC-002` | Original rationale for keeping chips/cards/panels screen-local is not documented. | `src/screens/` | High | Current |
| `DESIGN-DEC-005` | Product rationale exists at scope level, but detailed visual rationale for card/detail composition is incomplete. | `docs/product/MVP_SCOPE.md`; `src/screens/` | Medium | Current |

## Decisions Contradicted By Implementation

| Decision ID | Contradiction | Handling | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| TBD | No direct Design decision contradiction was found because formal design decisions are mostly missing. | Keep missing design-system authority explicit rather than inferring a contradiction. | Repo inspection | Medium | Current |

## Cross-Domain Impact List

| Decision ID | Domain | Impact |
| --- | --- | --- |
| `DESIGN-DEC-001` | Development | UI primitive changes affect multiple screens and require app validation. |
| `DESIGN-DEC-002` | Testing | Screen-local visual states need explicit responsive/accessibility smoke coverage. |
| `DESIGN-DEC-003` | Development | Future tokens may require code refactors from hardcoded values. |
| `DESIGN-DEC-004` | Operations | Publication/release readiness cannot rely on unvalidated visual claims. |
| `DESIGN-DEC-005` | Product | Product approval is required before visible recommendation scope changes. |
