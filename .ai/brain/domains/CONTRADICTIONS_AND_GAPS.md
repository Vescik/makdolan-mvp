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
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Detailed contradiction detector output: `.ai/brain/domains/contradiction_report.md`.
Detailed knowledge gap detector output: `.ai/brain/domains/knowledge_gap_report.md`.

The detailed report from `MIP-E2-XDOMAIN-002` is the current source for contradiction IDs, checked domain-pair coverage, severity, likely impact, owner-domain routing, unresolved status, critical contradiction list, and recommended resolution queue. This file remains a high-level contradictions-and-gaps index.

The detailed report from `MIP-E2-XDOMAIN-003` is the current source for gap IDs, reviewed domain coverage, gap grouping, severity, recommended source, suggested owner role, blocking status, recommended resolution backlog, and Epic 3 readiness risks. This file keeps only a compact gap index to avoid duplicating detector detail.

## Contradictions Or Source Mismatches

| ID | Issue | Sources | Handling | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| `KD-CG-01` | Stack docs still include proposed language while implementation is already Expo React Native. | `project-context/TECH_STACK.md`, `docs/architecture/ADR-0001-cross-platform-stack.md`, `package.json`, `app/`, `src/` | Treat current implementation as shipped behavior; record ADR/status cleanup as open architecture question. | High | Current |
| `KD-CG-02` | Architecture docs describe future API/database/services, but current implementation is local mock/seed data. | `docs/architecture/ARCHITECTURE.md`, `docs/data/DATABASE_MODEL.md`, `src/domain/recommendations/` | Mark backend/database/service components as future architecture until approved and implemented. | High | Current |
| `KD-CG-03` | A Codex prompt convention document is referenced by prompts but missing in the checkout. | User prompt history, repo file inventory | Mark missing policy as operations/development gap; do not invent its contents. | High | Current |
| `KD-CG-04` | Product docs allow manual/default location, but shipped behavior remains fixed to controlled Rzeszow data. | `docs/product/MVP_SCOPE.md`, `docs/product/PRD.md`, `docs/product/USER_STORIES.md`, `src/screens/HomeBudgetScreen.tsx`, `.ai/brain/domains/product/decisions.md` | Treat manual location as unresolved Product scope; do not claim it is shipped or approved until Product reconciles the conflict. | Medium | Review soon |
| `KD-CG-05` | Safe reason chips were previously disputed, but Product Decisions v2 now approves up to 3 simple reason chips that do not expose scoring or source metadata. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/USER_STORIES.md`, `src/domain/recommendations/reasonChips.ts`, `src/domain/recommendations/reasonChips.test.ts`, `.ai/brain/domains/product/decisions.md` | Treat current safe reason chips as approved MVP behavior; require a new Product decision before expanding recommendation explanations. | High | Current |

## Knowledge Gaps

| ID | Gap | Affected domains | Source evidence | Status |
| --- | --- | --- | --- | --- |
| `KG-SOT-001` | Product Decision Board has not reconciled manual/default location behavior and shipped fixed Rzeszow behavior. | Product, UX, Development, Testing, Business | `.ai/brain/domains/knowledge_gap_report.md` | `blocking` |
| `KG-SOT-003` | Formal design-system, token, and component authority is missing. | Design, UX, Development, Testing | `.ai/brain/domains/knowledge_gap_report.md` | `blocking` |
| `KG-SOT-004` | Current architecture and future target architecture are not cleanly separated in canonical architecture docs. | Architecture, Development, Testing, Operations, Product | `.ai/brain/domains/knowledge_gap_report.md` | `blocking` |
| `KG-OWN-001` | Role-only owners are accepted for current Epic 2 artifacts; named Business decision makers, KPI owners, support owner, and launch approver remain future public/KPI-readiness evidence. | Business, Product, Operations, Testing | `.ai/brain/domains/knowledge_gap_report.md`; `docs/epics/epic-2/CLEAN_PASS_DECISIONS.md` | `future-readiness blocker` |
| `KG-REQ-001` | Numeric success thresholds and release-readiness criteria for MVP validation are missing. | Product, Business, Testing, Operations | `.ai/brain/domains/knowledge_gap_report.md` | `blocking` |
| `KG-REQ-002` | Controlled user-test results and UX research findings are deferred for MVP clean-pass scope; they remain required before validated user-value or market-readiness claims. | UX, Product, Business, Testing | `.ai/brain/domains/knowledge_gap_report.md`; `docs/epics/epic-2/CLEAN_PASS_DECISIONS.md` | `future-validation blocker` |
| `KG-DES-001` | Contrast, visible focus, touch-target, and native visual/accessibility evidence are not recorded. | Design, UX, Testing, Development | `.ai/brain/domains/knowledge_gap_report.md` | `blocking` |
| `KG-IMP-001` | Backend, API, provider, authentication, authorization, queue, and event contracts are missing because they are not shipped. | Architecture, Development, Testing, Operations, Product | `.ai/brain/domains/knowledge_gap_report.md` | `blocking` |
| `KG-TEST-001` | Automated browser route E2E, route smoke, and completed manual smoke evidence are missing. | Testing, Product, UX, Development, Operations | `.ai/brain/domains/knowledge_gap_report.md` | `blocking` |
| `KG-OPS-001` | Hosted preview, staging, production deployment, and production web hosting configuration are missing. | Operations, Testing, Product, Business | `.ai/brain/domains/knowledge_gap_report.md` | `blocking` |
| `KG-BIZ-001` | KPI formulas, data sources, targets, baselines, and review cadence are missing or `TBD`; role-only owners are accepted for current Epic 2 artifacts. | Business, Product, Testing, Operations | `.ai/brain/domains/knowledge_gap_report.md`; `docs/epics/epic-2/CLEAN_PASS_DECISIONS.md` | `measurement-readiness blocker` |
| `KG-E3-001` | Epic 3 retrieval output has no authority-aware JSON implementation, ranking contract, or validation harness yet. | Development, Operations, Testing, All domains | `.ai/brain/domains/knowledge_gap_report.md` | `blocks Epic 3 implementation readiness` |
