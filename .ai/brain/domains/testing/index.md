# Testing Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Routes validation commands, CI checks, test strategy, manual smoke, and evidence expectations. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns validation profile routing, local test/build/lint command selection, CI validation mapping, smoke checklist routing, and test evidence requirements.

Does not own product acceptance decisions, production release approval, or implementation architecture.

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Primary local checks are typecheck, tests, lint, and web build. | `package.json`, `AGENTS.md`, `.ai/brain/knowledge/testing-map.md` | High | Current |
| `bash scripts/diff-gate.sh` is the full local confidence gate. | `scripts/diff-gate.sh`, `.ai/brain/governance/validation-profiles.md` | High | Current |
| CI workflow validates mobile/web project with local app checks. | `.github/workflows/verify-mobile-web.yml` | High | Current |
| Manual smoke checklist exists for budget-to-detail flow. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Native production build path is not yet proven. | `.ai/brain/knowledge/testing-map.md`, repo inspection | High | Current |

## Accessibility Testing Requirements

| Requirement ID | Requirement | Evidence needed | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `A11Y-TEST-001` | Run web keyboard traversal for budget -> preferences -> results -> details, including empty and invalid states. | Manual smoke notes or automated UI evidence. | `.ai/brain/domains/ux/accessibility_audit.md` | Medium | Review soon |
| `A11Y-TEST-002` | Record focus order and focus recovery after navigation, invalid budget, empty results, and not-found details. | Focus smoke notes with follow-up issues for failures. | `.ai/brain/domains/ux/accessibility_audit.md` | Medium | Review soon |
| `A11Y-TEST-003` | Validate screen-reader announcements for budget label, value, validation errors, and results invalid-budget recovery. | Screen-reader smoke notes for web and native when available. | `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| `A11Y-TEST-004` | Validate preference chip accessible names, checkbox role/state, and toggle behavior. | Screen-reader and keyboard/focus notes. | `.ai/brain/domains/ux/accessibility_audit.md` | High | Current |
| `A11Y-TEST-005` | Validate result-card accessible names, card navigation, reason-chip/tag announcement, and hidden-field absence. | Manual or automated UI evidence plus existing unit tests. | `.ai/brain/domains/ux/accessibility_audit.md` | Medium | Review soon |
| `A11Y-TEST-006` | Validate details screen structure and missing-ID not-found state with assistive technology. | Screen-reader smoke notes and recovery recommendation if needed. | `.ai/brain/domains/ux/accessibility_audit.md` | Medium | Review soon |
| `A11Y-TEST-007` | Audit color contrast for text, buttons, chips, panels, selected states, and error states. | Contrast report or visual QA record. | `.ai/brain/domains/ux/accessibility_audit.md`, `.ai/brain/domains/design/` | Medium | Review soon |
| `A11Y-TEST-008` | Validate touch targets and spacing for buttons, chips, and cards across web mobile, iOS, and Android. | Responsive/native smoke notes. | `.ai/brain/domains/ux/accessibility_audit.md` | Medium | Review soon |
| `A11Y-TEST-009` | Re-check motion/reduced-motion expectations before adding custom animations, loading indicators, skeletons, or transitions. | Motion review in the related implementation plan. | `.ai/brain/domains/ux/accessibility_audit.md` | Medium | Review soon |
| `A11Y-TEST-010` | Run iOS and Android accessibility smoke before mobile readiness claims. | Native smoke notes or tooling-unavailable record. | `.ai/brain/domains/ux/accessibility_audit.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |

## Validation And Freshness

Testing domain files use AI Brain Governance validation. Test/config/script changes require Scripts/Tooling or full gate validation. App behavior changes must use the matching app profile.

## Stop Conditions

Stop before marking a task done without validation evidence or a precise skipped-check reason.
