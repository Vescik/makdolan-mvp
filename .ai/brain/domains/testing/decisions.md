# Testing Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-decision-log` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Lists Testing decisions and status. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Decision | Status | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Use scoped validation profiles. | Accepted | `.ai/brain/governance/validation-profiles.md` | High | Current | Select narrowest sufficient profile, escalate when required. |
| Use full gate for broad/uncertain AI Brain changes. | Accepted | `.ai/brain/governance/validation-profiles.md`, `scripts/diff-gate.sh` | High | Current | Applies to initial domain build. |
| Native production validation path. | TBD | `.ai/brain/knowledge/testing-map.md`, repo inspection | High | Current | No native project folders. |
