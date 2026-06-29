# UX Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-ux-validation-report` |
| class | `canonical` |
| owner | UX researcher |
| status | `active` |
| authority | Records UX domain validation status, required checks, gaps, and evidence. |
| domain | UX |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## UX Domain Acceptance

| Gate | Result | Evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Major flows are listed or marked missing. | PASS | `.ai/brain/domains/ux/flow_inventory.md` and `.ai/brain/domains/ux/flow_inventory.json` list budget-first, preference selection, invalid-budget recovery, no-results recovery, recommendation details, Rzeszow orientation, profile placeholder, controlled user testing, feedback, onboarding, and native smoke flows. | High | Current |
| Screen states are documented or flagged. | PASS | `.ai/brain/domains/ux/screen_state_map.md` and `.ai/brain/domains/ux/screen_state_map.json` document default, loading/not applicable, empty, error, success, disabled, validation, accessibility, Product, Design, and Testing links for current screens/views. | High | Current |
| Accessibility expectations are represented. | PASS | `.ai/brain/domains/ux/accessibility_audit.md` and `.ai/brain/domains/ux/accessibility_audit.json` document implementation evidence, no-compliance-claim stance, gaps, severity, rules, open questions, Testing requirements, and related domain mapping. | High | Current |
| Product dependencies are mapped. | PASS | `.ai/brain/domains/ux/dependency_map.md` links UX to Product scope, result-card rules, manual location dispute, and reason-chip reconciliation. | High | Current |
| Testing implications are mapped. | PASS | `.ai/brain/domains/ux/dependency_map.md`, `rules.md`, and this report map manual smoke, UI/screens validation, native smoke gaps, accessibility gaps, and user-testing evidence. | High | Current |
| UX source map is complete for current scope. | PASS | `.ai/brain/domains/ux/source_map.json` includes implementation, product docs, testing docs, unit tests, and UI primitives. | High | Current |
| Unknowns are marked `TBD`. | PASS | `.ai/brain/domains/ux/open_questions.md` marks controlled test results, reason-chip comprehension, onboarding, manual location, native smoke, accessibility evidence, persistence, and empty-state comprehension as `TBD`. | High | Current |

## Source Inspection Evidence

| Source area | Result | Evidence |
| --- | --- | --- |
| Routes | PASS | `app/_layout.tsx`, `app/index.tsx`, `app/preferences.tsx`, `app/results.tsx`, `app/recommendations/[id].tsx`, and `app/profile/preferences.tsx` inspected. |
| Screen implementation | PASS | `src/screens/HomeBudgetScreen.tsx`, `PreferencesScreen.tsx`, `RecommendationResultsScreen.tsx`, `RecommendationDetailsScreen.tsx`, `ProfilePreferencesScreen.tsx`, and `budgetValidation.ts` inspected. |
| UI/accessibility primitives | PASS | `src/ui/Button.tsx`, `src/ui/AppShell.tsx`, `src/ui/ScreenText.tsx`, and screen-level accessibility props inspected. |
| Product UX requirements | PASS | `docs/product/MVP_SCOPE.md`, `docs/product/USER_STORIES.md`, `docs/product/PRODUCT_CHECKPOINT_2.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, and `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` inspected. |
| Testing UX evidence | PASS | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `docs/testing/USER_TESTING_PLAN.md`, `src/screens/budgetValidation.test.ts`, `src/domain/recommendations/tagLabels.test.ts`, `src/domain/recommendations/reasonChips.test.ts`, and `src/domain/recommendations/scoring.test.ts` inspected. |

## Accessibility Gap Report

| Gap ID | Gap | Impact | Source | Confidence | Freshness | Required follow-up |
| --- | --- | --- | --- | --- | --- | --- |
| `UX-A11Y-001` | No recorded screen-reader smoke evidence for budget, preference, results, or details flow. | Accessibility readiness cannot be claimed beyond implementation-level labels/roles/states. | `src/screens/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon | Add manual screen-reader notes before broader testing or release-sensitive claims. |
| `UX-A11Y-002` | No recorded keyboard/focus traversal evidence for web. | Web accessibility and repeated navigation may have unobserved issues. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/ui/Button.tsx`, `src/screens/RecommendationResultsScreen.tsx` | Medium | Review soon | Add keyboard/focus checks to manual smoke evidence. |
| `UX-A11Y-003` | Native iOS/Android accessibility behavior is unrecorded. | Mobile UX readiness is incomplete for first-class platforms. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current | Run and record native smoke/accessibility checks when simulator/emulator tooling is available. |
| `UX-A11Y-004` | No visual regression or screenshot baseline for responsive readability. | Layout/card/chip readability across viewports is manually asserted but not evidenced. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon | Capture responsive smoke notes or screenshots before broader testing. |

## Required Validation For Future UX Changes

| Change type | Required validation |
| --- | --- |
| UX domain docs only | UX structural check, `npm run brain:index`, `npm run brain:health`, `git diff --check`; use full diff gate for broad Epic 2 domain changes. |
| Screen behavior changes | Run typecheck, lint, tests, web build, affected unit tests, and manual smoke for budget -> preferences -> results -> details. |
| Accessibility-impacting changes | Add or update accessibility evidence for labels, roles, states, keyboard/focus, screen-reader behavior, and native smoke where applicable. |
| User-testing claims | Require sourced test result artifact; do not infer from the existence of the test plan. |
| Scope expansion | Require Product decision source and update Product, Testing, and UX dependencies before implementation. |

## Current Validation Evidence

| Check | Result | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| UX domain required files exist. | PASS | `domain.yaml`, `index.md`, `source_map.json`, `glossary.md`, `decisions.md`, `rules.md`, `dependency_map.md`, `open_questions.md`, `validation_report.md` | High | Current |
| UX flow extraction structural check passes. | PASS | Custom `node` check for `flow_inventory.md` and `flow_inventory.json`; verified 11 flows with source, confidence, freshness, Product links, Testing links, missing-state reports, incomplete-flow report, duplicate-flow report, missing-error-handling report, and usability-test candidate list. | High | Current |
| UX screen-state map structural check passes. | PASS | Custom `node` check for `screen_state_map.md` and `screen_state_map.json`; verified 6 screens/views with required states, source/confidence/freshness, Product links, Design component links, Testing links, missing-state report, ambiguous interaction report, accessibility notes, testing implications, source authority legend, and central registry wiring. | High | Current |
| UX accessibility audit structural check passes. | PASS | Custom `node` check for `accessibility_audit.md` and `accessibility_audit.json`; verified 10 accessibility issues with source/confidence/severity, rules, open questions, Testing requirements, related domain mapping, no-compliance-claim summary, and central registry wiring. | High | Current |
| UX structural content check passes. | PASS | Custom `node` check for flow map, screen-state map, accessibility gap report, Product dependency, Testing dependency, and `TBD` open questions. | High | Current |
| UX domain YAML parses. | PASS | `ruby -ryaml -e 'YAML.load_file(".ai/brain/domains/ux/domain.yaml")'` | High | Current |
| UX source map parses as JSON. | PASS | `node -e 'JSON.parse(...)'` | High | Current |
| AI Brain health and full local gate. | PASS | `npm run brain:index`; `npm run brain:health`; `bash scripts/diff-gate.sh` | High | Current |

## Validation Notes

- No application feature code changed in MIP-E2-UX-001, MIP-E2-UX-002, MIP-E2-UX-003, or MIP-E2-UX-004.
- UX-domain claims are sourced; unresolved research, accessibility, native, onboarding, persistence, and location questions remain `TBD`.
- Future certificate creation remains separate from this domain-build prompt.
