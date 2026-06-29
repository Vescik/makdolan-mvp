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

## Stop Conditions

- Stop before implementing manual location UX beyond Rzeszow framing until Product resolves the manual/default location dispute.
- Stop before adding onboarding, persistence, in-app feedback, analytics, maps, ordering, delivery, or account UX without Product approval.
- Stop before making public-readiness UX claims without controlled test results and native smoke evidence.
- Stop before treating reason-chip comprehension as validated without user-test evidence.
