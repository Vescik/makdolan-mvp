# Architecture Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture-rules` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Defines Architecture rules and stop conditions. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Rule | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Keep shared domain logic outside platform UI code where practical. | `AGENTS.md`, `.ai/brain/knowledge/architecture-principles.md` | High | Current |
| Do not move MVP ranking into AI/model/network dependency without approved ADR. | `docs/architecture/ADR-0003-recommendation-engine.md` | High | Current |
| Separate current local MVP architecture from future backend/service architecture. | `docs/architecture/ARCHITECTURE.md`, repo inspection | High | Current |
| Architecture/data contract changes require impact analysis and broader validation. | `.ai/brain/governance/validation-profiles.md` | High | Current |
