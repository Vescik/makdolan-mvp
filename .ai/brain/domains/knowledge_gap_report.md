# Knowledge Domain Gap Report

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-domain-knowledge-gap-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Tracks missing evidence and TBDs for Epic 2 Knowledge Domains. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Knowledge Gaps

| ID | Gap | Affected domains | Source evidence | Status |
| --- | --- | --- | --- | --- |
| `KD-GAP-01` | Controlled user-test results are not present. | Product, UX, Business, Testing | `docs/testing/USER_TESTING_PLAN.md` exists; no result artifact found. | `TBD` |
| `KD-GAP-02` | Dedicated design system, tokens, screenshot baseline, and visual QA process are not defined. | Design, UX, Development, Testing | `src/ui/` exists; no design-system source found. | `TBD` |
| `KD-GAP-03` | Native production release path for iOS/Android is not defined. | Operations, Testing, Architecture | No native `ios/` or `android/` folders; Expo dev commands only. | `TBD` |
| `KD-GAP-04` | Business metrics and monetization experiments are not validated. | Business, Product, UX | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRD.md`. | `TBD` |
| `KD-GAP-05` | Epic 3 retrieval output does not yet have authority-aware JSON implementation. | Development, Operations, Testing | `.ai/brain/governance/retrieval-contracts.md` defers JSON/authority-aware ranking. | `TBD` |
| `KD-GAP-06` | Screen-reader, keyboard/focus, responsive screenshot, and native accessibility evidence is not recorded. | UX, Design, Testing, Development | `src/screens/` and `src/ui/` include accessibility props, but `docs/testing/MANUAL_SMOKE_CHECKLIST.md` has no completed assistive-tech evidence. | `TBD` |
| `KD-GAP-07` | Current Design domain maps implemented code values and component patterns, but formal component specs, approved tokens, contrast evidence, visible focus evidence, and touch-target/native visual evidence remain missing. | Design, UX, Development, Testing | `.ai/brain/domains/design/token_map.md`; `.ai/brain/domains/design/component_map.md`; `.ai/brain/domains/design/design_code_mismatch_report.md`; `.ai/brain/domains/ux/accessibility_audit.md` | `TBD` |

## Gap Rule

Future agents must treat every `TBD` as unresolved. A gap may be closed only by adding or updating source evidence with owner review and validation evidence.
