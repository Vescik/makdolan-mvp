# Development Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Routes code ownership, module map, implementation workflow, and local tooling knowledge. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns source layout, implementation workflow, local commands, module boundaries, and code-change routing.

Does not own product approvals, UX research conclusions, business strategy, or release approval.

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Project uses npm with `package-lock.json`. | `package.json`, `package-lock.json`, `AGENTS.md` | High | Current |
| Expo Router routes live under `app/`. | `app/`, `package.json` | High | Current |
| Recommendation domain logic lives under `src/domain/recommendations/`. | `src/domain/recommendations/`, `.ai/brain/knowledge/module-catalog.md` | High | Current |
| Screens live under `src/screens/`; shared UI primitives live under `src/ui/`. | `src/screens/`, `src/ui/` | High | Current |
| Existing automated tests use Vitest. | `vitest.config.ts`, `src/**/*.test.ts`, `package.json` | High | Current |

## Validation And Freshness

Implementation changes must use the applicable validation profile. Domain logic changes require typecheck, tests, diff hygiene, and usually lint/build for shared or user-facing behavior.

## Stop Conditions

Stop before adding dependencies, changing package scripts, CI, release settings, auth, payment, database, or remote services unless the plan explicitly requires it and approvals are in place.
