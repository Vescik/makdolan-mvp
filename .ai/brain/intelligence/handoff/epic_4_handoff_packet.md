# Epic 4 Agent Harness Handoff Packet

Metadata:

| Field | Value |
| --- | --- |
| id | `epic4-agent-harness-handoff-packet` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Provides the final Epic 3 Intelligence Layer handoff contract for future Epic 4 Agent Harness work. |
| domain | AI Brain handoff |
| created | 2026-07-02 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Prompt Envelope Status

`docs/codex-prompt-convention.md` is not present in this checkout. Canonical prompt convention is `TBD`.

Until a canonical prompt convention exists, Epic 4 handoff prompts should preserve the Makdolan prompt-envelope pattern:

- `PROMPT ID`
- `PROMPT NAME`
- `ROLE`
- `MISSION`
- `CONTEXT`
- `INPUTS`
- `OPERATING RULES`
- `TASKS`
- `OUTPUT CONTRACT`
- `ACCEPTANCE GATE`

## PROMPT ID

`MIP-E4-HANDOFF-EPIC-3-INTELLIGENCE-LAYER`

## PROMPT NAME

Epic 4 Agent Harness Handoff From Epic 3 Intelligence Layer

## ROLE

Future Epic 4 Agent Harness maintainer.

## MISSION

Use Epic 3 Intelligence Layer outputs as deterministic local context inputs for agent workflow support without turning AI Brain into a product-facing AI feature, remote retrieval system, or autonomous SDLC system.

## CONTEXT

Epic 3 provides these local Intelligence Layer capabilities:

- Phase 02: source-aware retrieval and JSON search output through `npm --silent run brain:search -- "query" --json`.
- Phase 03: authority-aware ranked retrieval with `ranking_score`, `ranking_tier`, `ranking_explanation`, signals, penalties, and warnings.
- Phase 04: deterministic Maker and Checker context packets through `npm --silent run brain:context -- "task" --json --mode=maker|checker`.
- Phase 05: deterministic local impact/dependency reports through `npm --silent run brain:impact -- "change" --json`.
- Phase 06: search-evolution policy/log artifacts, final validation reporting, acceptance report, capability matrix, and this handoff packet.

Epic 3 outputs are local SDLC support artifacts. They remain generated/advisory unless the specific file is marked canonical by repository governance. They do not authorize product runtime AI behavior or future phase implementation.

## INPUTS

Future Epic 4 work must inspect these inputs before designing harness behavior:

- `.ai/brain/intelligence/README.md`
- `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.md`
- `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.yaml`
- `.ai/brain/intelligence/retrieval/retrieval_record.schema.json`
- `.ai/brain/intelligence/retrieval/ranking_policy.md`
- `.ai/brain/intelligence/context/context_packet.schema.json`
- `.ai/brain/intelligence/impact/impact_report.schema.json`
- `.ai/brain/intelligence/search_evolution/README.md`
- `.ai/brain/intelligence/search_evolution/query_improvement_policy.md`
- `.ai/brain/intelligence/search_evolution/retrieval_metrics.md`
- `.ai/brain/intelligence/search_evolution/search_evolution_backlog.md`
- `.ai/brain/intelligence/validation/validation_checklist.md`
- `.ai/brain/intelligence/validation/epic_3_final_validation_report.md`
- `.ai/brain/intelligence/validation/epic_3_acceptance_report.md`
- `.ai/brain/intelligence/validation/intelligence_capability_matrix.md`
- `.ai/brain/governance/source-of-truth-map.md`
- `.ai/brain/governance/retrieval-contracts.md`
- `.ai/brain/governance/security-preflight.md`
- `.ai/brain/governance/build-loop-subagent-policy.md`
- `.ai/brain/domains/domain_registry.yaml`
- `.ai/brain/domains/source_inventory.json`
- `.ai/brain/domains/source_of_truth_resolver.json`
- `.ai/brain/domains/cross_domain_dependency_map.json`
- `.ai/brain/domains/epic_3_impact_analysis_seed_map.json`
- `.ai/brain/domains/domain_quality_report.json`
- `.ai/brain/domains/contradiction_report.md`
- `.ai/brain/domains/knowledge_gap_report.md`

