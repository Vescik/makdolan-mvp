# Development Decision Log

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-development-decision-log` |
| class | `canonical` |
| owner | Engineering lead |
| status | `active` |
| authority | Lists Development decisions and status. |
| domain | Development |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Decision | Status | Source | Confidence | Freshness | Notes |
| --- | --- | --- | --- | --- | --- |
| Use npm as package manager. | Accepted | `AGENTS.md`, `package-lock.json` | High | Current | Do not switch package managers casually. |
| Keep recommendation scoring deterministic and testable. | Accepted | `docs/architecture/ADR-0003-recommendation-engine.md`, `src/domain/recommendations/` | High | Current | Domain changes need tests. |
| Keep AI Brain as SDLC support, not app feature. | Accepted | `.ai/brain/README.md`, `AGENTS.md` | High | Current | Do not add AI chat UI from AI Brain work. |
| Add authority-aware JSON search output. | Deferred/TBD | `.ai/brain/governance/retrieval-contracts.md` | Medium | Review soon | Epic 3 candidate. |
