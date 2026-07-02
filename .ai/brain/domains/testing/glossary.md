# Testing Glossary

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-glossary` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Defines Testing terms used by agents and domain artifacts. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Unit test | Automated test for pure logic, helpers, or small modules; current runner is Vitest. | `vitest.config.ts`; `src/**/*.test.ts` | High | Current |
| Integration test | Test crossing API, persistence, backend, or multi-service boundaries; currently missing because those services are not shipped. | `project-context/TEST_STRATEGY.md`; Development maps | High | Current |
| E2E test | Automated full-flow browser/native test; currently not configured. | Manual smoke checklist; repo inspection | High | Current |
| Manual smoke | Human-run checklist for the current MVP budget-to-details flow and release asset checks. | `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Full local confidence gate | `bash scripts/diff-gate.sh`, which runs diff hygiene, staged diff hygiene, untracked hygiene, typecheck, lint, tests, and web export. | `scripts/diff-gate.sh` | High | Current |
| Coverage claim | A statement that a behavior is tested; must cite automated test, manual evidence, or validation artifact. | Testing rules | High | Current |
| Coverage gap | A behavior, feature, flow, component, API, data model, or release concern without adequate test evidence. | Testing validation report | High | Current |
| Release-blocking criterion | A missing or failing gate that prevents readiness, publication, merge, or release claims. | Local phase certification; workflows | High | Current |
| Remote gate evidence | A GitHub workflow run result or artifact; workflow YAML alone is not remote pass evidence. | `.github/workflows/`; Testing rules | High | Current |
| Native release validation | Evidence that iOS/Android build and release identity assets work in a release-capable artifact; currently TBD. | Manual smoke checklist; workflow placeholder | High | Current |
