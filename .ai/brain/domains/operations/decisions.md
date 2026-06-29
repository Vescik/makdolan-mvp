# Operations Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-decision-log` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Lists Operations decisions and status. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Decision | Status | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Local phase certificates gate push/PR update for epic branches. | Accepted | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md` | High | Current | Current branch is local until certified/pushed. |
| Automation remains blocked without activation validation and human approval. | Accepted | `.ai/brain/governance/security-preflight.md` | High | Current | No automation activated by domain build. |
| GitHub Release creation is manual after final certification. | Accepted | `docs/epic-branch-policy.md`, `.github/workflows/create-github-release.yml` | High | Current | No release in domain build. |
| Native production release path. | TBD | `.ai/brain/knowledge/testing-map.md`, repo inspection | High | Current | Future release decision. |
