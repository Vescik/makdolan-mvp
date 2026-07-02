# Testing Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-validation-report` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Records Testing validation status, required checks, quality gates, and gaps. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

## Domain Build Status

| Check | Result | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Test levels represented. | PASS | `index.md`; `domain.yaml` | High | Current |
| Coverage mapped or marked unknown. | PASS | `index.md`; `source_map.json`; `src/**/*.test.ts` | High | Current |
| Coverage map covers required item types. | PASS | `coverage_map.md`; `coverage_map.json` | High | Current |
| Critical uncovered areas and backlog are represented. | PASS | `coverage_map.md`; `coverage_map.json` | High | Current |
| Testing strategy covers required test levels. | PASS | `test_strategy.md`; `test_strategy.json` | High | Current |
| Testing strategy quality gates, release blockers, naming, test data, mocking, CI, and missing capabilities are represented. | PASS | `test_strategy.md`; `test_strategy.json` | High | Current |
| Acceptance criteria quality report reviews Product features and user stories. | PASS | `acceptance_criteria_quality_report.md`; `acceptance_criteria_quality_report.json` | High | Current |
| Acceptance criteria gaps, proposal-only rewrites, and testing implications are represented. | PASS | `acceptance_criteria_quality_report.md`; `acceptance_criteria_quality_report.json` | High | Current |
| Quality gates documented. | PASS | `index.md`; `rules.md`; `validation_report.md` | High | Current |
| Uncovered critical areas flagged. | PASS | `index.md`; `open_questions.md`; `dependency_map.md` | High | Current |
| Release-blocking criteria represented. | PASS | `index.md`; `rules.md`; `docs/local-phase-certification.md` | High | Current |
| Cross-domain dependencies represented. | PASS | `dependency_map.md`; central registry | High | Current |

## Current Validation Evidence

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| Focused MIP-E2-TEST-001 structural check | yes | `PASS` | Passed on 2026-06-30; verified 9 required Testing files, 9 source-map entries, test strategy, coverage matrix, quality gates, 9 test gaps, release-blocking criteria, 7 cross-domain dependencies, registry wiring, Epic tracking, and memory entry. |
| Focused MIP-E2-TEST-002 coverage-map structural check | yes | `PASS` | Passed on 2026-06-30; verified `coverage_map.json` validity, 99 mapped items, required fields, allowed item types, allowed coverage statuses, all required item types, source Product feature IDs, source Development data-model IDs, critical uncovered area report, outdated/flaky/duplicate test reports, and recommended backlog. |
| Focused MIP-E2-TEST-003 test-strategy structural check | yes | `PASS` | Passed on 2026-07-01; verified `test_strategy.json` validity, 11 required test levels, required fields, 7 quality gates, 6 release blockers, naming conventions, test data rules, mocking rules, CI requirements, and 10 missing testing capabilities. |
| Focused MIP-E2-TEST-004 acceptance-criteria structural check | yes | `PASS` | Passed on 2026-07-01; verified `acceptance_criteria_quality_report.json` validity, 32 reviewed items, 24 Product features, 8 user stories, reviewed item quality statuses, 16 issues with severity fields and proposal-marked rewrites, 8 missing criteria entries, 10 untestable criteria entries, suggested improved criteria, and testing implications. |
| `npm run brain:index` | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-TEST-004; indexed 446 files across 86 directories and refreshed `.ai/brain/index/`. |
| `npm run brain:health` | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-TEST-004 with metadata, template metadata, review finding registry, memory integrity, generated artifact freshness, local references, and generated text secret scan all passing; 0 errors and 0 warnings. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Passed on 2026-07-01 after MIP-E2-TEST-004; diff hygiene, staged diff hygiene, untracked hygiene, `npm run typecheck`, `npm run lint`, 28 Vitest tests, and `npm run build:web` passed. |
| Local `codex review --uncommitted` | yes | `PASS after fixes` | First review on 2026-07-01 reported a P2 omission for the `Review Data Quality Later` user story. The report was updated to 32 reviewed items, including all 8 user stories, and the second review completed with no blocking correctness, consistency, or validation-gate findings. |
| Clean-pass remediation JSON/source structure check | yes | `PASS` | Passed on 2026-07-02; parsed touched machine-readable domain artifacts and verified required clean-pass report and minimal Design authority files exist. Evidence recorded in `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md`. |
| `npm run brain:smoke` | yes | `PASS` | Passed on 2026-07-02 with `RESULT: PASS (7 smoke groups)` for AI Brain helper script smoke fixtures. Evidence recorded in `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md`. |
| Clean-pass remediation `npm run brain:index` | yes | `PASS` | Passed on 2026-07-02 during clean-pass remediation; refreshed `.ai/brain/index/`. Evidence recorded in `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md`. |
| Clean-pass remediation `npm run brain:health` | yes | `PASS` | Passed on 2026-07-02 with 0 errors and 0 warnings. Evidence recorded in `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md`. |
| Clean-pass remediation `bash scripts/diff-gate.sh` | yes | `PASS` | Passed on 2026-07-02 after `npm run smoke:web-export` was added to the gate; diff hygiene, staged diff hygiene, untracked hygiene, `npm run typecheck`, `npm run lint`, 28 Vitest tests, `npm run build:web`, and `npm run smoke:web-export` passed. |
| `npm run smoke:web-export` | yes | `PASS` | Passed on 2026-07-02 after a fresh `npm run build:web`; verified exported web shell, referenced JS bundle, favicon, Metro metadata, and root/preferences/results/details/profile route entrypoint source files. |
| `npm run smoke:a11y-static` | yes | `PASS` | Passed on 2026-07-02; verified source-level accessibility labels, roles, checkbox states, polite budget-error live region, route titles, Button/input 48px minimum heights, recovery-state copy, and selected contrast pairs. |

