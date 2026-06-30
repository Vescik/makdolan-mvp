# Development Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-rules` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Defines Development source rules, coding standards, implementation boundaries, and stop conditions. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

| Rule ID | Rule | Enforcement | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `DEV-RULE-001` | Prefer actual source/config over stale docs for shipped implementation details. | required | `AGENTS.md`; `source_map.json` | High | Current |
| `DEV-RULE-002` | Use `package.json` and `package-lock.json` for script/dependency/package-manager claims. | required | `package.json`; `package-lock.json` | High | Current |
| `DEV-RULE-003` | Use `app/` for route surface and `src/screens/` for screen behavior. | required | `app/`; `src/screens/`; `repository_map.md`; `api_map.md` | High | Current |
| `DEV-RULE-004` | Use `src/domain/recommendations/` for shipped recommendation types, local seed data, scoring, reason chips, tag labels, and tests. | required | `src/domain/recommendations/`; `data_model_map.md` | High | Current |
| `DEV-RULE-005` | Keep backend/API/database/auth/provider/event/queue surfaces marked `TBD` unless source files and contracts exist. | blocker | `api_map.md`; `data_model_map.md`; repo inspection | High | Current |
| `DEV-RULE-006` | Do not expose internal source/confidence/scoring fields in UI without Product approval. | required | `docs/IMPLEMENTATION_BASELINE.md`; `data_model_map.md` | High | Current |
| `DEV-RULE-007` | Run the smallest relevant validation profile and use `bash scripts/diff-gate.sh` for broad or meaningful domain/source changes. | required | `AGENTS.md`; `validation_report.md`; `scripts/diff-gate.sh` | High | Current |
| `DEV-RULE-008` | Do not add dependencies, alter scripts/CI/release, generate native projects, or add services without explicit scope and cross-domain review. | blocker | `AGENTS.md`; Architecture and Operations domains | High | Current |

## Coding Standards

| Standard | Source | Enforcement | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| TypeScript strict mode with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`. | `tsconfig.json` | `npm run typecheck` | High | Current |
| ESLint recommended, TypeScript ESLint recommended, React Hooks recommended, unused vars error with underscore exceptions. | `eslint.config.mjs` | `npm run lint` | High | Current |
| Vitest discovers `src/**/*.test.ts`. | `vitest.config.ts` | `npm test` | High | Current |
| Domain logic should stay testable outside UI. | `docs/IMPLEMENTATION_BASELINE.md`; `src/domain/recommendations/*.test.ts` | Unit tests and review | High | Current |
| Use existing source/module patterns before adding abstractions. | `AGENTS.md`; current `app/` and `src/` layout | Review | High | Current |

## Stop Conditions

- Stop before treating future docs as implemented backend/API/database/auth/provider/event/queue modules.
- Stop before changing dependencies, package scripts, CI, release workflows, native project structure, or local gate scripts without explicit scope and validation.
- Stop before implementing persistence, analytics, provider calls, user observations, auth, or production monitoring without security/privacy review.
- Stop before claiming route/browser/native coverage unless there is test or smoke evidence.
