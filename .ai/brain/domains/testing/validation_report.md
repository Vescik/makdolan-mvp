# Testing Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-validation-report` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Records Testing validation status and required checks. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Check | Result | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Local validation commands identified. | PASS | `package.json` | High | Current |
| Validation profile source identified. | PASS | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Native release validation available. | TBD | Repo inspection | High | Current |
| Domain build validation requirement. | Full local gate plus AI Brain Governance checks. | `.ai/brain/domains/VALIDATION_MODEL.md` | High | Current |
| Accessibility testing requirements mapped. | PASS | `.ai/brain/domains/ux/accessibility_audit.md`, `.ai/brain/domains/testing/index.md`, `.ai/brain/domains/testing/rules.md` | High | Current |
