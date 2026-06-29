# Operations Validation Report

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-validation-report` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Records Operations validation status and required checks. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Check | Result | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Epic publication gates inspected. | PASS | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md` | High | Current |
| Automation activation rules inspected. | PASS | `.ai/brain/governance/automation-activation-validation.md` | High | Current |
| Secret handling preflight inspected. | PASS | `.ai/brain/governance/security-preflight.md` | High | Current |
| Operations change validation profile. | Security/Privacy, Release-Sensitive, Scripts/Tooling, AI Brain Governance, or Full Confidence depending on scope. | `.ai/brain/governance/validation-profiles.md` | High | Current |
