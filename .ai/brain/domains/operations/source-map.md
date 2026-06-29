# Operations Source Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-source-map` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Maps Operations sources by authority, confidence, and freshness. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Source | Class | Use | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `docs/epic-branch-policy.md` | canonical | Epic branch, PR, release policy. | High | Current |
| `docs/local-phase-certification.md` | canonical | Local phase certificate rules. | High | Current |
| `.ai/brain/governance/security-preflight.md` | canonical | Security/session and automation preflight. | High | Current |
| `.ai/brain/governance/automation-activation-validation.md` | canonical | Automation activation validation. | High | Current |
| `.github/workflows/` | CI/release config | Remote gates and manual workflows. | High | Current |
| `scripts/check-phase-certificate.sh`, `scripts/install-hooks.sh` | tooling | Local publication gate helpers. | High | Current |
| `.codex/automations/README.md` | adapter/tooling | Local automation notes. | Medium | Current |
