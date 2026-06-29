# Testing Dependencies

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-dependencies` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Maps Testing dependencies and downstream impacts. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Direction | Domain | Dependency | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Upstream | Product | Acceptance criteria shape tests and smoke checks. | `docs/product/USER_STORIES.md` | High | Current |
| Upstream | Development | Source/test/config changes determine validation commands. | `package.json`, `src/**/*.test.ts` | High | Current |
| Upstream | Operations | CI and release gates determine publication readiness. | `.github/workflows/`, `docs/epic-branch-policy.md` | High | Current |
| Downstream | All domains | Every domain needs validation evidence for meaningful changes. | `.ai/brain/governance/validation-profiles.md` | High | Current |
