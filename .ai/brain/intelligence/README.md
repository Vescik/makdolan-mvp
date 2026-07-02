# AI Brain Intelligence Layer

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-layer` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines Epic 3 Intelligence Layer contracts, folder structure, source-of-truth rules, and phase status. |
| domain | AI Brain intelligence |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Purpose

The Intelligence Layer turns Epic 2 Knowledge Domain artifacts into stable, local, source-aware contracts for future retrieval, ranking, context packets, impact analysis, dependency reasoning, validation, and Epic 4 Agent Harness handoff.

Phase 01 is contract-only. It creates schemas, documentation, examples, a validation checklist, and handoff placeholders. It does not implement runtime feature code or executable intelligence generators.

## Scope

In scope for Phase 01:

- Shared intelligence metadata in `INTELLIGENCE_SCHEMA.md` and `INTELLIGENCE_SCHEMA.yaml`.
- Retrieval record contract under `retrieval/`.
- Future ranking policy documentation without ranking code.
- Context packet contract under `context/`.
- Impact report contract under `impact/`.
- Future dependency reasoning policy without traversal code.
- Validation checklist for Phase 01 and later Epic 3 phases.
- Epic 4 handoff packet placeholder.

Out of scope for Phase 01:

- JSON mode for `npm run brain:search`.
- Retrieval engine implementation.
- Authority-aware ranking engine implementation.
- Context packet generator implementation.
- Impact traversal or dependency graph execution.
- Embeddings, vector databases, MCP servers, remote services, external APIs, or autonomous SDLC behavior.
- Product-facing AI chat or app runtime behavior.

## Source-Of-Truth Rules

The Intelligence Layer is a contract layer. It must not overwrite source-of-truth docs, app source, tests, governance, or active epic workspaces.

Use sources in this order when conflicts appear:

1. `.ai/brain/governance/source-of-truth-map.md` for classification and conflict handling.
2. `.ai/brain/governance/retrieval-contracts.md` for retrieval/search/impact/context output rules.
3. Epic 2 domain source artifacts under `.ai/brain/domains/`, especially source inventory, resolver, dependency maps, quality reports, contradictions, and gaps.
4. Product, architecture, data, testing, security, and operations docs in `docs/`, `project-context/`, and `knowledge-base/`.
5. Generated, advisory, memory, archive, template, and adapter files only after checking class, status, authority, freshness, and source evidence.

Every future generated intelligence output must preserve source path, source ID when available, source class, authority, confidence, freshness, domain, owner role, validation status, contradictions, gaps, lifecycle status, generation metadata, and validation metadata.

## Phase Status

| Phase | Status | Contract |
| --- | --- | --- |
| Phase 01: Intelligence Layer Contracts | `in-progress` | This folder defines schemas, examples, policy docs, validation checklist, and handoff placeholder. |
| Phase 02: Source-Aware Retrieval | `planned` | Implement source-aware retrieval and JSON search output based on `retrieval/retrieval_record.schema.json`. |
| Phase 03: Authority-Aware Ranking | `planned` | Implement authority-aware ranking using source class, authority, confidence, freshness, contradictions, gaps, and validation metadata. |
| Phase 04: Context Packet Generation | `planned` | Implement deterministic Maker and Checker context packet generation based on `context/context_packet.schema.json`. |
| Phase 05: Impact And Dependency Reasoning | `planned` | Implement impact/dependency reasoning using domain dependency maps and `impact/impact_report.schema.json`. |

## Folder Map

| Path | Purpose |
| --- | --- |
| `INTELLIGENCE_SCHEMA.md` | Human-readable shared Intelligence Layer contract. |
| `INTELLIGENCE_SCHEMA.yaml` | Machine-readable shared intelligence metadata fields. |
| `retrieval/retrieval_record.schema.json` | JSON Schema for one structured retrieval/search record. |
| `retrieval/ranking_policy.md` | Future ranking policy; no ranking code. |
| `retrieval/search_examples.md` | Representative search examples and expected metadata shape. |
| `context/context_packet.schema.json` | JSON Schema for Maker and Checker context packets. |
| `context/packet_examples.md` | Example Maker and Checker context packets. |
| `impact/impact_report.schema.json` | JSON Schema for future impact/dependency reports. |
| `impact/dependency_reasoning_policy.md` | Future dependency reasoning rules; no traversal code. |
| `impact/impact_examples.md` | Example impact reports. |
| `validation/validation_checklist.md` | Phase 01 and later Epic 3 validation checklist. |
| `handoff/epic_4_handoff_packet.md` | Initial Epic 4 Agent Harness handoff contract placeholder. |

## Prompt Convention Note

`docs/codex-prompt-convention.md` is not present in this checkout. The canonical prompt convention remains `TBD`. Until a canonical convention exists, Intelligence Layer prompt-oriented artifacts should follow the existing Makdolan prompt-envelope fields: `PROMPT ID`, `PROMPT NAME`, `ROLE`, `MISSION`, `CONTEXT`, `INPUTS`, `OPERATING RULES`, `TASKS`, `OUTPUT CONTRACT`, and `ACCEPTANCE GATE`.
