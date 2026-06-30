# Testing Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-rules` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Defines Testing rules, source usage, validation gates, and stop conditions. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Rule Table

| Rule ID | Rule | Rationale | Source | Confidence | Freshness | Enforcement level | Validation method |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `TEST-RULE-001` | No task is done without validation evidence or an explicit skipped-check reason. | Keeps completion tied to verifiable evidence. | `AGENTS.md`; `validation-profiles.md` | High | Current | required | Final response or validation report lists command, result, key output, and scope reason. |
| `TEST-RULE-002` | Use the smallest validation profile that fully covers the change, then escalate when triggers apply. | Avoids under-validating broad, release-sensitive, security-sensitive, or uncertain work. | `validation-profiles.md` | High | Current | required | Profile selection is stated in validation evidence. |
| `TEST-RULE-003` | Do not claim automated coverage unless a test file, gate script, or workflow job exists. | Prevents planned/manual checks from being mistaken for completed tests. | `vitest.config.ts`; `src/**/*.test.ts`; workflows | High | Current | required | Coverage matrix cites test or marks gap/TBD. |
| `TEST-RULE-004` | Treat manual smoke checklist items as required evidence, not completed evidence. | Manual checklists describe work to do until a run is recorded. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current | required | Readiness claims cite completed smoke notes or stay blocked/TBD. |
| `TEST-RULE-005` | Mark features, APIs, components, flows, and data models without tests as uncovered, manual-required, or TBD. | Epic 3 consumers need reliable coverage status. | Product, UX, Design, Development domain maps | High | Current | required | Gap report and dependency map are updated with affected domains. |
| `TEST-RULE-006` | Do not skip app checks when app behavior, routes, source, tests, package scripts, app config, or build config changed. | Prevents false docs-only validation. | `validation-profiles.md` | High | Current | required | Run matching profile or document exact unavailable check. |
| `TEST-RULE-007` | Do not claim accessibility readiness without keyboard, focus, screen-reader, contrast, touch-target, and native evidence as applicable. | Accessibility expectations exist but are not fully validated. | `ux/accessibility_audit.md`; manual smoke checklist | High | Current | required | Accessibility smoke/audit evidence exists or readiness remains blocked. |
| `TEST-RULE-008` | Do not claim visual or native release readiness without responsive, screenshot/visual, launcher icon, adaptive icon, favicon, and native build evidence as applicable. | Release assets and visual behavior need platform evidence. | `design/component_map.md`; manual smoke checklist | High | Current | required | Release-readiness evidence cites completed checks or marks unavailable/TBD. |
| `TEST-RULE-009` | Backend/API, persistence, provider, auth, analytics, feedback, and exact-location work require contract/security/integration tests before readiness claims. | Future service boundaries carry correctness, privacy, and operations risk. | Architecture and Development domain maps; security/privacy docs | High | Current | required | Test plan includes contracts, validation, authz, error, logging, migration, and rollback evidence. |
| `TEST-RULE-010` | Use source/config/tests as truth for current coverage; use generated domain maps only for routing and gap discovery. | Generated artifacts can drift from implementation. | `source_map.json`; source-of-truth map | High | Current | required | Important claims cite original sources. |

## Stop Conditions

- Stop before marking any coverage area as passed without source evidence.
- Stop before treating workflow YAML as remote pass evidence.
- Stop before claiming release readiness while native, accessibility, visual, or manual smoke evidence is missing for affected surfaces.
- Stop before accepting backend/API/persistence/security-sensitive changes without corresponding test strategy and validation evidence.
- Stop before push/PR update when phase certificate evidence is missing or stale.
