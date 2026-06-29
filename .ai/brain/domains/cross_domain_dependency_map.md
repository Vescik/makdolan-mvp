# Cross-Domain Dependency Model

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-cross-domain-dependencies` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines dependency routing between Knowledge Domains for impact analysis and future agent retrieval. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Relationship | Source domain | Target domain | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| MVP scope drives UX flows. | Product | UX | `docs/product/MVP_SCOPE.md`, `app/`, `src/screens/` | High | Current |
| Product scope constrains design surface and hidden-field exposure. | Product | Design | `docs/product/MVP_SCOPE.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/screens/` | High | Current |
| Product data-source and recommendation boundaries constrain architecture choices. | Product | Architecture | `docs/architecture/ADR-0002-data-sources.md`, `docs/architecture/ADR-0003-recommendation-engine.md`, `docs/data/SCORING_MODEL.md` | High | Current |
| Product boundaries constrain implementation and tests. | Product | Development, Testing | `docs/product/PRODUCT_DECISIONS.md`, `docs/data/SCORING_MODEL.md` | High | Current |
| Product readiness claims depend on operational publication and release gates. | Product | Operations | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| UX research informs backlog promotion. | UX | Product, Business, Development | `docs/testing/USER_TESTING_PLAN.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |
| Design gaps affect UX and development risk. | Design | UX, Development, Testing | `src/ui/`, `src/screens/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon |
| ADRs and architecture docs constrain implementation. | Architecture | Development, Operations | `docs/architecture/`, `project-context/TECH_STACK.md` | High | Current |
| Validation profiles gate every domain change. | Testing | All domains | `.ai/brain/governance/validation-profiles.md`, `scripts/diff-gate.sh` | High | Current |
| Operations controls automation, CI, release, and security preflight. | Operations | Development, Testing, Business | `.ai/brain/governance/security-preflight.md`, `.github/workflows/` | High | Current |
| Business hypotheses must not expand MVP scope by themselves. | Business | Product, Architecture | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRODUCT_DECISIONS.md` | High | Current |

## Impact Rule

Before changing a domain, inspect its upstream dependencies and validate downstream effects using the stricter affected validation profile.
