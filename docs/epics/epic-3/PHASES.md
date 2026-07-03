# Epic Phases

Use this file to track phase planning, local certification status, and GitHub PR status.

## Phase Index

| Phase number | Phase name | Goal | Expected files/components | Acceptance criteria | Required tests | Local certificate status | GitHub PR status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `phase-01` | `intelligence-layer-contracts` | Create local source-aware Intelligence Layer contracts without runtime implementation. | `.ai/brain/intelligence/`, AI Brain index, memory, epic workspace | Required contract files exist; schemas preserve source-aware metadata and checker-required context/impact fields; no runtime code is added. | `jq empty`, schema field coverage check, `npm run brain:health`, `npm run brain:index`, `git diff --check`, `bash scripts/diff-gate.sh` | `certified` | `not-opened` |
| `phase-02` | `source-aware-retrieval` | Extend local Brain search with deterministic JSON retrieval output and source metadata enrichment. | `.ai/brain/scripts/search-brain.mjs`, `.ai/brain/scripts/validate-search-json.mjs`, `.ai/brain/intelligence/retrieval/`, `.ai/brain/intelligence/validation/`, AI Brain index, memory | Human-readable search still works; `--json` mode returns retrieval envelope/results with source metadata, contradictions, gaps, and eight-domain coverage; no Phase 03/04/05 behavior is added. | `node --check`, text search smoke, JSON search smoke, `npm run brain:search:validate`, `jq empty`, `npm run brain:health`, `npm run brain:index`, `git diff --check`, `bash scripts/diff-gate.sh` | `certified` | `not-opened` |
| `phase-03` | `authority-aware-ranking` | Rank JSON retrieval results deterministically using source authority, source class, confidence, freshness, validation status, contradictions, gaps, and metadata completeness. | `.ai/brain/scripts/search-brain.mjs`, `.ai/brain/scripts/validate-search-json.mjs`, `.ai/brain/intelligence/retrieval/`, `.ai/brain/intelligence/validation/`, AI Brain index, memory | JSON results include ranking fields and deterministic ranking; canonical/current/high-confidence evidence outranks generated/advisory/stale/weak evidence when returned; contradictions and gaps remain visible; no Phase 04/05 behavior is added. | `node --check`, text search smoke, ranked JSON smoke, `npm run brain:search:validate`, `jq empty`, `npm run brain:health`, `npm run brain:index`, `git diff --check`, `bash scripts/diff-gate.sh` | `certified` | `not-opened` |
| `phase-04` | `structured-context-packets` | Generate deterministic Maker and Checker context packets from Phase 03 ranked retrieval output. | `.ai/brain/scripts/create-context-pack.mjs`, `.ai/brain/scripts/validate-context-packet.mjs`, `.ai/brain/intelligence/context/`, `.ai/brain/intelligence/validation/`, AI Brain index, memory | `brain:context --json` outputs schema-backed packets with ranked evidence, facts, constraints, dependencies from retrieved metadata, contradictions, gaps, open questions, assumptions, validation requirements, stop conditions, summaries, missing metadata, warnings, and Phase 05 guardrails. | `node --check`, Markdown context smoke, Maker JSON smoke, Checker JSON smoke, `npm run brain:context:validate`, `npm run brain:search:validate`, `jq empty`, `npm run brain:health`, `npm run brain:index`, `git diff --check`, `bash scripts/diff-gate.sh` | `certified` | `not-opened` |
| `phase-05` | `impact-dependency-reasoning` | Generate deterministic local impact/dependency reports from Epic 2 dependency maps, impact seed maps, ranked retrieval/context contracts, contradictions, gaps, and domain quality metadata. | `.ai/brain/scripts/analyze-impact.mjs`, `.ai/brain/scripts/validate-impact-analysis.mjs`, `.ai/brain/intelligence/impact/`, `.ai/brain/intelligence/validation/`, `package.json`, AI Brain index, memory | `brain:impact --json` outputs schema-backed reports with direct/indirect impacts, affected domains, dependency paths, high-impact/hidden/circular/weak-evidence/missing-owner dependency sections, gaps, contradictions, validation requirements, release-readiness warnings, advisory source-of-truth guardrails, normalized single-domain graph edges, and Phase 06/Epic 4 guardrails. | `node --check`, Markdown impact smoke, Product/contradiction/gap/domain-normalization JSON smokes, `npm run brain:impact:validate`, `npm run brain:search:validate`, `npm run brain:context:validate`, `jq empty`, `npm run brain:health`, `npm run brain:index`, `git diff --check`, `bash scripts/diff-gate.sh` | `certified` | `not-opened` |
| `phase-06` | `search-evolution-final-validation` | Add search-evolution policy/log artifacts, final validation reports, acceptance report, capability matrix, and final Epic 4 handoff packet. | `.ai/brain/intelligence/search_evolution/`, `.ai/brain/intelligence/validation/`, `.ai/brain/intelligence/handoff/`, `.ai/brain/scripts/smoke-check.mjs`, epic workspace, AI Brain index, memory | Search-evolution artifacts record improvement signals without runtime logging; final validation covers eight domains plus contradiction/gap/no-result/context/impact paths; acceptance report distinguishes local PASS from PR/final release readiness; no product runtime/Epic 4 behavior is added. | `node --check`, `npm run brain:smoke`, `npm run brain:search:validate`, `npm run brain:context:validate`, `npm run brain:impact:validate`, final query smokes, `npm run brain:index`, `npm run brain:health`, `git diff --check`, `bash scripts/diff-gate.sh` | `certified` | `not-opened` |

