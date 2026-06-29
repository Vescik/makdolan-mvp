# Operations Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-rules` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Defines Operations rules and stop conditions. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Rule | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Do not push or update PR for phase work without a matching local PASS certificate. | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md` | High | Current |
| Do not create a release from an uncertified branch. | `docs/epic-branch-policy.md` | High | Current |
| Do not inspect or persist secret values. | `.ai/brain/governance/security-preflight.md` | High | Current |
| Do not enable automation without activation validation and approval. | `.ai/brain/governance/automation-activation-validation.md` | High | Current |
| Release-sensitive changes require explicit approval and release profile validation. | `.ai/brain/governance/validation-profiles.md` | High | Current |
