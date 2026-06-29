# Knowledge Domain Contradictions And Gaps

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-knowledge-domains-contradictions-gaps` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Tracks cross-domain contradictions, source conflicts, and knowledge gaps discovered during the domain build. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Contradictions Or Source Mismatches

| ID | Issue | Sources | Handling | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `KD-CG-01` | Stack docs still include proposed language while implementation is already Expo React Native. | `project-context/TECH_STACK.md`, `docs/architecture/ADR-0001-cross-platform-stack.md`, `package.json`, `app/`, `src/` | Treat current implementation as shipped behavior; record ADR/status cleanup as open architecture question. | High | Current |
| `KD-CG-02` | Architecture docs describe future API/database/services, but current implementation is local mock/seed data. | `docs/architecture/ARCHITECTURE.md`, `docs/data/DATABASE_MODEL.md`, `src/domain/recommendations/` | Mark backend/database/service components as future architecture until approved and implemented. | High | Current |
| `KD-CG-03` | A Codex prompt convention document is referenced by prompts but missing in the checkout. | User prompt history, repo file inventory | Mark missing policy as operations/development gap; do not invent its contents. | High | Current |

## Knowledge Gaps

| ID | Gap | Affected domains | Source evidence | Status |
| --- | --- | --- | --- | --- |
| `KD-GAP-01` | Controlled user-test results are not present. | Product, UX, Business, Testing | `docs/testing/USER_TESTING_PLAN.md` exists; no result artifact found. | `TBD` |
| `KD-GAP-02` | Dedicated design system, tokens, screenshot baseline, and visual QA process are not defined. | Design, UX, Development, Testing | `src/ui/` exists; no design-system source found. | `TBD` |
| `KD-GAP-03` | Native production release path for iOS/Android is not defined. | Operations, Testing, Architecture | No native `ios/` or `android/` folders; Expo dev commands only. | `TBD` |
| `KD-GAP-04` | Business metrics and monetization experiments are not validated. | Business, Product, UX | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRD.md`. | `TBD` |
| `KD-GAP-05` | Epic 3 retrieval output does not yet have authority-aware JSON implementation. | Development, Operations, Testing | `.ai/brain/governance/retrieval-contracts.md` defers JSON/authority-aware ranking. | `TBD` |
