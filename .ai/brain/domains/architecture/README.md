# Architecture Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-architecture` |
| class | `canonical` |
| owner | Architecture review board |
| status | `active` |
| authority | Routes architecture decisions, current-vs-future boundaries, and technical constraints. |
| domain | Architecture |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns stack decisions, ADR routing, current architecture map, future architecture boundaries, and technical constraints.

Does not own product prioritization, UX research conclusions, visual design policy, or release approval.

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Current implementation is Expo React Native with TypeScript, Expo Router, React Native Web, Vitest, ESLint, and npm. | `package.json`, `app/`, `src/` | High | Current |
| Current recommendation path is local deterministic logic over controlled mock/seed data. | `src/domain/recommendations/`, `docs/data/SCORING_MODEL.md` | High | Current |
| Backend/API/database architecture is future-oriented and not currently implemented in source. | `docs/architecture/ARCHITECTURE.md`, `docs/data/DATABASE_MODEL.md`, repo inspection | High | Current |
| No native `ios/` or `android/` project folders are present. | Repo inspection, `.ai/brain/knowledge/testing-map.md` | High | Current |

## Validation And Freshness

Architecture docs use AI Brain Governance validation. Architecture changes affecting source code, routing, data contracts, or scripts must use the relevant app/tooling profile and usually the full gate.

## Stop Conditions

Stop before adding backend services, database migrations, auth, payment, deployment, remote retrieval, MCP, embeddings, or vector search without approved scope and security review.