## Automated Test Evidence

| Test file | Coverage claim | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `src/screens/budgetValidation.test.ts` | Empty, non-numeric, zero, negative, positive, and comma-decimal budget validation behavior. | Test file; `budgetValidation.ts` | High | Current |
| `src/domain/recommendations/scoring.test.ts` | Seed data quality, budget bands, ranking, filtering, tags, fulfillment, confidence/source metadata, fallback behavior, UI-safe adapters where covered by expectations. | Test file; scoring source | High | Current |
| `src/domain/recommendations/reasonChips.test.ts` | User-safe reason labels, chip limit, cheap-option logic, hidden internal metadata guard. | Test file; reason chip source | High | Current |
| `src/domain/recommendations/tagLabels.test.ts` | Approved tag vocabulary and Polish label mapping. | Test file; tag label source | High | Current |

## Validation Gaps

| Gap ID | Gap | Release impact | Owner | Required before | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `TEST-VAL-GAP-001` | No interactive route/browser/native E2E tests. Static web export smoke exists. | Blocks route-flow readiness without manual smoke or browser E2E evidence. | Quality lead; Engineering lead | Broader user testing or release readiness. | manual smoke checklist; repo inspection; `scripts/smoke-web-export.mjs` | High | Current |
| `TEST-VAL-GAP-002` | No component/widget rendered tests. | Blocks component-library readiness and weakens UI regression coverage. | Quality lead; Design system owner | Broad UI/component changes. | Design component map | High | Current |
| `TEST-VAL-GAP-003` | Static accessibility source and contrast smoke exists; interactive keyboard/focus/screen-reader/native evidence is missing. | Blocks accessibility readiness claims. | Quality lead; UX researcher | Accessibility readiness or release claims. | UX accessibility audit; `scripts/smoke-accessibility-static.mjs` | High | Current |
| `TEST-VAL-GAP-004` | No visual regression, screenshot baseline, or contrast report. | Blocks visual readiness claims. | Quality lead; Design system owner | Visual regression-sensitive work. | Design domain; manual smoke checklist | High | Current |
| `TEST-VAL-GAP-005` | No backend/API contract or persistence integration tests. | Future blocker for backend/API/database features. | Architecture; Development; Testing | Backend/API/persistence implementation. | Development and Architecture maps | High | Current |
| `TEST-VAL-GAP-006` | Native iOS/Android production build validation path is missing. | Blocks native release readiness. | Operations owner; Quality lead | Mobile release readiness. | workflows; manual smoke checklist | High | Current |
| `TEST-VAL-GAP-007` | No performance benchmark thresholds. | Blocks performance claims. | Architecture; Quality lead | Performance/readiness claims. | `docs/VERIFY_MATRIX.md` | Medium | Review soon |
| `TEST-VAL-GAP-008` | No completed controlled user-test result summary. | Blocks user-value and market-readiness claims. | UX researcher; Business owner; Quality lead | User-value/market claims. | user testing docs; Business domain | Medium | Review soon |
| `TEST-VAL-GAP-009` | Some Product acceptance criteria are missing, untestable, or proposal-only for future scope. | Blocks converting those items into tests or readiness gates without Product approval. | Product owner; Quality lead | Feedback, persistence, provider, analytics, native smoke, data reliability, future advanced scope, or Product success claims. | `acceptance_criteria_quality_report.md` | High | Current |

## Release-Blocking Criteria

| Criterion ID | Blocking condition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `TEST-BLOCK-001` | Required local validation command fails. | `validation-profiles.md`; `scripts/diff-gate.sh` | High | Current |
| `TEST-BLOCK-002` | Phase certificate is missing, stale, failing, or mismatched before push/PR update. | `docs/local-phase-certification.md` | High | Current |
| `TEST-BLOCK-003` | Release readiness is claimed without manual smoke/native/release asset evidence for affected surfaces. | manual smoke checklist | High | Current |
| `TEST-BLOCK-004` | Accessibility, visual, or native readiness is claimed without evidence. | UX/Design domain maps | High | Current |
| `TEST-BLOCK-005` | Backend/API/persistence/security-sensitive work is introduced without contract, validation, migration, and security tests. | Architecture/Development/Operations maps | High | Current |

## Agent Usage Notes

- Use this report to decide validation scope and identify coverage gaps.
- Use `coverage_map.md` or `coverage_map.json` for item-level test coverage routing before changing related Product, UX, Design, Development, Architecture, Operations, or Business artifacts.
- Do not treat pending validation rows as pass evidence; update them after each run.
- Refresh this report after test, script, workflow, route, UI, data model, API, accessibility, release, or certification changes.
