# Knowledge Domain Source Audit

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-knowledge-domains-source-audit` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Records source inventory used to populate initial Knowledge Domains. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

Detailed inventory: `.ai/brain/domains/source_inventory.md` and `.ai/brain/domains/source_inventory.json`.

| Source group | Paths | Domain usage | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| AI Brain governance | `.ai/brain/agent-start.md`, `.ai/brain/README.md`, `.ai/brain/governance/*.md` | Cross-domain source rules, validation, security, memory, retrieval. | High | Current |
| AI Brain knowledge | `.ai/brain/knowledge/*.md` | Startup, product, architecture, module, testing, risk summaries. | High for summaries; source docs still win. | Current |
| Epic 2 planning evidence | `.ai/brain/planning/EPIC2_KNOWLEDGE_DISCOVERY_REPORT.md`, recheck, certificate. | Advisory setup context and known gaps. | Medium | Current |
| Product docs | `docs/product/*.md`, `project-context/PRODUCT_BRIEF.md` | Product, UX, Business, Testing. | High for approved product facts. | Current |
| Architecture/data docs | `docs/architecture/*.md`, `docs/data/*.md`, `project-context/TECH_STACK.md` | Architecture, Development, Operations, Testing. | High for ADR/data policy; medium where future-oriented. | Current |
| Testing docs | `docs/testing/*.md`, `project-context/TEST_STRATEGY.md`, `docs/VERIFY_MATRIX.md` | Testing, UX, Operations. | High for current validation intent. | Current |
| Source code and tests | `app/`, `src/`, `package.json`, `vitest.config.ts` | Current implementation behavior. | High | Current |
| CI/tooling | `.github/workflows/`, `scripts/`, `.codex/`, `.agents/skills/` | Operations, Testing, Development. | High for current local/CI behavior. | Current |
| Knowledge base | `knowledge-base/` | Supporting glossary and architecture summaries. | Medium | Current |

## Audit Notes

- `.env.local` exists locally but was not read and must never be copied into AI Brain artifacts.
- Generated indexes and context packs are discovery aids only.
- Review reports are advisory unless accepted in `.ai/brain/governance/review-finding-registry.md`.
- The detailed source inventory records missing sources, conflicts, deprecated candidates, and recommended source-of-truth paths.
