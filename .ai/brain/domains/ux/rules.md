# UX Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux-rules` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Defines UX rules, stop conditions, and validation expectations for agents. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Rule ID | Rule | Enforcement | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `UX-RULE-001` | Preserve the budget-first flow unless a newer Product decision approves a different primary journey. | required | `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| `UX-RULE-002` | Keep preferences optional and limited to the approved simple tag vocabulary unless Product changes scope. | required | `docs/product/USER_STORIES.md`, `src/domain/recommendations/tagLabels.ts` | High | Current |
| `UX-RULE-003` | Do not expose distance, raw score, confidence, source, `sourceUrl`, `lastVerifiedAt`, scoring breakdown, or price observation metadata in MVP cards/details. | required | `docs/product/MVP_SCOPE.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `UX-RULE-004` | Treat reason chips as safe UX labels only; do not convert them into scoring explanations. | required | `docs/product/PRODUCT_CHECKPOINT_2.md`, `src/domain/recommendations/reasonChips.test.ts` | Medium | Current |
| `UX-RULE-005` | Mark loading states as not applicable when behavior is local and synchronous; add loading/error states before introducing remote data. | required | `src/screens/`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| `UX-RULE-006` | User-test findings must be sourced before UX backlog candidates become committed scope. | required | `docs/testing/USER_TESTING_PLAN.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | High | Current |
| `UX-RULE-007` | Accessibility claims require implementation evidence and should be downgraded when no screen-reader, keyboard, focus, or native smoke evidence exists. | required | `src/screens/`, `src/ui/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon |
| `UX-RULE-008` | UX visual rules belong to Design unless they affect interaction behavior, accessibility, recovery, or screen state. | required | `MIP-E2-UX-001`, `.ai/brain/domains/design/` | Medium | Current |
| `UX-RULE-009` | Any UX implementation change must update Product dependencies, Testing implications, manual smoke expectations, and this domain if behavior changes. | required | `.ai/brain/domains/product/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `UX-A11Y-RULE-001` | Do not claim accessibility compliance or readiness without recorded assistive-technology, keyboard/focus, contrast, touch-target, and native evidence appropriate to the claim. | required | `.ai/brain/domains/ux/accessibility_audit.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `UX-A11Y-RULE-002` | Keep existing accessible names, roles, states, and live-region behavior when changing budget input, buttons, preference chips, result links, or errors. | required | `src/screens/`, `src/ui/Button.tsx` | High | Current |
| `UX-A11Y-RULE-003` | New loading, empty, error, disabled, feedback, onboarding, persistence, or remote-data states must include accessibility expectations and Testing requirements before implementation is marked done. | required | `.ai/brain/domains/ux/screen_state_map.md`, `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| `UX-A11Y-RULE-004` | Visual accessibility concerns such as color contrast, visible focus, spacing, touch targets, and typography must route to Design as well as UX and Testing. | required | `src/ui/`, `.ai/brain/domains/design/` | Medium | Review soon |
| `UX-A11Y-RULE-005` | Accessibility test plans must distinguish implementation evidence from completed validation evidence. | required | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `.ai/brain/domains/testing/` | High | Current |

## Stop Conditions

- Stop before implementing manual location UX beyond Rzeszow framing until Product resolves the manual/default location dispute.
- Stop before adding onboarding, persistence, in-app feedback, analytics, maps, ordering, delivery, or account UX without Product approval.
- Stop before making public-readiness UX claims without controlled test results and native smoke evidence.
- Stop before treating reason-chip comprehension as validated without user-test evidence.
- Stop before claiming accessibility compliance, accessibility readiness, or mobile accessibility readiness without the relevant evidence recorded in `.ai/brain/domains/ux/accessibility_audit.md`.
