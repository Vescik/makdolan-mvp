# Development Glossary

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-glossary` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Defines Development-domain terms for agents. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Term | Definition | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Route file | File under `app/` consumed by Expo Router. | `app/`, `package.json` | High | Current |
| Domain logic | Shared recommendation and validation logic outside UI components. | `src/domain/recommendations/`, `src/screens/budgetValidation.ts` | High | Current |
| Local gate | Validation command run before considering work complete. | `scripts/diff-gate.sh`, `.ai/brain/governance/validation-profiles.md` | High | Current |
| Generated output | Reproducible artifact such as `dist/` or AI Brain index output. | `.ai/brain/governance/artifact-lifecycle-policy.md` | High | Current |
