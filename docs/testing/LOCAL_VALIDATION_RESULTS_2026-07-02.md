# Local Validation Results - 2026-07-02

Metadata:

| Field | Value |
| --- | --- |
| id | `local-validation-results-2026-07-02` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Records local command validation evidence for the Epic 2 clean-pass remediation work. |
| domain | Testing |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Scope

This artifact records executable local validation evidence for the Epic 2 clean-pass remediation work on branch `epic/epic-2`.

It does not claim browser E2E, completed manual UI smoke, native iOS/Android smoke, accessibility compliance, visual regression, production deployment, remote CI, branch-protection, observability, or release readiness.

## Command Evidence

| Command | Result | Evidence | Scope proven |
| --- | --- | --- | --- |
| `node` JSON/source structure check | PASS | Parsed `.ai/brain/domains/domain_quality_report.json`, `.ai/brain/domains/clean_pass_remediation_report.json`, Product/Architecture/Design source maps, and source-of-truth resolver JSON; verified required clean-pass report and minimal Design authority files exist. | Touched machine-readable domain artifacts are parseable and required remediation files exist. |
| `npm run brain:smoke` | PASS | `RESULT: PASS (7 smoke groups)` for create-context-pack, create-repo-index, search-brain, analyze-impact, health-check, validate-automation-activation, and update-memory smoke groups. | AI Brain helper scripts pass isolated smoke fixtures. |
| `npm run brain:index` | PASS | Indexed 473 files across 87 directories and refreshed `.ai/brain/index/`. | AI Brain index generation works after remediation artifacts, web export smoke tooling, and static accessibility smoke tooling were added. |
| `npm run brain:health` | PASS | Metadata, template metadata, review finding registry, memory integrity, generated artifact freshness, local references, and generated text secret scan passed with 0 errors and 0 warnings. | AI Brain governance health checks pass. |
| `bash scripts/diff-gate.sh` | PASS | Diff hygiene, staged diff hygiene, untracked hygiene, `npm run typecheck`, `npm run lint`, 28 Vitest tests, `npm run build:web`, and `npm run smoke:web-export` passed. | Current local TypeScript, lint, unit tests, web export, and static export smoke pass. |
| `npm run smoke:web-export` | PASS | After a fresh `npm run build:web`, verified `dist/`, `dist/index.html`, Makdolan title, Expo root element, referenced JS bundle, `favicon.ico`, Metro metadata, and Expo Router source entrypoints for root, preferences, results, recommendation details, and profile preferences. | Exported web shell, favicon asset, metadata, and source route entrypoints are present after web export. |
| `npm run smoke:a11y-static` | PASS | Verified source-level accessibility labels, roles, checkbox states, polite budget-error live region, 48px minimum heights for Button and budget input, route titles, recovery-state copy, and selected text/background contrast pairs. | Static accessibility and contrast source evidence exists for current MVP screens and shared controls. |

## Remaining Unproven Evidence

| Area | Status | Reason |
| --- | --- | --- |
| Browser route/manual UI smoke | Partially proven | Static web export shell and source route entrypoints are checked by `npm run smoke:web-export`, but no interactive browser route run through budget -> preferences -> results -> details is recorded. |
| Automated browser E2E | Not present | The repository has no Playwright, Cypress, Testing Library, or equivalent browser test harness. Adding one requires explicit test-infrastructure approval. |
| Rendered component tests | Not present | Current Vitest tests cover domain logic and helper functions, not rendered React Native Web components. |
| Accessibility execution evidence | Partially proven | Static source checks and selected contrast calculations pass through `npm run smoke:a11y-static`, but keyboard traversal, focus behavior, screen-reader announcements, native assistive technology, and live rendered UI behavior have not been executed and recorded. |
| Native iOS/Android smoke | Not proven | No iOS or Android simulator/emulator smoke run was recorded. |
| Native production release path | Not present | No EAS/native production release path or store validation evidence exists. |
| Production deployment and observability | Not present | No hosted preview/staging/production deployment, monitoring, alerting, health checks, dashboard, or incident evidence exists. |
| Controlled user-test results | Not present | The repository has a user-testing plan and feedback template, but no completed result summary. |
| Product success thresholds and Business KPI evidence | Not present | Numeric thresholds, KPI formulas, targets, baselines, data sources, and owners remain missing or `TBD`. |

## Clean-Pass Impact

This evidence strengthens local validation confidence for the domain artifact layer, AI Brain helper scripts, exported web shell, and static accessibility source checks. After owner decisions on 2026-07-02, Epic 2 clean pass is limited to the current MVP knowledge-domain scope. Public/production readiness, Product/Business measurement evidence, richer interactive UI/accessibility execution evidence, native production release evidence, and launch operations evidence are future-scope guardrails rather than current clean-pass blockers.
