# Intelligence Layer Validation Checklist

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-validation-checklist` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines validation expectations for Epic 3 Intelligence Layer contracts and later implementation phases. |
| domain | AI Brain validation |
| created | 2026-07-02 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-02 |

## Phase 01 Contract Checklist

Phase 01 passes when all required files exist:

- `.ai/brain/intelligence/README.md`
- `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.md`
- `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.yaml`
- `.ai/brain/intelligence/retrieval/retrieval_record.schema.json`
- `.ai/brain/intelligence/retrieval/ranking_policy.md`
- `.ai/brain/intelligence/retrieval/search_examples.md`
- `.ai/brain/intelligence/context/context_packet.schema.json`
- `.ai/brain/intelligence/context/packet_examples.md`
- `.ai/brain/intelligence/impact/impact_report.schema.json`
- `.ai/brain/intelligence/impact/dependency_reasoning_policy.md`
- `.ai/brain/intelligence/impact/impact_examples.md`
- `.ai/brain/intelligence/validation/validation_checklist.md`
- `.ai/brain/intelligence/handoff/epic_4_handoff_packet.md`

Phase 01 schemas must preserve:

- Source path.
- Source ID.
- Source class.
- Authority.
- Confidence.
- Freshness.
- Domain.
- Owner role.
- Validation status.
- Contradictions.
- Gaps.
- Lifecycle status.
- Generated timestamp.
- Generated-by metadata.

Phase 01 capability schemas must also expose the checker-required contract fields:

- `context/context_packet.schema.json`: `objective`, `intent`, `relevant_domains`, `source_evidence`, `ranked_results`, `dependencies`, `contradictions`, `gaps`, `open_questions`, `validation_requirements`, and `stop_conditions`.
- `impact/impact_report.schema.json`: `change_target`, `affected_domains`, `direct_impacts`, `indirect_impacts`, `dependency_paths`, `risks`, `blockers`, `gaps`, `contradictions`, `validation_requirements`, and `confidence`.

Phase 01 must not add:

- Retrieval engine implementation.
- Ranking engine implementation.
- Context packet generator implementation.
- Impact traversal implementation.
- Runtime feature code.
- Remote services.
- Embeddings.
- Vector databases.
- MCP servers.
- External APIs.
- Autonomous SDLC behavior.

## Recommended Phase 01 Checks

Run the AI Brain Governance validation profile:

```bash
npm run brain:health
npm run brain:index
git diff --check
bash scripts/diff-gate.sh
```

Also run JSON parse and field coverage checks for the capability schemas when Phase 01 contracts change.

Skip app-specific validation only when no app source, tests, routes, package scripts, app config, build config, or runtime behavior changed.

## Phase 02 Retrieval Checklist

Phase 02 implements source-aware retrieval and JSON search output. Validate that:

- JSON search records conform to `retrieval/retrieval_record.schema.json`.
- Human-readable search behavior remains available unless explicitly changed.
- Results preserve source class, authority, confidence, freshness, owner role, domain, contradictions, gaps, and validation metadata.
- Generated output does not overwrite canonical source files.
- No remote services, embeddings, vector DB, MCP, or external APIs are added.

Required Phase 02 checks:

```bash
node --check .ai/brain/scripts/search-brain.mjs
node --check .ai/brain/scripts/validate-search-json.mjs
npm run brain:search -- "budget" --limit=3
npm --silent run brain:search -- "budget" --limit=3 --json
npm run brain:search:validate
jq empty .ai/brain/intelligence/retrieval/retrieval_record.schema.json
npm run brain:index
npm run brain:health
git diff --check
bash scripts/diff-gate.sh
```

Phase 02 must preserve these future boundaries:

- Do not implement Phase 03 authority-aware ranking.
- Do not implement Phase 04 context packet generation.
- Do not implement Phase 05 impact/dependency traversal.

## Phase 03 Ranking Checklist

Phase 03 will implement authority-aware ranking. It should validate that:

- Canonical/source-code/test evidence ranks ahead of generated/advisory/memory artifacts when relevance is equivalent.
- Ranking downgrades stale, low-confidence, contradicted, blocked, or `TBD` sources.
- `rank_explanation` is emitted for auditable deterministic ordering.
- Contradictions and gaps remain visible even when lower ranked.

Required Phase 03 checks:

```bash
node --check .ai/brain/scripts/search-brain.mjs
node --check .ai/brain/scripts/validate-search-json.mjs
npm run brain:search -- "budget" --limit=3
npm --silent run brain:search -- "Product MVP budget recommendation" --limit=5 --json
npm run brain:search:validate
jq empty .ai/brain/intelligence/retrieval/retrieval_record.schema.json
npm run brain:index
npm run brain:health
git diff --check
bash scripts/diff-gate.sh
```

Phase 03 must not add:

- Phase 04 context packet generation.
- Phase 05 impact/dependency traversal.
- Remote services, embeddings, vector DB, MCP, external APIs, or autonomous SDLC behavior.

## Phase 04 Context Packet Checklist

Phase 04 implements deterministic local context packet generation. Validate that:

- Existing Markdown `npm run brain:context -- "task" --phase=DISCOVER` behavior remains available.
- Structured JSON packets are available with `npm --silent run brain:context -- "task" --json --mode=maker|checker`.
- Maker and Checker packets conform to `context/context_packet.schema.json`.
- Packets consume Phase 03 ranked JSON retrieval output.
- Packets include packet ID, generated timestamp, objective, intent type, mode, relevant domains, source evidence, ranked results, facts, constraints, dependencies already present in retrieved evidence metadata, contradictions, gaps, open questions, assumptions not allowed, validation requirements, tests/checks, stop conditions, human review requirement, safe-to-proceed flag, confidence summary, freshness summary, missing metadata, suggested next files, and warnings.
- Maker packets emphasize implementation context, constraints, validation, open questions, and stop conditions.
- Checker packets emphasize source evidence, contradictions, gaps, stale/weak evidence, validation requirements, assumptions not allowed, human review, and acceptance-gate risks.
- Packets preserve `TBD`, unknown, stale, weak, contradicted, blocked, and missing metadata.
- Packets remain task-start maps and do not become source-of-truth replacements.
- Phase 05 impact/dependency traversal remains unimplemented.

Required Phase 04 checks:

```bash
node --check .ai/brain/scripts/create-context-pack.mjs
node --check .ai/brain/scripts/validate-context-packet.mjs
npm run brain:context -- "Phase 04 markdown smoke" --phase=DISCOVER --output=/tmp/makdolan-phase04-context-smoke.md
npm --silent run brain:context -- "Product MVP budget recommendation" --json --mode=maker --intent=implementation --domain=Product --limit=5
npm --silent run brain:context -- "Testing coverage smoke diff gate" --json --mode=checker --intent=review --domain=Testing --limit=5
npm run brain:context:validate
jq empty .ai/brain/intelligence/context/context_packet.schema.json
npm run brain:search:validate
npm run brain:index
npm run brain:health
git diff --check
bash scripts/diff-gate.sh
```

Phase 04 must not add:

- Phase 05 impact/dependency traversal.
- Remote services, embeddings, vector DB, MCP, external APIs, or autonomous SDLC behavior.

## Phase 05 Impact Checklist

Phase 05 implements deterministic local impact/dependency reasoning. Validate that:

- Reports conform to `impact/impact_report.schema.json`.
- Reports preserve dependency IDs, relationship IDs, source paths, owner roles, confidence, and high-impact flags.
- Reports include query, change target, target domain, target entity type, impact summary, affected domains, direct impacts, indirect impacts, dependency paths, high-impact dependencies, hidden dependencies, circular dependencies, weak-evidence dependencies, missing-owner dependencies, risks, blockers, gaps, contradictions, open questions, validation requirements, tests/checks, operations checks, business impacts, release-readiness warnings, confidence summary, freshness summary, metadata missing, suggested next files, assumptions not allowed, stop conditions, safe-to-proceed, and human-review flags.
- Reports separate direct impacts from indirect impacts.
- Reports use `.ai/brain/domains/cross_domain_dependency_map.json` and `.ai/brain/domains/epic_3_impact_analysis_seed_map.json`.
- Reports normalize semicolon-combined seed domains into deterministic single-domain graph edges and report values.
- Reports surface contradictions, knowledge gaps, weak evidence, missing owners, hidden dependencies, and circular dependencies when local data matches the target.
- Release-readiness output distinguishes local validation from integration validation, staging readiness, production readiness, and unknown readiness.
- Reports include validation recommendations and stop conditions.
- Reports remain generated/advisory until direct source inspection confirms findings.
- Existing human-readable `brain:search`, JSON search, ranked JSON retrieval, Markdown context packets, and Maker/Checker JSON context packets remain available.

Required Phase 05 checks:

```bash
node --check .ai/brain/scripts/analyze-impact.mjs
node --check .ai/brain/scripts/validate-impact-analysis.mjs
npm run brain:impact -- "Phase 05 markdown smoke" --output=/tmp/makdolan-phase05-impact-smoke.md
npm --silent run brain:impact -- "Budget-first search product feature change" --json --target=product-feature-001 --entity-type=feature --domain=Product --depth=2
npm --silent run brain:impact -- "KC-006 future Architecture services conflict" --json --target=future-service-contract --entity-type=api --domain=Architecture --depth=2
npm --silent run brain:impact -- "KG-IMP-001 backend API provider contracts missing" --json --target=backend-api-contract --entity-type=api --domain=Architecture --depth=3
npm run brain:impact:validate
npm --silent run brain:impact -- "Operations release readiness production deployment observability native release" --json --target=release-readiness --entity-type=release --domain=Operations --mode=checker --depth=3
npm run brain:search -- "budget" --limit=3
npm --silent run brain:search -- "Product MVP budget recommendation" --limit=5 --json
npm run brain:search:validate
npm run brain:context -- "Phase 05 markdown context smoke" --phase=DISCOVER --output=/tmp/makdolan-phase05-context-smoke.md
npm --silent run brain:context -- "Testing coverage smoke diff gate" --json --mode=checker --intent=review --domain=Testing --limit=5
npm run brain:context:validate
jq empty .ai/brain/intelligence/impact/impact_report.schema.json
npm run brain:index
npm run brain:health
git diff --check
bash scripts/diff-gate.sh
```

Phase 05 must not add:

- Runtime search evolution, feedback logging, or automatic query learning.
- Epic 4 Agent Harness behavior.
- Remote services, embeddings, vector DB, MCP, external APIs, or autonomous SDLC behavior.
- Source-of-truth overwrites for Epic 2 dependency maps, seed maps, contradiction reports, gap reports, or domain quality reports.

## Phase 06 Search Evolution And Final Validation Checklist

Phase 06 adds search-evolution policy artifacts and final local validation reporting. Validate that:

- `.ai/brain/intelligence/search_evolution/README.md` exists.
- `.ai/brain/intelligence/search_evolution/failed_queries.jsonl` exists and uses JSONL records.
- `.ai/brain/intelligence/search_evolution/search_feedback_log.jsonl` exists and uses JSONL records.
- `.ai/brain/intelligence/search_evolution/synonym_map.yaml` exists as a curated advisory map, not runtime learning state.
- `.ai/brain/intelligence/search_evolution/query_improvement_policy.md` defines failed, weak, stale, contradictory, low-confidence, and no-result query signals.
- `.ai/brain/intelligence/search_evolution/retrieval_metrics.md` records deterministic local validation metrics and known limits.
- `.ai/brain/intelligence/search_evolution/search_evolution_backlog.md` records future approved hardening work.
- `.ai/brain/intelligence/validation/epic_3_final_validation_report.md` exists.
- `.ai/brain/intelligence/validation/epic_3_acceptance_report.md` exists.
- `.ai/brain/intelligence/validation/intelligence_capability_matrix.md` exists.
- `.ai/brain/intelligence/handoff/epic_4_handoff_packet.md` is final, not a placeholder.
- Existing human-readable search, JSON search, ranked retrieval, Maker/Checker context packets, and impact reports remain available.
- No runtime product code is changed.
- No runtime search logging is enabled by default.
- No automatic synonym application or automatic feedback learning is enabled.
- Local validation is distinguished from PR, merge, production, native, public, and final release readiness.

Required Phase 06 checks:

```bash
node --check .ai/brain/scripts/smoke-check.mjs
npm run brain:smoke
npm run brain:search:validate
npm run brain:context:validate
npm run brain:impact:validate
npm --silent run brain:search -- "Product MVP budget recommendation" --limit=3 --json
npm --silent run brain:search -- "UX budget flow screen state" --limit=3 --json
npm --silent run brain:search -- "Design Button component token" --limit=3 --json
npm --silent run brain:search -- "Architecture backend service boundary" --limit=3 --json
npm --silent run brain:search -- "Development API map package scripts" --limit=3 --json
npm --silent run brain:search -- "Testing coverage smoke diff gate" --limit=3 --json
npm --silent run brain:search -- "Operations release rollback certificate" --limit=3 --json
npm --silent run brain:search -- "Business KPI monetization hypothesis" --limit=3 --json
npm --silent run brain:search -- "KC-006 future Architecture services conflict" --limit=3 --json
npm --silent run brain:search -- "KG-IMP-001 backend API provider contracts missing" --limit=3 --json
node -e 'const { spawnSync } = require("node:child_process"); const q = `nr${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`; const r = spawnSync("npm", ["--silent", "run", "brain:search", "--", q, "--limit=3", "--json"], { encoding: "utf8" }); if (r.status !== 0) process.exit(r.status); const j = JSON.parse(r.stdout); if (j.result_count !== 0) process.exit(1); console.log("dynamic no-result search: PASS");'
npm --silent run brain:context -- "Epic 3 final Maker handoff" --json --mode=maker --intent=handoff --domain=Product --limit=5
npm --silent run brain:context -- "Epic 3 final Checker handoff" --json --mode=checker --intent=review --domain=Testing --limit=5
npm --silent run brain:impact -- "Epic 3 final handoff readiness and release validation" --json --target=epic-3-final-validation --entity-type=release --domain=Operations --mode=checker --depth=3
npm run brain:index
npm run brain:health
git diff --check
bash scripts/diff-gate.sh
```

Phase 06 must not add:

- Runtime product behavior.
- Runtime search feedback logging unless explicitly approved in a later phase.
- Automatic query learning or learned ranking behavior.
- Epic 4 Agent Harness behavior.
- Epic 5 behavior.
- Remote services, embeddings, vector DB, MCP, external APIs, or autonomous SDLC behavior.
- Source-of-truth overwrites for Epic 2 domain artifacts.
