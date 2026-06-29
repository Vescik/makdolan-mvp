# Knowledge Domain Contradiction Report

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-domain-contradiction-report` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Tracks cross-domain contradictions and source mismatches for Epic 2 Knowledge Domains. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Contradictions Or Source Mismatches

| ID | Issue | Sources | Handling | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `KD-CG-01` | Stack docs still include proposed language while implementation is already Expo React Native. | `project-context/TECH_STACK.md`, `docs/architecture/ADR-0001-cross-platform-stack.md`, `package.json`, `app/`, `src/` | Treat current implementation as shipped behavior; record ADR/status cleanup as an architecture question. | High | Current |
| `KD-CG-02` | Architecture docs describe future API/database/services, but current implementation is local mock/seed data. | `docs/architecture/ARCHITECTURE.md`, `docs/data/DATABASE_MODEL.md`, `src/domain/recommendations/` | Mark backend/database/service components as future architecture until approved and implemented. | High | Current |
| `KD-CG-03` | A Codex prompt convention document is referenced by prompts but missing in the checkout. | User prompt history, repo file inventory | Mark missing policy as operations/development gap; do not invent its contents. | High | Current |

## Handling Rule

Agents must not silently choose between conflicting canonical sources. Use `.ai/brain/governance/source-of-truth-map.md` first; if two canonical sources conflict and the correct answer is not obvious, record an open question before implementation.
