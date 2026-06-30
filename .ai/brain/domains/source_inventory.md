# Knowledge Source Inventory

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-knowledge-source-inventory` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Identifies and classifies repository sources that may feed Epic 2 Knowledge Domains. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-30 |
| review_after | 2026-07-30 |

## Inventory Rules

- Inventory records may describe a single file or a coherent source set.
- `created_date` is `TBD` unless the source itself or repository history clearly establishes it.
- `last_updated_date` is based on latest local git history where available.
- Source authority is classification, not endorsement. Generated, advisory, memory, and template sources may help discovery but do not override canonical docs, current source code, tests, or active epic workspaces.
- `.env*`, `node_modules/`, `dist/`, `.expo/`, and local runtime state were not read as knowledge sources.

## Source Inventory Table

| Source ID | Source name | Source type | Location | Owner | Created | Last updated | Domains | Key knowledge contained | Confidence | Freshness | Authority | Risks | Limitations | Source-of-truth recommendation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `KS-001` | Codex repository instructions | Governance file | `AGENTS.md` | Project maintainers | TBD | 2026-06-28 | Product, UX, Design, Architecture, Development, Testing, Operations, Business | Project mission, delivery workflow, validation rules, security/privacy, epic branch policy. | High | Current | Source of truth for Codex-facing repo behavior | Can drift from agent-neutral AI Brain files. | Codex-specific, not product behavior. | Keep canonical for Codex instructions; reconcile conflicts through source-of-truth map. |
| `KS-002` | README | Product/runtime overview | `README.md` | Project maintainers | TBD | 2026-06-26 | Product, UX, Development, Testing, Operations | MVP summary, local-first flow, out-of-scope features, install/run/verify commands. | High | Current | Supporting canonical overview | May lag detailed product docs. | Concise; not a full spec. | Use as quick entrypoint; verify details against product docs, source code, and tests. |
| `KS-003` | Product brief | Product context | `project-context/PRODUCT_BRIEF.md` | Product owner | TBD | 2026-06-23 | Product, UX, Business, Testing | Product idea, platforms, MVP scope, non-functional requirements. | Medium | Review soon | Supporting source | Mentions future location/provider caching and price observations beyond current shipped MVP. | Earlier context file; details may be superseded. | Use for product intent; defer to `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_DECISIONS.md`, and current implementation for shipped scope. |
| `KS-004` | Tech stack context | Architecture context | `project-context/TECH_STACK.md` | Architecture review board | TBD | 2026-06-23 | Architecture, Development, Operations | Candidate stacks and proposed Expo React Native recommendation. | Medium | Review soon | Supporting source | Says stack is proposed while implementation is already Expo React Native. | Not authoritative for shipped behavior by itself. | Treat as historical/supporting; ADR and current `package.json`/source code win. |
| `KS-005` | Test strategy context | Testing context | `project-context/TEST_STRATEGY.md` | Quality lead | TBD | 2026-06-23 | Testing, Development, Operations | Test pyramid and critical paths. | Medium | Review soon | Supporting source | Generic auth/API paths exceed current MVP. | Not an executable gate. | Use as broad test intent; validation profiles and scripts define current checks. |
| `KS-006` | Security/privacy context | Security context | `project-context/SECURITY_PRIVACY.md` | Security owner | TBD | 2026-06-23 | Product, Architecture, Development, Operations, Business | No-secret rules, privacy principles, data inventory. | High | Current | Canonical supporting source | Future backend/storage assumptions may exceed current local MVP. | Does not replace AGENTS or security preflight. | Keep as privacy source; use AGENTS and AI Brain security preflight for agent behavior. |
| `KS-007` | Product scope docs | Product source set | `docs/product/MVP_SCOPE.md`, `docs/product/PRD.md`, `docs/product/PRODUCT_DECISIONS.md`, `docs/product/USER_STORIES.md` | Product owner | TBD | 2026-06-25 | Product, UX, Testing, Business | MVP boundaries, accepted decisions, user stories, recommendation UI scope. | High | Current | Source of truth for product scope | PRD includes future-facing metrics and broader data direction. | Requires source code check for shipped behavior. | Use as canonical product source; source code/tests win for implemented behavior. |
| `KS-008` | Product checkpoint and backlog docs | Product planning set | `docs/product/PRODUCT_CHECKPOINT_2.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Product owner | TBD | 2026-06-26 | Product, UX, Testing, Business | Checkpoint outcomes, controlled test context, future backlog candidates. | Medium | Review soon | Advisory/planning source | Candidate backlog can be mistaken for committed scope. | Needs user-test evidence before promotion. | Use for planning only until decisions are promoted into product decision docs. |
| `KS-009` | Monetization plan | Business planning file | `docs/product/MONETIZATION_PLAN.md` | Business owner | TBD | 2026-06-23 | Business, Product | Monetization hypotheses and out-of-MVP business stance. | Medium | Review soon | Advisory/supporting source | Monetization can conflict with MVP out-of-scope boundaries if promoted prematurely. | No validated metrics or experiments. | Use as business hypothesis source; MVP scope wins for current product decisions. |
| `KS-010` | Architecture ADRs | Architecture decision set | `docs/architecture/ADR-0001-cross-platform-stack.md`, `ADR-0002-data-sources.md`, `ADR-0003-recommendation-engine.md` | Architecture review board | TBD | 2026-06-25 | Architecture, Development, Testing, Operations, Product | Accepted stack, data-source, and recommendation-engine decisions. | High | Current | Source of truth for architecture decisions | ADR status must stay aligned with implementation. | Limited to recorded ADR decisions. | Prefer ADRs over architecture summaries for accepted architecture. |
| `KS-011` | Architecture overview | Architecture planning file | `docs/architecture/ARCHITECTURE.md` | Architecture review board | TBD | 2026-06-23 | Architecture, Development, Operations, Testing | Target architecture, future backend/API/database/provider components. | Medium | Review soon | Supporting/future architecture source | Describes backend/API/database not currently shipped. | Future-oriented; may overstate current implementation. | Use for target architecture only; current source code and ADRs win for shipped state. |
| `KS-012` | Data and scoring docs | Data source set | `docs/data/DATA_STRATEGY.md`, `DATABASE_MODEL.md`, `MENU_SEED_FORMAT.md`, `PRICE_VERIFICATION_PROCESS.md`, `SCORING_MODEL.md`, `SCRAPING_POLICY.md` | Data/architecture owner | TBD | 2026-06-25 | Product, Architecture, Development, Testing, Operations, Business | Seed data policy, data model intent, scoring model, scraping constraints, verification process. | High | Current | Canonical data/scoring policy | Database/provider docs include future components not implemented. | Needs source/test check for shipped scoring behavior. | Use for data/scoring policy; current source/tests win when behavior differs. |
| `KS-013` | Testing docs | Testing source set | `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `USER_TESTING_PLAN.md`, `USER_TEST_FEEDBACK_TEMPLATE.md`, `docs/VERIFY_MATRIX.md` | Quality lead | TBD | 2026-06-26 | Testing, UX, Product, Operations | Manual smoke paths, controlled user testing process, verification matrix. | High | Current | Canonical testing support | User testing plan has no results artifact yet. | Web-only controlled testing for first user tests. | Use for test planning; validation profiles/scripts define required local checks. |
| `KS-014` | Implementation baseline and setup docs | Development/operations setup set | `docs/IMPLEMENTATION_BASELINE.md`, `docs/CODEX_PIPELINE_SETUP.md`, `docs/GITHUB_SETUP.md`, `docs/CONNECTORS_AND_MCP.md` | Engineering/operations owners | TBD | 2026-06-25 | Development, Operations, Testing | Baseline implementation notes, Codex/GitHub setup, connector/MCP guidance. | Medium | Review soon | Supporting source | Setup docs can lag current workflows and installed tools. | Not all setup steps are active requirements. | Use after checking active scripts/workflows and AGENTS. |
| `KS-015` | Project context doc | Project summary | `docs/project/MAKDOLAN_PROJECT_CONTEXT.md` | Project maintainers | TBD | 2026-06-26 | Product, Architecture, Development, Testing, Operations | Consolidated project context for Makdolan. | Medium | Review soon | Supporting source | Summary may duplicate or lag canonical docs. | Not a primary source of truth. | Use as navigation aid; verify claims against canonical docs/source. |
| `KS-016` | Review reports | Advisory review set | `docs/reviews/*.md`, `.ai/brain/reviews/*.md` | Review owners | TBD | 2026-06-25 to 2026-06-28 | Product, Architecture, Development, Testing, Operations, Business | Sprint, data/scoring, architecture, security, SDLC, DX, knowledge, and scalability review findings. | Medium | Review soon | Advisory source | Findings may be unaccepted or superseded. | Requires registry/status check before becoming policy. | Use only after checking `.ai/brain/governance/review-finding-registry.md`. |
| `KS-017` | Roadmap | Product/business roadmap | `docs/roadmap/ROADMAP.md` | Product owner | TBD | 2026-06-25 | Product, Business, Operations | Roadmap sequencing and future direction. | Medium | Review soon | Advisory/planning source | Roadmap items can be mistaken for committed scope. | Not a release gate. | Use for planning context; active epic/workspace and product decisions win. |
| `KS-018` | Epic branch and certification policy | Delivery governance set | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`, `docs/epics/README.md`, `docs/epics/_template/` | Operations owner | TBD | 2026-06-28 | Development, Testing, Operations | Epic branch lifecycle, local phase certificates, templates, publication/release gates. | High | Current | Source of truth for epic delivery policy | Templates are placeholders, not active state. | Local certificates are advisory publication gates. | Use as canonical delivery policy; active workspace files define current epic state. |
| `KS-019` | Epic 2 workspace | Active epic workspace | `docs/epics/epic-2/` | Makdolan maintainers | 2026-06-29 | 2026-06-29 | Product, UX, Design, Architecture, Development, Testing, Operations, Business | Epic 2 state, phases, acceptance, risks, rollback/release notes. | High | Current | Source of truth for Epic 2 local state | Phase certificate not created yet. | Local-only until policy allows push/PR. | Use as active Epic 2 workspace; do not push until certified. |
| `KS-020` | Knowledge Domains root | Layer 2 domain contracts | `.ai/brain/domains/` shared files | AI Brain maintainers | 2026-06-29 | 2026-06-29 | Product, UX, Design, Architecture, Development, Testing, Operations, Business | Domain schema, registry, policies, validation, contradictions/gaps, handoff, source inventory. | High | Current | Canonical routing/synthesis artifact | Domain summaries must not override original sources. | Generated/synthesized from source evidence. | Use to route future agents; verify important claims against cited sources. |
| `KS-021` | Per-domain Knowledge Domain files | Domain source set | `.ai/brain/domains/{product,ux,design,architecture,development,testing,operations,business}/` | Domain owner roles | 2026-06-29 | 2026-06-29 | Product, UX, Design, Architecture, Development, Testing, Operations, Business | Domain ownership, source maps, glossary, decisions, rules, dependencies, open questions, validation reports. | High | Current | Canonical Layer 2 synthesis | Risk of stale summaries after implementation changes. | Not original source of truth for product/code facts. | Use as domain entrypoints; refresh after source changes. |
| `KS-022` | AI Brain governance | Governance source set | `.ai/brain/governance/*.md` | AI Brain maintainers | TBD | 2026-06-29 | Development, Testing, Operations, Architecture | Source-of-truth map, validation profiles, health checks, security preflight, memory/retrieval contracts. | High | Current | Source of truth for AI Brain governance | May need update when scripts evolve. | Governance scope only; not product behavior. | Use for AI Brain workflow and source classification. |
| `KS-023` | AI Brain knowledge summaries | Knowledge summary set | `.ai/brain/knowledge/*.md` | AI Brain maintainers | TBD | 2026-06-29 | Product, Architecture, Development, Testing, Operations | Startup, product decisions, architecture principles, module catalog, testing map, risks, SDLC flow. | Medium | Current | Supporting summary source | Summaries can lag primary docs/code. | Not source of truth when primary docs exist. | Use for orientation; verify with canonical docs/source. |
| `KS-024` | AI Brain memory | Memory source set | `.ai/brain/memory/*.md`, `.ai/brain/memory/sprint-summaries/` | AI Brain maintainers | TBD | 2026-06-29 | Development, Testing, Operations, Architecture, Product | Implementation history, open decisions, sprint summaries. | Medium | Current | Memory source | Historical entries may be grandfathered or superseded. | Summaries, not primary specs. | Use for durable context and unresolved assumptions; source evidence wins. |
| `KS-025` | AI Brain planning and certification reports | Planning source set | `.ai/brain/planning/*.md`, `.ai/brain/certification/*.md` | AI Brain maintainers | TBD | 2026-06-28 | Development, Testing, Operations, Architecture | Readiness reports, certification reports, cleanup reports, discovery artifacts. | Medium | Review soon | Advisory/planning source | Task-specific reports can become stale after fixes. | Not active policy unless promoted. | Use as evidence trail; active governance/workspace docs win. |
| `KS-026` | AI Brain scripts | Tooling source set | `.ai/brain/scripts/*.mjs`, `.ai/brain/scripts/README.md` | AI Brain maintainers | TBD | 2026-06-29 | Development, Testing, Operations | Context, index, search, impact, health, smoke, automation, memory tooling. | High | Current | Source of truth for executable AI Brain behavior | Script behavior and docs can diverge. | Requires command validation. | Use scripts for actual local behavior; docs explain intent. |
| `KS-027` | Loop harness, templates, adapters | Workflow source set | `.ai/brain/loop-harness/`, `.ai/brain/templates/`, `.ai/brain/adapters/` | AI Brain maintainers | TBD | 2026-06-28 | Development, Testing, Operations | Goal contracts, maker-checker, handoffs, templates, adapter rules. | High | Current | Adapter/template source | Templates can be mistaken for active project state. | Scaffolding and workflow only. | Use to structure work; do not use templates as factual evidence. |
| `KS-028` | App route files | Source code set | `app/*.tsx`, `app/recommendations/[id].tsx`, `app/profile/preferences.tsx` | Engineering lead | TBD | 2026-06-26 | UX, Development, Testing | Expo Router route mapping for budget, preferences, results, details, profile preferences. | High | Current | Source of truth for shipped routing behavior | Route files are thin and delegate behavior. | Needs screen/component inspection for UI behavior. | Use as primary routing evidence. |
| `KS-029` | Recommendation domain code | Source code set | `src/domain/recommendations/*.ts` | Engineering lead | TBD | 2026-06-26 | Product, Architecture, Development, Testing, Business | Mock recommendation data, scoring, reason chips, tag labels, types. | High | Current | Source of truth for shipped recommendation behavior | Mock data is not production-verified. | Local deterministic baseline only. | Use as primary implementation evidence; compare against data/scoring docs. |
| `KS-030` | Recommendation and budget tests | Test source set | `src/domain/recommendations/*.test.ts`, `src/screens/budgetValidation.test.ts` | Quality lead | TBD | 2026-06-26 | Product, Development, Testing | Unit tests for scoring, reason chips, tag labels, and budget validation. | High | Current | Source of truth for tested behavior | Test coverage is not exhaustive. | Does not cover full UI/browser/native flows. | Use as high-confidence behavior evidence for tested logic. |
| `KS-031` | Screen implementation | Source code set | `src/screens/*.tsx`, `src/screens/budgetValidation.ts` | Engineering lead | TBD | 2026-06-26 | Product, UX, Development, Testing | Budget screen, preference screen, recommendation results/details, profile preferences, validation logic. | High | Current | Source of truth for shipped UI behavior | Needs visual/manual checks for layout/accessibility. | Native iOS/Android runtime not fully validated locally. | Use as primary UI implementation evidence. |
| `KS-032` | UI primitives | Source code set | `src/ui/*.tsx` | Design system owner | TBD | 2026-06-25 | Design, UX, Development, Testing | App shell, shared button, screen text primitives. | High | Current | Source of truth for current UI primitives | No dedicated design token system. | Small primitive set; not a full design system. | Use as current design implementation; mark design system as gap. |
| `KS-033` | Runtime and build config | Config source set | `package.json`, `package-lock.json`, `app.json`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.ts` | Engineering lead | TBD | 2026-06-28 | Architecture, Development, Testing, Operations | Dependencies, scripts, Expo config, TypeScript, ESLint, Vitest. | High | Current | Source of truth for local tooling/build configuration | Package versions can drift after install/update. | Does not define product behavior alone. | Use as canonical stack/tooling evidence. |
| `KS-034` | Root scripts and hooks | Tooling source set | `scripts/*.sh`, `scripts/*.mjs`, `scripts/hooks/pre-push` | Operations owner | TBD | 2026-06-28 | Development, Testing, Operations | Local verification, diff gate, epic start, certificate check, workflow linting, hooks. | High | Current | Source of truth for local workflow behavior | Hook install is optional. | Does not replace GitHub checks. | Use as executable local validation/publication evidence. |
| `KS-035` | GitHub workflow and repo automation files | CI/automation source set | `.github/workflows/*.yml`, `.github/pull_request_template.md`, `.github/ISSUE_TEMPLATE/*.yml`, `.github/dependabot.yml`, `.github/CODEOWNERS` | Operations owner | TBD | 2026-06-28 | Development, Testing, Operations | CI validation, Codex PR/review gates, epic PR gate, final certification, release workflow, templates, ownership. | High | Current | Source of truth for remote workflow definitions | Remote branch protection state is not visible locally. | Local files do not prove checks are enabled remotely. | Use for workflow definitions; verify remote settings before relying on protection. |
| `KS-036` | Knowledge base | Supporting knowledge set | `knowledge-base/` | Project maintainers | TBD | 2026-06-25 | Product, Architecture, Development | Architecture summary, decision links, glossary, knowledge-base README. | Medium | Review soon | Supporting source | Can duplicate or lag canonical docs. | Not comprehensive. | Use as secondary context; canonical docs/source win. |
| `KS-037` | Local Codex and skill config | Adapter/tooling set | `.codex/`, `.agents/skills/` | Tooling maintainers | TBD | 2026-06-28 | Development, Operations | Codex local state docs, automation notes, local skills. | Medium | Review soon | Adapter/supporting source | Local state may be machine-specific. | Not project/product source of truth. | Use only for local workflow capability; AGENTS/AI Brain governance win. |
| `KS-041` | App icon and favicon assets | Release/brand asset source set | `app.json`, `assets/icon.png`, `assets/android-icon-foreground.png`, `assets/android-icon-background.png`, `assets/android-icon-monochrome.png`, `assets/favicon.png` | Design system owner; Operations owner | TBD | 2026-06-30 | Design, Operations, Testing, Development | Expo app icon, Android adaptive icon foreground/background/monochrome, adaptive background color, and web favicon configuration. | High | Current | Current implementation evidence | Configured assets do not prove native launcher, adaptive icon, favicon rendering, or formal brand approval. | Release identity evidence only; not a reusable in-app icon system or formal brand standard. | Use with Design component/token maps for current release asset evidence; require visual/native smoke and brand review before release-readiness claims. |
| `KS-038` | External dependency tree | Excluded runtime dependency set | `node_modules/` | Package maintainers external to repo | TBD | Local install state | Irrelevant | Installed package source and docs. | Low | TBD | Excluded/irrelevant | Huge, external, generated by install, not Makdolan source knowledge. | May contain third-party docs unrelated to project facts. | Do not feed Epic 2 domains except through `package.json` dependency names. |
| `KS-039` | Generated build and local runtime output | Excluded generated set | `dist/`, `.expo/` | Local tooling | TBD | Local generated state | Irrelevant | Web export output and local Expo state. | Low | TBD | Generated/irrelevant | Can be stale and environment-specific. | Not source-of-truth. | Exclude from domain knowledge; regenerate for validation only. |
| `KS-040` | Local environment files | Excluded secret-bearing set | `.env*` if present locally | Local developer | TBD | Local state | Irrelevant | Secret-bearing environment configuration. | TBD | TBD | Excluded/secret | May contain credentials. | Must not be read or copied. | Never feed Epic 2 artifacts; use secret scanning only without exposing values. |

## source_inventory.json Structure

The machine-readable source inventory uses this shape:

```json
{
  "schema_version": "1.0",
  "inventory_id": "epic2-knowledge-source-inventory",
  "last_updated": "2026-06-30",
  "source_classes": ["canonical", "source_code", "test", "config", "adapter", "memory", "advisory", "generated", "template", "archive", "excluded"],
  "sources": [
    {
      "id": "KS-001",
      "name": "Codex repository instructions",
      "type": "Governance file",
      "location": "AGENTS.md",
      "owner": "Project maintainers",
      "created_date": "TBD",
      "last_updated_date": "2026-06-28",
      "related_domains": ["Product", "UX", "Design", "Architecture", "Development", "Testing", "Operations", "Business"],
      "key_knowledge": "Project mission, delivery workflow, validation rules, security/privacy, epic branch policy.",
      "confidence": "High",
      "freshness": "Current",
      "authority_level": "source_of_truth",
      "source_class": "canonical",
      "risks": ["Can drift from agent-neutral AI Brain files."],
      "limitations": ["Codex-specific, not product behavior."],
      "source_of_truth_recommendation": "Keep canonical for Codex instructions; reconcile conflicts through source-of-truth map."
    }
  ],
  "missing_sources": [],
  "conflicting_sources": [],
  "deprecated_source_candidates": [],
  "recommended_source_of_truth": []
}
```

The complete machine-readable inventory is `.ai/brain/domains/source_inventory.json`. Per-domain `source_map.json` files keep their existing domain-specific shape and must not copy the inventory-level `missing_sources`, `conflicting_sources`, `deprecated_source_candidates`, or `recommended_source_of_truth` sections.

## Missing Source List

| Missing source | Affected domains | Why it matters | Status |
| --- | --- | --- | --- |
| Controlled user-test result summary | Product, UX, Testing, Business | User testing plan exists, but no result artifact validates user comprehension or usefulness. | `TBD` |
| Dedicated design system/tokens/visual QA baseline | Design, UX, Development, Testing | Current UI primitives exist, but no formal design-system source or screenshot baseline exists. | `TBD` |
| Native iOS/Android production release path | Operations, Testing, Architecture | Expo start scripts exist, but no EAS/native production release instructions or native project folders exist. | `TBD` |
| Business metrics and monetization validation | Business, Product | Business hypotheses exist, but no analytics/result evidence validates them. | `TBD` |
| Backend/API contract and database implementation docs for shipped code | Architecture, Development, Operations, Testing | Architecture/data docs describe future services, but the current MVP is local-only. | `TBD` |
| GitHub issue/task descriptions | Product, Development, Testing, Operations | Issue templates exist locally, but actual issue content is not available in the repository checkout. | `TBD` |
| Design mockups or research artifacts | UX, Design, Product | No visual design artifacts, wireframes, or user research reports were found locally. | `TBD` |
| Production deployment/hosting configuration | Operations | No production hosting or deployment config beyond GitHub workflows and local Expo export was found. | `TBD` |

## Conflicting Source List

| Conflict ID | Sources | Issue | Handling |
| --- | --- | --- | --- |
| `KS-CONFLICT-01` | `project-context/TECH_STACK.md`, `docs/architecture/ADR-0001-cross-platform-stack.md`, `package.json`, `app/`, `src/` | Tech stack context says Expo is proposed, while implementation and ADR establish Expo React Native as current. | Treat source code, `package.json`, and ADR as current; use tech stack context as historical/supporting. |
| `KS-CONFLICT-02` | `docs/architecture/ARCHITECTURE.md`, `docs/data/DATABASE_MODEL.md`, `src/domain/recommendations/`, `src/screens/` | Architecture/data docs describe future API/database/provider services, while shipped MVP is local deterministic code. | Mark backend/database/provider content as future architecture unless implemented or accepted in a later phase. |
| `KS-CONFLICT-03` | `project-context/PRODUCT_BRIEF.md`, `docs/product/MVP_SCOPE.md`, `README.md`, source code | Product brief includes broader location/provider/user-observation scope, while current README/source code describe local mock/seed MVP. | Use MVP scope and current source code for shipped behavior; keep broader items as future context. |

## Deprecated Source Candidates

| Candidate | Reason | Recommendation |
| --- | --- | --- |
| `project-context/TECH_STACK.md` proposed-stack status | Implementation and ADR have advanced beyond proposed status. | Update or mark as historical/supporting in a later cleanup. |
| `docs/architecture/ARCHITECTURE.md` backend/API/database sections | Useful target architecture, but not current shipped architecture. | Split current vs future architecture or add freshness notes. |
| Historical domain compatibility files such as `source-map.md`, `decision-log.md`, `dependencies.md`, `open-questions.md`, `validation-report.md` | Normalized snake_case files now exist for Epic 2/Epic 3. | Keep temporarily for compatibility; future cleanup may archive after consumers migrate. |
| `.ai/brain/planning/*.md` task reports | Task-specific reports may become stale after implementation. | Keep as advisory evidence; do not use as primary source of truth. |
| `dist/` and `.expo/` local output | Generated/local runtime state. | Exclude from knowledge sources; regenerate only for validation. |

## Recommended Source-Of-Truth List

| Area | Recommended source of truth | Supporting sources |
| --- | --- | --- |
| Codex behavior | `AGENTS.md`, `.ai/brain/adapters/codex.md` | `.ai/brain/agent-start.md`, `.ai/brain/knowledge/agent-session-start.md` |
| Product scope | `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_DECISIONS.md`, source code for shipped behavior | `docs/product/PRD.md`, `README.md`, `project-context/PRODUCT_BRIEF.md` |
| UX behavior | `src/screens/`, `app/`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Product docs and controlled testing plan |
| Design implementation | `src/ui/`, `src/screens/`, `app/_layout.tsx`, `app.json`, `assets/` | Design domain files, UX docs, and manual visual/native smoke evidence when available |
| Architecture decisions | `docs/architecture/ADR-*.md`, `package.json`, source code | `docs/architecture/ARCHITECTURE.md`, `knowledge-base/architecture.md` |
| Data and scoring | `docs/data/SCORING_MODEL.md`, `src/domain/recommendations/`, recommendation tests | Data strategy and menu seed docs |
| Testing gates | `.ai/brain/governance/validation-profiles.md`, `scripts/diff-gate.sh`, `package.json`, `.github/workflows/verify-mobile-web.yml` | `docs/testing/`, `docs/VERIFY_MATRIX.md` |
| Operations and release gates | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`, `.github/workflows/*.yml`, root scripts | Active epic workspace |
| Business assumptions | `docs/product/MONETIZATION_PLAN.md`, `docs/product/PRD.md` | Product decisions and future user-test/analytics results |
| Epic 2 state | `docs/epics/epic-2/`, `.ai/brain/domains/` | AI Brain memory and planning reports |
