# Development Source Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-source-map` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Maps Development sources by authority, confidence, and freshness. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Source | Class | Use | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `package.json` | config | Scripts, including `smoke:web-export`, and dependencies. | High | Current |
| `app/` | source code | Expo Router routes. | High | Current |
| `src/domain/recommendations/` | source code/tests | Recommendation logic and tests. | High | Current |
| `src/screens/` | source code/tests | Screen implementation and budget validation. | High | Current |
| `src/ui/` | source code | Shared UI primitives. | High | Current |
| `scripts/verify-local.sh`, `scripts/diff-gate.sh`, `scripts/smoke-web-export.mjs` | tooling | Local validation gates and static web export smoke. | High | Current |
| `.agents/skills/` | adapter/tooling | Local Codex workflow skills. | Medium | Current |

## Missing Sources

| Missing source | Impact | Status | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Shipped backend/API route handlers or controller files; none are present in the current repository | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Database migration/schema files; current database model is conceptual documentation only | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Storybook or formal component API docs | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Remote GitHub issue/task details unavailable in the local checkout | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Native iOS/Android project files or EAS build configuration | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
| Completed browser/native smoke evidence for route APIs | Required evidence is unavailable in the current repository; related claims must remain TBD or inferred until this source exists. | TBD | High | Current |