## OPERATING RULES

1. Treat Intelligence Layer outputs as local SDLC support, not product runtime features.
2. Do not add remote services, embeddings, vector databases, MCP servers, external APIs, or autonomous SDLC behavior without explicit approved scope.
3. Do not start Epic 4 implementation from this handoff alone; use an approved Epic 4 prompt/branch/phase.
4. Preserve source path, source ID, source class, authority, confidence, freshness, owner role, domain, validation status, contradictions, gaps, lifecycle status, and generation metadata.
5. Do not overwrite source-of-truth docs with generated outputs.
6. Surface contradictions, gaps, weak evidence, stale evidence, low-confidence evidence, missing owners, and blocked validation status rather than hiding them.
7. Keep prompt convention `TBD` until a canonical prompt convention source exists.
8. Respect security preflight and never read, copy, or persist secrets, `.env.local`, credentials, auth headers, private user data, payment data, or raw chat transcripts.

## USAGE CONTRACT

Future Epic 4 tasks may consume Epic 3 capabilities in this order:

1. Use `brain:search --json` to gather source-aware, ranked local evidence.
2. Use `brain:context --json --mode=maker` to package implementation context.
3. Use `brain:context --json --mode=checker` to package review context.
4. Use `brain:impact --json --mode=maker|checker` to inspect local graph-backed impact and readiness warnings.
5. Use `search_evolution/` artifacts only as advisory improvement signals. Do not assume they are runtime logs or learned ranking state.

All generated packets and reports must be followed by direct source inspection before implementation, approval, publication, or release claims.

## STOP CONDITIONS

Stop and ask for explicit approval before:

- Starting Epic 4 implementation.
- Creating agent orchestration, autonomous SDLC behavior, background automation, or unattended build loops.
- Adding remote services, external APIs, MCP, embeddings, vector DB, or network-based retrieval.
- Enabling runtime search logging, automatic feedback capture, automatic synonym application, or learned ranking behavior.
- Touching credentials, `.env.local`, tokens, auth headers, payment data, production data, deployment settings, or destructive operations.
- Overwriting canonical source-of-truth artifacts based on generated intelligence output.
- Claiming staging, production, public, native, or final release readiness from local validation only.

## OUTPUT CONTRACT

Future Epic 4 outputs should include:

- Prompt-envelope ID and phase scope.
- Source records used.
- Search queries and ranked retrieval result references.
- Maker/Checker context packet references.
- Impact report references when used.
- Contradictions, gaps, weak evidence, stale evidence, low-confidence evidence, and missing metadata.
- Stop conditions checked.
- Validation evidence.
- Human approval requirements.
- Handoff notes and unresolved risks.

## ACCEPTANCE GATE

Epic 4 is not ready to start until:

1. Epic 3 Phase 02 source-aware retrieval and JSON search output are certified locally.
2. Epic 3 Phase 03 authority-aware ranking is certified locally.
3. Epic 3 Phase 04 context packet generation is certified locally.
4. Epic 3 Phase 05 impact/dependency reasoning is certified locally.
5. Epic 3 Phase 06 search-evolution/final-validation artifacts are certified locally.
6. No required source metadata fields are dropped.
7. AI Brain remains local-first and non-product-facing.
8. Human approval boundaries remain intact.
9. A separate approved Epic 4 prompt and branch/phase plan exists.

## KNOWN LIMITS

- Epic 3 uses deterministic local retrieval and graph traversal. It is not semantic search and does not use embeddings.
- Search-evolution JSONL artifacts are manually seeded policy examples unless a future approved phase adds explicit opt-in runtime logging.
- Local validation is necessary evidence for Epic 3 completion, but it does not prove GitHub PR checks, merge readiness, native readiness, production readiness, or final release readiness.