## Phase Template

### phase-01-intelligence-layer

| Field | Value |
| --- | --- |
| Phase number | `phase-01` |
| Phase name | `intelligence-layer-contracts` |
| Goal | Create stable local contracts for retrieval, ranking policy, context packets, impact reports, validation, and Epic 4 handoff. |
| Owner | `AI Brain maintainers` |
| Status | `certified` |
| Local certificate path | `certificates/phase-01-certificate.json` |
| GitHub PR URL | `not-opened` |

#### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/intelligence/` | Add Phase 01 contracts, schemas, policy docs, examples, validation checklist, and Epic 4 handoff placeholder. | Contract-only; no runtime feature code. |
| `.ai/brain/index/` | Refresh generated index so Intelligence Layer files are discoverable. | Generated artifact. |
| `.ai/brain/memory/implementation-history.md` | Record durable memory for Phase 01. | Memory does not override canonical docs. |
| `docs/epics/epic-3/` | Create and populate active Epic 3 workspace. | Local source of truth for epic state. |

#### Acceptance Criteria

- [x] `.ai/brain/intelligence/README.md` exists.
- [x] `INTELLIGENCE_SCHEMA.md` and `INTELLIGENCE_SCHEMA.yaml` exist.
- [x] Retrieval, context, and impact schemas live under their capability folders.
- [x] Context schema includes objective, intent, relevant domains, source evidence, ranking placeholder, dependencies, contradictions, gaps, open questions, validation requirements, and stop conditions.
- [x] Impact schema includes change target, affected domains, direct and indirect impacts, dependency paths, risks, blockers, gaps, contradictions, validation requirements, and confidence.
- [x] Ranking and dependency reasoning are documented as future policy only.
- [x] Search, packet, and impact examples preserve metadata shape.
- [x] Validation checklist and Epic 4 handoff placeholder exist.
- [x] Phase 02, Phase 03, Phase 04, and Phase 05 future boundaries are stated.
- [x] No retrieval engine, ranking engine, context generator, impact traversal, remote service, embedding, vector DB, MCP, external API, or runtime feature code is implemented.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `jq empty .ai/brain/intelligence/retrieval/retrieval_record.schema.json .ai/brain/intelligence/context/context_packet.schema.json .ai/brain/intelligence/impact/impact_report.schema.json` | yes | `PASS` | Required before certificate. |
| Schema field coverage check | yes | `PASS` | Verifies checker-required retrieval/context/impact fields. |
| `npm run brain:health` | yes | `PASS` | Required before certificate. |
| `npm run brain:index` | yes | `PASS` | Required before certificate. |
| `git diff --check` | yes | `PASS` | Required before certificate. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Required before certificate. |

#### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certified` |
| Certificate path | `certificates/phase-01-certificate.json` |
| Certified HEAD SHA | `90bfe7bea0581adc7ee3fa84c6bae7117d02f9de` |
| Verdict | `PASS` |
| Certified at | `2026-07-02T21:57:05Z` |

#### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

#### Phase Notes

- Phase 01 was initially drafted before the branch correction; it is now on `epic/epic-3-intelligence-layer`.
- Do not push or open an Epic 3 PR until the local Phase 01 certificate passes for the current HEAD.

### phase-02-source-aware-retrieval

| Field | Value |
| --- | --- |
| Phase number | `phase-02` |
| Phase name | `source-aware-retrieval` |
| Goal | Make local Brain retrieval source-aware and machine-readable while preserving existing human-readable search. |
| Owner | `AI Brain maintainers` |
| Status | `certified` |
| Local certificate path | `certificates/phase-02-certificate.json` |
| GitHub PR URL | `not-opened` |

#### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/scripts/search-brain.mjs` | Add `--json` mode, retrieval response envelope, source metadata enrichment, contradiction/gap surfacing, and validation flags. | Existing human-readable output remains available. |
| `.ai/brain/scripts/validate-search-json.mjs` | Add deterministic local validator for representative Phase 02 queries. | No external services or dependencies. |
| `package.json` | Add `brain:search:validate`. | Local validation helper only. |
| `.ai/brain/intelligence/retrieval/retrieval_record.schema.json` | Extend retrieval record contract with Phase 02 result fields. | Keeps source metadata required. |
| `.ai/brain/intelligence/retrieval/search_examples.md` | Document JSON usage and sample queries. | Use `npm --silent` when piping JSON. |
| `.ai/brain/intelligence/validation/search_quality_report.md` | Record implemented quality coverage and known limits. | Canonical Phase 02 validation report. |
| `.ai/brain/intelligence/validation/validation_checklist.md` | Add Phase 02 checks and future phase boundaries. | Phase 03/04/05 remain future work. |

#### Acceptance Criteria

- [x] Existing human-readable `npm run brain:search -- "query"` behavior still works.
- [x] JSON mode exists through `--json`.
- [x] JSON output includes query metadata, searched domains, searched files, result count, results, warnings, gaps, contradictions, suggested next files, and validation.
- [x] Each result includes source path, source ID or `unknown`, source class or `TBD`, authority or `unknown`, confidence or `TBD`, freshness, domain, owner role or `unknown`, and validation status.
- [x] Each result includes matched terms, related entities, contradictions, gaps, open questions, suggested next files, and `metadata_missing`.
- [x] Contradictions are surfaced when relevant.
- [x] Knowledge gaps are surfaced when relevant.
- [x] `TBD`, stale, weak, open, and deferred markers are preserved instead of silently omitted.
- [x] Product, UX, Design, Architecture, Development, Testing, Operations, and Business are searchable.
- [x] Search remains deterministic and local-first.
- [x] No embeddings, vector DB, MCP, remote services, external APIs, or autonomous SDLC behavior are introduced.
- [x] Phase 03 authority-aware ranking is not implemented.
- [x] Phase 04 context packet generation is not implemented.
- [x] Phase 05 impact/dependency traversal is not implemented.
- [x] Epic 2 source-of-truth artifacts are consumed read-only and not overwritten.
- [x] Search examples and validation report are updated.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `node --check .ai/brain/scripts/search-brain.mjs` | yes | `PASS` | Required before certificate. |
| `node --check .ai/brain/scripts/validate-search-json.mjs` | yes | `PASS` | Required before certificate. |
| `npm run brain:search -- "budget" --limit=3` | yes | `PASS` | Verifies human-readable output. |
| `npm --silent run brain:search -- "budget" --limit=3 --json` | yes | `PASS` | Verifies JSON parseability. |
| `npm run brain:search:validate` | yes | `PASS` | Verifies envelope fields, per-result fields, eight-domain coverage, contradictions, gaps, and no forbidden capabilities. |
| `jq empty .ai/brain/intelligence/retrieval/retrieval_record.schema.json` | yes | `PASS` | Required before certificate. |
| `npm run brain:health` | yes | `PASS` | Required before certificate. |
| `npm run brain:index` | yes | `PASS` | Required before certificate. |
| `git diff --check` | yes | `PASS` | Required before certificate. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Required before certificate. |

#### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certified` |
| Certificate path | `certificates/phase-02-certificate.json` |
| Certified HEAD SHA | `94c824d9efaa625d00cbfb1d29d4e8bae29460ab` |
| Verdict | `PASS` |
| Certified at | `2026-07-03T06:57:00Z` |

#### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

#### Phase Notes

- JSON output is generated/advisory and must not be used as source of truth without direct source inspection.
- `npm --silent run brain:search -- "query" --json` is the recommended machine-readable npm invocation because default npm output includes a run banner.
- Phase 03 should add authority-aware ranking using the Phase 02 metadata, without changing Phase 02's local-first constraints.

### phase-03-authority-aware-ranking

| Field | Value |
| --- | --- |
| Phase number | `phase-03` |
| Phase name | `authority-aware-ranking` |
| Goal | Rank JSON retrieval results deterministically and explain the score for each result. |
| Owner | `AI Brain maintainers` |
| Status | `certified` |
| Local certificate path | `certificates/phase-03-certificate.json` |
| GitHub PR URL | `not-opened` |

#### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/scripts/search-brain.mjs` | Add Phase 03 ranker for JSON mode, ranking fields, deterministic score/tier/explanation, and ranking warnings/penalties. | Human-readable output remains keyword-ranked for backward compatibility. |
| `.ai/brain/scripts/validate-search-json.mjs` | Add ranking field checks and deterministic ranking validation cases. | No external services or dependencies. |
| `.ai/brain/intelligence/retrieval/retrieval_record.schema.json` | Require ranking fields on retrieval records. | Keeps Phase 02 metadata required. |
| `.ai/brain/intelligence/retrieval/ranking_policy.md` | Define Phase 03 initial weights and tiers. | Conservative deterministic defaults. |
| `.ai/brain/intelligence/retrieval/search_examples.md` | Add ranked JSON examples. | Examples remain illustrative. |
| `.ai/brain/intelligence/validation/ranking_validation_report.md` | Record ranking validation coverage and known limits. | Canonical Phase 03 validation report. |

#### Acceptance Criteria

- [x] Existing human-readable `npm run brain:search -- "query"` behavior still works.
- [x] Existing JSON mode still works through `--json`.
- [x] JSON retrieval results include `ranking_score`, `ranking_tier`, `ranking_explanation`, `ranking_signals`, `ranking_penalties`, and `ranking_warnings`.
- [x] Ranking is deterministic and local-first.
- [x] Ranking uses source class, authority, source-of-truth signals, confidence, freshness, validation status, domain relevance, owner role presence, source path specificity, query match strength, contradiction relevance, gap relevance, and metadata completeness.
- [x] Ranking penalizes stale, low-confidence, generated, contradicted, blocked, and metadata-incomplete results.
- [x] Related gaps and contradictions remain surfaced for relevant queries.
- [x] Missing metadata remains visible through `metadata_missing` and ranking penalties.
- [x] Ranking examples and ranking validation report are updated.
- [x] Deterministic validation cases exist.
- [x] No embeddings, vector DB, MCP, remote services, external APIs, or autonomous SDLC behavior are introduced.
- [x] Phase 04 context packet generation is not implemented.
- [x] Phase 05 impact/dependency traversal is not implemented.
- [x] Epic 2 source-of-truth artifacts are consumed read-only and not overwritten.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `node --check .ai/brain/scripts/search-brain.mjs` | yes | `PASS` | Required before certificate. |
| `node --check .ai/brain/scripts/validate-search-json.mjs` | yes | `PASS` | Required before certificate. |
| `npm run brain:search -- "budget" --limit=3` | yes | `PASS` | Verifies human-readable output. |
| `npm --silent run brain:search -- "Product MVP budget recommendation" --limit=5 --json` | yes | `PASS` | Verifies ranked JSON parseability. |
| `npm run brain:search:validate` | yes | `PASS` | Verifies Phase 02 fields plus Phase 03 ranking fields, required weaker-result presence, generated-source penalties, freshness penalties, and ranking policy penalties. |
| `jq empty .ai/brain/intelligence/retrieval/retrieval_record.schema.json` | yes | `PASS` | Required before certificate. |
| `npm run brain:health` | yes | `PASS` | Required before certificate. |
| `npm run brain:index` | yes | `PASS` | Required before certificate. |
| `git diff --check` | yes | `PASS` | Required before certificate. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Required before certificate. |

#### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certified` |
| Certificate path | `certificates/phase-03-certificate.json` |
| Certified HEAD SHA | `8295c70af8090467515bcec54a1cdcda21d988b7` |
| Verdict | `PASS` |
| Certified at | `2026-07-03T07:18:42Z` |

#### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

#### Phase Notes

- Phase 03 ranks only JSON retrieval output. Human-readable search remains backward-compatible.
- Ranking is applied after the existing local keyword prefilter; Phase 03 does not implement a new retrieval engine.
- Historical note: Phase 04 and Phase 05 were future work at Phase 03 certification time; both are tracked separately in later sections.

### phase-04-structured-context-packets

| Field | Value |
| --- | --- |
| Phase number | `phase-04` |
| Phase name | `structured-context-packets` |
| Goal | Generate deterministic local Maker and Checker context packets from ranked retrieval output. |
| Owner | `AI Brain maintainers` |
| Status | `certified` |
| Local certificate path | `certificates/phase-04-certificate.json` |
| GitHub PR URL | `not-opened` |

#### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/scripts/create-context-pack.mjs` | Preserve legacy Markdown context packs and add structured `--json` Maker/Checker packet generation. | Uses local Phase 03 ranked retrieval output. |
| `.ai/brain/scripts/validate-context-packet.mjs` | Add deterministic validation cases for Phase 04 context packets. | No external services or dependencies. |
| `package.json` | Add `brain:context:validate`. | Local validation helper only. |
| `.ai/brain/intelligence/context/context_packet.schema.json` | Update context packet schema for Phase 04 fields. | Includes prompt-required fields and local validation flags. |
| `.ai/brain/intelligence/context/packet_examples.md` | Document Maker/Checker usage and examples. | Generated packets remain advisory. |
| `.ai/brain/intelligence/validation/context_packet_validation_report.md` | Record validation coverage and known limits. | Canonical Phase 04 validation report. |
| `.ai/brain/intelligence/validation/validation_checklist.md` | Add Phase 04 checks and scope boundaries. | Phase 05 remains guarded as a separate phase. |

#### Acceptance Criteria

- [x] Existing human-readable `npm run brain:search -- "query"` behavior still works.
- [x] Existing JSON search and ranked retrieval behavior still work.
- [x] Existing Markdown `npm run brain:context -- "task" --phase=DISCOVER` behavior remains available.
- [x] Structured JSON context packets are available with `--json`.
- [x] Maker and Checker modes are supported.
- [x] Packets include source records, source evidence, ranked results, facts, constraints, dependencies from retrieved metadata, contradictions, gaps, open questions, assumptions not allowed, validation requirements, tests/checks, stop conditions, human-review requirement, safe-to-proceed flag, confidence summary, freshness summary, missing metadata, suggested next files, warnings, and validation flags.
- [x] Packets preserve `TBD`, unknown, stale, weak, contradicted, blocked, and missing metadata instead of silently omitting it.
- [x] Generated packets warn that they are advisory and not source of truth.
- [x] No embeddings, vector DB, MCP, remote services, external APIs, or autonomous SDLC behavior are introduced.
- [x] Phase 05 impact/dependency traversal is not implemented.
- [x] Epic 2 source-of-truth artifacts are consumed read-only and not overwritten.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `node --check .ai/brain/scripts/create-context-pack.mjs` | yes | `PASS` | Required before certificate. |
| `node --check .ai/brain/scripts/validate-context-packet.mjs` | yes | `PASS` | Required before certificate. |
| `npm run brain:context -- "Phase 04 markdown smoke" --phase=DISCOVER --output=/tmp/makdolan-phase04-context-smoke.md` | yes | `PASS` | Verifies legacy Markdown behavior without writing generated smoke output into the repo. |
| `npm --silent run brain:context -- "Product MVP budget recommendation" --json --mode=maker --intent=implementation --domain=Product --limit=5` | yes | `PASS` | Verifies Maker packet output. |
| `npm --silent run brain:context -- "Testing coverage smoke diff gate" --json --mode=checker --intent=review --domain=Testing --limit=5` | yes | `PASS` | Verifies Checker packet output. |
| `npm run brain:context:validate` | yes | `PASS` | Verifies required fields, Maker/Checker modes, gaps, contradictions, metadata preservation, generated-output warnings, and Phase 05 guardrails. |
| `npm run brain:search:validate` | yes | `PASS` | Verifies Phase 03 ranked retrieval remains intact. |
| `jq empty .ai/brain/intelligence/context/context_packet.schema.json` | yes | `PASS` | Required before certificate. |
| `npm run brain:health` | yes | `PASS` | Required before certificate. |
| `npm run brain:index` | yes | `PASS` | Required before certificate. |
| `git diff --check` | yes | `PASS` | Required before certificate. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Required before certificate. |

#### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certified` |
| Certificate path | `certificates/phase-04-certificate.json` |
| Certified HEAD SHA | `3d7ef299af6f32f4dda4f9ef5065152fa0d96a7a` |
| Verdict | `PASS` |
| Certified at | `not recorded in certificate` |

#### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

#### Phase Notes

- Context packets consume ranked retrieval output but do not perform graph-backed dependency traversal.
- `dependencies` are derived only from domains already present in retrieved result metadata.
- Generated packets are advisory task-start maps and must not replace direct source inspection.

### phase-05-impact-dependency-reasoning

| Field | Value |
| --- | --- |
| Phase number | `phase-05` |
| Phase name | `impact-dependency-reasoning` |
| Goal | Generate deterministic local impact and dependency reports from Epic 2 graph inputs while preserving all earlier retrieval, ranking, and context behavior. |
| Owner | `AI Brain maintainers` |
| Status | `certified` |
| Local certificate path | `certificates/phase-05-certificate.json` |
| GitHub PR URL | `not-opened` |

#### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/scripts/analyze-impact.mjs` | Implement Phase 05 graph-backed local impact/dependency reasoning while preserving human-readable Markdown output and adding `--json`. | Uses Epic 2 graph inputs read-only and normalizes multi-domain seed edges into single-domain report values. |
| `.ai/brain/scripts/validate-impact-analysis.mjs` | Add deterministic validation cases for Phase 05 reports. | No external services or dependencies; includes multi-domain seed normalization regression coverage. |
| `package.json` | Add `brain:impact:validate`. | Local validation helper only. |
| `.ai/brain/intelligence/impact/impact_report.schema.json` | Update impact report schema for Phase 05 fields. | Requires direct/indirect impacts, dependency findings, readiness warnings, source records, and guardrails. |
| `.ai/brain/intelligence/impact/impact_examples.md` | Document command usage and deterministic examples. | Generated reports remain advisory. |
| `.ai/brain/intelligence/validation/impact_analysis_validation_report.md` | Record validation coverage and known limits. | Canonical Phase 05 validation report. |
| `.ai/brain/intelligence/validation/validation_checklist.md` | Add Phase 05 checks and forbidden scope. | Phase 06 and Epic 4 remain out of scope. |

#### Acceptance Criteria

