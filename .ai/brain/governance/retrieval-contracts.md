# AI Brain Retrieval Contracts

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-retrieval-contracts` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines structured retrieval output contracts for AI Brain index, search, impact, and context workflows. |
| domain | AI Brain retrieval |
| created | 2026-06-26 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-07-26 |

## Purpose

AI Brain retrieval must remain readable for humans and predictable for agents. Epic 3 defines local source-aware retrieval, ranking, context packet, impact, and search-evolution contracts without adding heavier search infrastructure.

Do not add vector databases, embeddings, MCP servers, remote services, or network-based retrieval as part of this contract.

## Shared Retrieval Record

Structured outputs should use this shape where practical:

```json
{
  "schema_version": "1.0",
  "record_type": "search_result",
  "path": ".ai/brain/knowledge/testing-map.md",
  "class": "canonical",
  "authority": "validation guidance",
  "status": "active",
  "domain": ["validation", "ai-brain"],
  "source": "local",
  "generated": false,
  "freshness": {
    "generated_at": null,
    "last_reviewed": "2026-06-26",
    "review_after": "2026-07-26",
    "stale": false
  },
  "title": "Testing Map",
  "summary": "Scope-based validation guidance.",
  "snippets": [],
  "next_actions": []
}
```

## Command Contracts

### `npm run brain:index`

Current behavior: human-readable generated index files and `repo-map.json`.

Sprint 1 contract:

- Keep current outputs.
- Treat index outputs as `generated`.
- Prefer future schema fields for file class, generated timestamp, source roots, and schema version.
- Regenerate before broad discovery when AI Brain, docs, app, scripts, or package commands change.

### `npm run brain:search -- "query"`

Current behavior: deterministic local keyword search with source-aware JSON output and authority-aware ranking in JSON mode.

Epic 3 contract:

- Output should remain human-readable.
- Direct text scope includes AI Brain startup, adapter, certification, governance, knowledge, memory, generated index, context pack, loop harness, planning, review, template, docs, project-context, knowledge-base, `AGENTS.md`, and `README.md` content.
- JSON mode includes query metadata, searched domains/files, results, source metadata, authority/confidence/freshness, contradictions, gaps, suggested next files, validation flags, ranking score/tier/explanation, ranking signals, ranking penalties, and ranking warnings.
- Search results are discovery aids, not source-of-truth decisions.
- Canonical files should rank ahead of generated/advisory files when equivalent relevance is available.
- Search evolution signals are recorded through `.ai/brain/intelligence/search_evolution/` artifacts. Runtime search logging remains deferred unless a later approved phase adds explicit opt-in behavior with redaction and stdout compatibility.

### `npm run brain:impact -- "change description"`

Current behavior: deterministic local Phase 05 impact/dependency reasoning. Human-readable mode writes a generated advisory Markdown report and prints the path. JSON mode is available with `--json` and supports `--target`, `--entity-type`, `--domain`, `--depth`, `--mode`, and `--output`.

Sprint 1 / Epic 3 Phase 05 contract:

- Impact reports remain generated and advisory.
- Structured output includes query, change target, target domain, target entity type, impact summary, affected domains, direct impacts, indirect impacts, dependency paths, high-impact dependencies, hidden dependencies, circular dependencies, weak-evidence dependencies, missing-owner dependencies, risks, blockers, gaps, contradictions, validation requirements, local/integration/staging/production readiness warnings, confidence, freshness, generated_at, source records, graph inputs, and stop conditions.
- Impact analysis consumes `.ai/brain/domains/cross_domain_dependency_map.json` and `.ai/brain/domains/epic_3_impact_analysis_seed_map.json` read-only.
- Impact analysis must not replace direct repo inspection.
- Impact analysis must not implement runtime search evolution logging, embeddings, vector databases, MCP, remote services, external APIs, autonomous SDLC, or Epic 4 Agent Harness behavior.

### `npm run brain:context -- "Task" --phase=DISCOVER`

Current behavior: generated context pack under `.ai/brain/context-packs/`; structured Maker/Checker JSON packets are available with `--json`.

Epic 3 contract:

- Context packs remain task-start maps.
- Structured context packets include source evidence, ranked results, contradictions, gaps, validation requirements, stop conditions, confidence/freshness summaries, warnings, and generated-output guardrails.
- Agents must read linked source docs before planning or editing.

## Search Evolution Contract

Current behavior: Phase 06 introduces local search-evolution artifacts only. It does not add runtime logging to `brain:search`, a new retrieval backend, automatic query learning, embeddings, vector databases, MCP, remote services, external APIs, or autonomous SDLC behavior.

Phase 06 artifacts:

- `.ai/brain/intelligence/search_evolution/README.md`
- `.ai/brain/intelligence/search_evolution/failed_queries.jsonl`
- `.ai/brain/intelligence/search_evolution/search_feedback_log.jsonl`
- `.ai/brain/intelligence/search_evolution/synonym_map.yaml`
- `.ai/brain/intelligence/search_evolution/query_improvement_policy.md`
- `.ai/brain/intelligence/search_evolution/retrieval_metrics.md`
- `.ai/brain/intelligence/search_evolution/search_evolution_backlog.md`

Search-evolution artifacts may record failed, weak, stale, contradictory, low-confidence, or no-result queries as improvement signals. Those records are advisory inputs for future approved work and must not overwrite source-of-truth artifacts or silently modify ranking/retrieval behavior.

## Retrieval Profiles

Use these profiles to limit context load.

| Profile | Read first | Then read | Avoid as primary source |
| --- | --- | --- | --- |
| Startup | `AGENTS.md`, `.ai/brain/README.md`, `agent-session-start.md`, governance docs | Relevant knowledge files | Old context packs |
| Product | Product docs and project context | AI Brain product summary | Review reports unless registry accepted |
| Architecture | ADRs and architecture docs | AI Brain architecture principles | Generated impact reports |
| Implementation | Module catalog, affected source/tests, testing map | Context pack if current | Historical sprint reports |
| Review | Goal/plan/diff/validation, registry, relevant canonical docs | Advisory review files | Generated summaries without source links |
| Security | Security preflight, AGENTS security rules, security/privacy docs | Security review findings in registry | Command output containing sensitive values |
| Release | Release docs/checklists when available | Readiness reports | Native assumptions without build evidence |

## Quality Rules

- Retrieval output must identify whether a result is canonical, generated, advisory, memory, archive, template, or adapter.
- Retrieval output should link to source paths instead of copying large source content.
- Retrieval should not include secrets, `.env.local`, credentials, private user data, or raw sensitive logs.
- Retrieval contracts are local-first and must work without network access.

## Deferred Work

Deferred to later approved hardening:

- Runtime search feedback logging and automated feedback capture.
- MCP resources.
- Embeddings, vector databases, or remote search.
