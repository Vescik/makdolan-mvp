# Testing Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-decision-log` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Lists Testing decisions, status, rationale gaps, and follow-up needs. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Decision ID | Decision | Status | Reason | Consequences | Source | Confidence | Freshness | Open questions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `TEST-DEC-001` | Use scoped validation profiles and escalate when triggers apply. | accepted | Validation needs vary by docs, domain logic, UI, routing, scripts, security, and release scope. | Agents must state validation scope and run the appropriate gate. | `validation-profiles.md`; `AGENTS.md` | High | Current | None. |
| `TEST-DEC-002` | Use Vitest as the current automated unit-test runner for `src/**/*.test.ts`. | accepted | `vitest.config.ts` and `package.json` define current automated test execution. | Current coverage claims are limited to Vitest test files. | `vitest.config.ts`; `package.json` | High | Current | Whether component/E2E runners should be added is TBD. |
| `TEST-DEC-003` | Use `bash scripts/diff-gate.sh` as the full local confidence gate. | accepted | The script orchestrates diff hygiene, typecheck, lint, tests, and web export. | Broad or uncertain work should run the full gate. | `scripts/diff-gate.sh`; `validation-profiles.md` | High | Current | None. |
| `TEST-DEC-004` | Use manual smoke checklist requirements until browser/native E2E automation exists. | accepted | No E2E harness is currently configured. | Manual smoke is required before readiness claims, but checklist items are not pass evidence by themselves. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; repo inspection | High | Current | Which E2E harness, if any, is approved? |
| `TEST-DEC-005` | Treat native production validation path as TBD. | deferred | CI has a disabled iOS placeholder and no Android native production build job. | Mobile release readiness remains blocked until native build/smoke evidence exists. | `.github/workflows/verify-mobile-web.yml`; manual smoke checklist | High | Current | What local/CI native path will be used for iOS and Android? |
| `TEST-DEC-006` | Treat backend/API, persistence, and provider tests as future contract/integration work. | deferred | No backend/API/database/provider service is shipped. | Do not require contract tests for current local MVP, but block future service readiness without them. | `development/api_map.md`; `architecture/system_boundary_map.md` | High | Current | What contracts and test harness will future services use? |
