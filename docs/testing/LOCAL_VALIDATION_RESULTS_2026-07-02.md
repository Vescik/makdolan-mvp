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
| `npm run brain:index` | PASS | Indexed 470 files across 87 directories and refreshed `.ai/brain/index/`. | AI Brain index generation works after remediation artifacts were added. |
| `npm run brain:health` | PASS | Metadata, template metadata, review finding registry, memory integrity, generated artifact freshness, local references, and generated text secret scan passed with 0 errors and 0 warnings. | AI Brain governance health checks pass. |
| `bash scripts/diff-gate.sh` | PASS | Diff hygiene, staged diff hygiene, untracked hygiene, `npm run typecheck`, `npm run lint`, 28 Vitest tests, and `npm run build:web` passed. | Current local TypeScript, lint, unit tests, and web export pass. |

## Remaining Unproven Evidence

| Area | Status | Reason |
| --- | --- | --- |
| Browser route/manual UI smoke | Not proven | The repository has `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, but no completed browser route run is recorded in this artifact. |
| Automated browser E2E | Not present | The repository has no Playwright, Cypress, Testing Library, or equivalent browser test harness. Adding one requires explicit test-infrastructure approval. |
| Rendered component tests | Not present | Current Vitest tests cover domain logic and helper functions, not rendered React Native Web components. |
| Accessibility execution evidence | Not proven | Source-level accessibility props exist, but keyboard, focus, screen-reader, contrast, and touch-target checks have not been executed and recorded. |
| Native iOS/Android smoke | Not proven | No iOS or Android simulator/emulator smoke run was recorded. |
| Native production release path | Not present | No EAS/native production release path or store validation evidence exists. |
| Production deployment and observability | Not present | No hosted preview/staging/production deployment, monitoring, alerting, health checks, dashboard, or incident evidence exists. |
| Controlled user-test results | Not present | The repository has a user-testing plan and feedback template, but no completed result summary. |
| Product success thresholds and Business KPI evidence | Not present | Numeric thresholds, KPI formulas, targets, baselines, data sources, and owners remain missing or `TBD`. |

## Clean-Pass Impact

This evidence strengthens local validation confidence for the domain artifact layer and AI Brain helper scripts. It does not by itself convert Epic 2 from `PASS_WITH_DOWNSTREAM_BLOCKERS` to unconditional clean pass because the remaining blockers require owner decisions, completed user testing, UI/accessibility execution evidence, production/operations evidence, or approved scope deferrals.
