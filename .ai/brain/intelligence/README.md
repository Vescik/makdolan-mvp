# AI Brain Intelligence Layer

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-layer` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines Epic 3 Intelligence Layer contracts, folder structure, source-of-truth rules, phase status, search evolution policy, validation, and handoff. |
| domain | AI Brain intelligence |
| created | 2026-07-02 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

The Intelligence Layer turns Epic 2 Knowledge Domain artifacts into stable, local, source-aware contracts for retrieval, ranking, context packets, impact analysis, dependency reasoning, validation, search evolution, and Epic 4 Agent Harness handoff.

Epic 3 is implemented in local phases. Phase 01 created contracts; Phase 02 added source-aware JSON retrieval; Phase 03 added authority-aware ranking; Phase 04 added deterministic Maker and Checker context packet generation; Phase 05 added deterministic local impact and dependency reasoning from Epic 2 graph inputs; Phase 06 added search-evolution artifacts, final validation reporting, acceptance reporting, capability matrix coverage, and the final Epic 4 handoff packet.

The Intelligence Layer does not implement runtime product features, remote services, embeddings, vector databases, MCP, external APIs, autonomous SDLC behavior, or Epic 4 Agent Harness orchestration.

## Scope

In scope for the Intelligence Layer:

- Shared intelligence metadata in `INTELLIGENCE_SCHEMA.md` and `INTELLIGENCE_SCHEMA.yaml`.
- Retrieval record contract under `retrieval/`.
- Source-aware JSON search output.
- Authority-aware ranked JSON retrieval output.
- Context packet contract under `context/`.
- Deterministic Maker and Checker context packet generation from ranked retrieval output.
- Impact report contract under `impact/`.
- Deterministic local impact/dependency reasoning using Epic 2 dependency maps and impact seed maps.
- Search-evolution policy artifacts under `search_evolution/`.
- Validation checklist and validation reports for Epic 3 phases.
- Epic 4 handoff packet.

Out of scope:

- Runtime search feedback logging unless a later approved phase adds explicit opt-in behavior with redaction and stdout compatibility.
- Automatic query learning or automatic synonym application.
- Epic 4 Agent Harness behavior.
- Embeddings, vector databases, MCP servers, remote services, external APIs, or autonomous SDLC behavior.
- Product-facing AI chat or app runtime behavior.

## Source-Of-Truth Rules

The Intelligence Layer is a contract and navigation layer. It must not overwrite source-of-truth docs, app source, tests, governance, or active epic workspaces.

Use sources in this order when conflicts appear:

1. `.ai/brain/governance/source-of-truth-map.md` for classification and conflict handling.
2. `.ai/brain/governance/retrieval-contracts.md` for retrieval/search/context/impact/search-evolution output rules.
3. Epic 2 domain source artifacts under `.ai/brain/domains/`, especially source inventory, resolver, dependency maps, quality reports, contradictions, and gaps.
4. Product, architecture, data, testing, security, and operations docs in `docs/`, `project-context/`, and `knowledge-base/`.
5. Generated, advisory, memory, archive, template, and adapter files only after checking class, status, authority, freshness, and source evidence.

Every generated intelligence output must preserve source path, source ID when available, source class, authority, confidence, freshness, domain, owner role, validation status, contradictions, gaps, lifecycle status, generation metadata, and validation metadata when those fields are applicable.

## Phase Status

| Phase | Status | Contract |
| --- | --- | --- |
| Phase 01: Intelligence Layer Contracts | `certified` | This folder defines schemas, examples, policy docs, validation checklist, and initial handoff. |
| Phase 02: Source-Aware Retrieval | `certified` | Implements source-aware retrieval and JSON search output based on `retrieval/retrieval_record.schema.json`. |
| Phase 03: Authority-Aware Ranking | `certified` | Implements authority-aware ranking using source class, authority, confidence, freshness, contradictions, gaps, and validation metadata. |
| Phase 04: Context Packet Generation | `certified` | Implements deterministic Maker and Checker context packet generation based on `context/context_packet.schema.json`. |
| Phase 05: Impact And Dependency Reasoning | `certified` | Implements deterministic local impact/dependency reasoning using domain dependency maps, impact seed maps, and `impact/impact_report.schema.json`. |
| Phase 06: Search Evolution And Final Validation | `certified` | Adds search-evolution artifacts, final validation reports, capability matrix, acceptance report, and final Epic 4 handoff packet without runtime search evolution. |

## Folder Map

| Path | Purpose |
| --- | --- |
| `INTELLIGENCE_SCHEMA.md` | Human-readable shared Intelligence Layer contract. |
| `INTELLIGENCE_SCHEMA.yaml` | Machine-readable shared intelligence metadata fields. |
| `retrieval/retrieval_record.schema.json` | JSON Schema for one structured retrieval/search record. |
| `retrieval/ranking_policy.md` | Phase 03 deterministic authority-aware ranking policy. |
| `retrieval/search_examples.md` | Representative search examples and expected metadata shape. |
| `context/context_packet.schema.json` | JSON Schema for Maker and Checker context packets. |
| `context/packet_examples.md` | Example Maker and Checker context packets. |
| `impact/impact_report.schema.json` | JSON Schema for Phase 05 impact/dependency reports. |
| `impact/dependency_reasoning_policy.md` | Dependency reasoning rules for local graph-backed impact reports. |
| `impact/impact_examples.md` | Example impact reports and command usage. |
| `search_evolution/README.md` | Phase 06 search-evolution artifact index and source-of-truth boundaries. |
| `search_evolution/failed_queries.jsonl` | Advisory JSONL log format and seeded no-result query signal. |
| `search_evolution/search_feedback_log.jsonl` | Advisory JSONL log format and seeded weak/contradictory/stale feedback signals. |
| `search_evolution/synonym_map.yaml` | Curated advisory synonym/alias map for future approved search hardening. |
| `search_evolution/query_improvement_policy.md` | Policy for failed, weak, stale, contradictory, low-confidence, and no-result query signals. |
| `search_evolution/retrieval_metrics.md` | Local final validation metrics and known retrieval limits. |
| `search_evolution/search_evolution_backlog.md` | Future backlog for approved hardening work. |
| `validation/validation_checklist.md` | Epic 3 validation checklist. |
| `validation/search_quality_report.md` | Phase 02/03 source-aware search quality report. |
| `validation/ranking_validation_report.md` | Phase 03 ranking validation report. |
| `validation/context_packet_validation_report.md` | Phase 04 context packet validation report. |
| `validation/impact_analysis_validation_report.md` | Phase 05 impact analysis validation report. |
| `validation/epic_3_final_validation_report.md` | Phase 06 local final validation report. |
| `validation/epic_3_acceptance_report.md` | Phase 06 local acceptance report distinguishing local PASS from release readiness. |
| `validation/intelligence_capability_matrix.md` | Epic 3 capability matrix and deferred capability list. |
| `handoff/epic_4_handoff_packet.md` | Final Epic 4 Agent Harness handoff packet. |

## Prompt Convention Note

`docs/codex-prompt-convention.md` is not present in this checkout. The canonical prompt convention remains `TBD`. Until a canonical convention exists, Intelligence Layer prompt-oriented artifacts should follow the existing Makdolan prompt-envelope fields: `PROMPT ID`, `PROMPT NAME`, `ROLE`, `MISSION`, `CONTEXT`, `INPUTS`, `OPERATING RULES`, `TASKS`, `OUTPUT CONTRACT`, and `ACCEPTANCE GATE`.
