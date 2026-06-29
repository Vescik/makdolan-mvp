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
| `package.json` | config | Scripts and dependencies. | High | Current |
| `app/` | source code | Expo Router routes. | High | Current |
| `src/domain/recommendations/` | source code/tests | Recommendation logic and tests. | High | Current |
| `src/screens/` | source code/tests | Screen implementation and budget validation. | High | Current |
| `src/ui/` | source code | Shared UI primitives. | High | Current |
| `scripts/verify-local.sh`, `scripts/diff-gate.sh` | tooling | Local validation gates. | High | Current |
| `.agents/skills/` | adapter/tooling | Local Codex workflow skills. | Medium | Current |
