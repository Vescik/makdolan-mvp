# Testing Source Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-source-map` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Maps Testing sources by authority, confidence, and freshness. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

Machine-readable source map: `source_map.json`.

| Source | Class | Use | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `package.json` | config | Runnable local validation scripts. | High | Current |
| `vitest.config.ts` | config | Vitest discovery for `src/**/*.test.ts`. | High | Current |
| `src/**/*.test.ts` | test | Current automated unit coverage. | High | Current |
| `scripts/diff-gate.sh`, `scripts/verify-local.sh` | config | Local validation gates and helper command routing. | High | Current |
| `.github/workflows/*.yml` | config | Checked-in remote gate definitions, not remote pass evidence. | High | Current |
| `.ai/brain/governance/validation-profiles.md` | canonical | Validation profile selection and evidence format. | High | Current |
| `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | canonical | Manual smoke requirements, not completed smoke evidence. | High | Current |
| `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md` | canonical | Local command validation evidence for clean-pass remediation; does not prove browser/manual/native/accessibility or production readiness. | High | Current |
| `scripts/smoke-web-export.mjs` | script | Dependency-free web export smoke for exported shell, referenced assets, favicon, Metro metadata, and route entrypoint source files. | High | Current |
| `scripts/smoke-accessibility-static.mjs` | script | Dependency-free static accessibility smoke for source-level labels, roles, states, live-region hooks, route titles, touch-target height signals, and selected contrast pairs. | High | Current |
| `project-context/TEST_STRATEGY.md`, `docs/VERIFY_MATRIX.md` | canonical supporting | Broad test levels and verification matrix. | Medium | Current |
| Other domain artifacts | generated | Cross-domain routing and gap discovery only. | Medium | Current |

## Missing Sources

| Missing source | Impact | Status | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Completed manual smoke run evidence for budget-to-details flow | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Automated browser E2E harness and route smoke results | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Component/widget test runner and rendered component coverage | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Accessibility audit execution results for keyboard, focus, screen reader, contrast, and touch targets | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Visual regression or screenshot baseline | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Native iOS/Android production build and release asset validation path | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Backend/API contract tests because backend/API is not shipped | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Persistence/migration tests because database persistence is not shipped | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Performance benchmark thresholds | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Completed user-test result summary | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Accepted Product decisions for proposed acceptance-criteria rewrites in the acceptance criteria quality report | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |

## Source Rules

- Use tests, package scripts, gate scripts, and workflows for current executable coverage/gate claims.
- Use `docs/testing/LOCAL_VALIDATION_RESULTS_2026-07-02.md` as local command evidence for clean-pass remediation only.
- Use `npm run smoke:web-export` for static web export shell and route-entrypoint evidence; do not treat it as interactive browser E2E.
- Use `npm run smoke:a11y-static` for static source and contrast assertions; do not treat it as keyboard, focus, screen-reader, native, or accessibility compliance evidence.
- Use manual smoke and strategy docs for required or missing coverage, not completed evidence unless a run is recorded.
- Use generated domain artifacts only to route gaps back to original sources.