- [x] Existing human-readable `npm run brain:search -- "query"` behavior still works.
- [x] Existing JSON search and ranked retrieval behavior still work.
- [x] Existing Markdown and JSON `brain:context` behavior remains available.
- [x] `npm run brain:impact -- "query"` preserves human-readable Markdown report generation.
- [x] `npm --silent run brain:impact -- "query" --json` emits structured JSON.
- [x] Input options include query, change target, entity type, domain, depth, mode, output, and JSON format.
- [x] Reports include required Phase 05 fields: report ID, generated metadata, query, target fields, impact summary, affected domains, direct and indirect impacts, dependency paths, dependency findings, risks, blockers, gaps, contradictions, open questions, validation requirements, readiness warnings, summaries, metadata missing, suggested next files, assumptions, stop conditions, and review flags.
- [x] Reports use `.ai/brain/domains/cross_domain_dependency_map.json` and `.ai/brain/domains/epic_3_impact_analysis_seed_map.json`.
- [x] Direct impacts and indirect impacts are separated.
- [x] High-impact, hidden, circular, weak-evidence, and missing-owner dependencies are surfaced when data matches.
- [x] Contradictions and knowledge gaps are surfaced.
- [x] Local validation is distinguished from production readiness.
- [x] Generated impact reports are advisory and not source of truth.
- [x] Epic 2 source-of-truth artifacts are consumed read-only and not overwritten.
- [x] No embeddings, vector DB, MCP, remote services, external APIs, autonomous SDLC behavior, runtime search evolution, or Epic 4 Agent Harness behavior are introduced.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `node --check .ai/brain/scripts/analyze-impact.mjs` | yes | `PASS` | Required before certificate. |
| `node --check .ai/brain/scripts/validate-impact-analysis.mjs` | yes | `PASS` | Required before certificate. |
| `npm run brain:impact -- "Phase 05 markdown smoke" --output=/tmp/makdolan-phase05-impact-smoke.md` | yes | `PASS` | Verifies human-readable Markdown output without writing smoke output into the repo. |
| `npm --silent run brain:impact -- "Budget-first search product feature change" --json --target=product-feature-001 --entity-type=feature --domain=Product --depth=2` | yes | `PASS` | Verifies Product direct/indirect graph report. |
| `npm --silent run brain:impact -- "KC-006 future Architecture services conflict" --json --target=future-service-contract --entity-type=api --domain=Architecture --depth=2` | yes | `PASS` | Verifies contradiction surfacing. |
| `npm --silent run brain:impact -- "KG-IMP-001 backend API provider contracts missing" --json --target=backend-api-contract --entity-type=api --domain=Architecture --depth=3` | yes | `PASS` | Verifies gap and blocker surfacing. |
| `npm --silent run brain:impact -- "Operations release readiness production deployment observability native release" --json --target=release-readiness --entity-type=release --domain=Operations --mode=checker --depth=3` | yes | `PASS` | Verifies multi-domain seed edges are emitted as normalized single-domain report values. |
| `npm run brain:impact:validate` | yes | `PASS` | Verifies Product, UX, Design, API/data, Testing, Operations, Business, contradiction, gap, missing-owner, circular dependency, and multi-domain normalization cases. |
| `npm run brain:search:validate` | yes | `PASS` | Verifies Phase 03 ranked retrieval remains intact. |
| `npm run brain:context:validate` | yes | `PASS` | Verifies Phase 04 context packet generation remains intact. |
| `jq empty .ai/brain/intelligence/impact/impact_report.schema.json` | yes | `PASS` | Required before certificate. |
| `npm run brain:health` | yes | `PASS` | Required before certificate. |
| `npm run brain:index` | yes | `PASS` | Required before certificate. |
| `git diff --check` | yes | `PASS` | Required before certificate. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Required before certificate. |

#### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certified` |
| Certificate path | `certificates/phase-05-certificate.json` |
| Certified HEAD SHA | `see certificate head_sha` |
| Verdict | `PASS` |
| Certified at | `see certificate created_at` |

#### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

#### Phase Notes

- Impact reports are generated advisory artifacts and must not replace direct source inspection.
- Phase 05 traversal is local, deterministic, and bounded by `--depth`.
- Release-readiness warnings distinguish local validation from integration, staging, production, and unknown readiness.
- Runtime search evolution and Epic 4 Agent Harness behavior remain out of scope for Phase 05 impact traversal.

### phase-06-search-evolution-final-validation

| Field | Value |
| --- | --- |
| Phase number | `phase-06` |
| Phase name | `search-evolution-final-validation` |
| Goal | Add search-evolution policy/log artifacts, final local validation evidence, acceptance reporting, capability matrix coverage, and final Epic 4 handoff while preserving all prior Intelligence Layer behavior. |
| Owner | `AI Brain maintainers` |
| Status | `certified` |
| Local certificate path | `certificates/phase-06-certificate.json` |
| GitHub PR URL | `not-opened` |

#### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/intelligence/search_evolution/` | Add Phase 06 search-evolution README, JSONL signal logs, synonym map, policy, metrics, and backlog. | Advisory policy/log artifacts only; no runtime logging. |
| `.ai/brain/intelligence/validation/epic_3_final_validation_report.md` | Record final local validation evidence and limitations. | Local validation is not final release readiness. |
| `.ai/brain/intelligence/validation/epic_3_acceptance_report.md` | Record local Epic 3 acceptance decision. | Distinguishes local PASS from PR/merge/final release gates. |
| `.ai/brain/intelligence/validation/intelligence_capability_matrix.md` | Map delivered and deferred capabilities. | Keeps forbidden capabilities explicit. |
| `.ai/brain/intelligence/handoff/epic_4_handoff_packet.md` | Replace placeholder with final handoff packet. | Does not start Epic 4. |
| `.ai/brain/scripts/smoke-check.mjs` | Seed current impact analyzer graph fixtures for `brain:smoke`. | Smoke helper only; no runtime product code. |
| `docs/epics/epic-3/` | Update phase, acceptance, release, rollback, and risk evidence. | Local epic workspace source of truth. |
| `.ai/brain/memory/implementation-history.md` | Record durable Phase 06 memory. | Memory remains advisory. |

#### Acceptance Criteria

- [x] Search-evolution folder and required artifacts exist.
- [x] Failed/no-result, weak, stale, contradictory, and low-confidence signals are represented as advisory improvement records.
- [x] Synonym map is curated and advisory; it is not runtime learning state.
- [x] Query improvement policy defines logging rules, hard limits, escalation, and source-of-truth protections.
- [x] Retrieval metrics cover representative Product, UX, Design, Architecture, Development, Testing, Operations, Business, contradiction, gap, and no-result queries.
- [x] Final validation report exists.
- [x] Acceptance report exists and distinguishes local PASS from PR/final release readiness.
- [x] Intelligence capability matrix exists.
- [x] Epic 4 handoff packet is final and does not implement Epic 4 behavior.
- [x] Existing human-readable search, JSON search, ranked retrieval, Maker/Checker context packets, and impact reports remain available.
- [x] `brain:smoke` impact fixture reflects current graph-backed impact analyzer inputs.
- [x] No product runtime code, remote service, MCP, embedding, vector DB, external API, autonomous SDLC, Epic 4, or Epic 5 behavior is introduced.
- [x] Epic 2 source-of-truth artifacts are consumed read-only and not overwritten.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `node --check .ai/brain/scripts/smoke-check.mjs` | yes | `PASS` | Required before certificate. |
| `npm run brain:smoke` | yes | `PASS` | Required before certificate. |
| `npm run brain:search:validate` | yes | `PASS` | Required before certificate. |
| `npm run brain:context:validate` | yes | `PASS` | Required before certificate. |
| `npm run brain:impact:validate` | yes | `PASS` | Required before certificate. |
| Final eight-domain JSON search smokes | yes | `PASS` | Product, UX, Design, Architecture, Development, Testing, Operations, Business. |
| Contradiction, gap, and no-result JSON search smokes | yes | `PASS` | `KC-006`, `KG-IMP-001`, and a dynamically generated unpersisted random token. |
| Maker/Checker context packet smokes | yes | `PASS` | Final handoff context validation. |
| Operations impact JSON smoke | yes | `PASS` | Final handoff/readiness impact validation. |
| JSONL parse checks for search-evolution logs | yes | `PASS` | Required before certificate. |
| `npm run brain:index` | yes | `PASS` | Required before certificate. |
| `npm run brain:health` | yes | `PASS` | Required before certificate. |
| `git diff --check` | yes | `PASS` | Required before certificate. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Required before certificate. |

#### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `certified` |
| Certificate path | `certificates/phase-06-certificate.json` |
| Certified HEAD SHA | `see certificate head_sha` |
| Verdict | `PASS` |
| Certified at | `see certificate created_at` |

#### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

#### Phase Notes

- Phase 06 final validation is local and does not replace GitHub Actions, remote Codex review, human review, merge gates, final release certification, or GitHub Release gates.
- Search-evolution artifacts are advisory and do not enable default runtime logging, automatic query learning, or automatic synonym application.
- Epic 4 must start from a separate approved prompt and phase plan.
