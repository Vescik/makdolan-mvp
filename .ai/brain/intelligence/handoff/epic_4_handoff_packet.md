# Epic 4 Agent Harness Handoff Packet

Metadata:

| Field | Value |
| --- | --- |
| id | `epic4-agent-harness-handoff-packet` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Provides an initial handoff contract placeholder from Epic 3 Intelligence Layer to future Epic 4 Agent Harness work. |
| domain | AI Brain handoff |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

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

`MIP-E4-HANDOFF-TBD`

## PROMPT NAME

Epic 4 Agent Harness Handoff Placeholder

## ROLE

Future Epic 4 Agent Harness maintainer.

## MISSION

Use Epic 3 Intelligence Layer outputs as deterministic local context inputs for agent workflow support without turning AI Brain into a product-facing AI feature or autonomous SDLC system.

## CONTEXT

Epic 3 phases provide local Intelligence Layer capabilities:

- Phase 02: source-aware retrieval and JSON search output.
- Phase 03: authority-aware ranking.
- Phase 04: context packet generation.
- Phase 05: impact/dependency reasoning.

Epic 4 must not assume final harness readiness until the relevant Epic 3 outputs are implemented, validated, certified, and accepted under the epic workflow.

## INPUTS

Required inputs for future Epic 4 work:

- `.ai/brain/intelligence/README.md`
- `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.md`
- `.ai/brain/intelligence/INTELLIGENCE_SCHEMA.yaml`
- `.ai/brain/intelligence/retrieval/retrieval_record.schema.json`
- `.ai/brain/intelligence/context/context_packet.schema.json`
- `.ai/brain/intelligence/impact/impact_report.schema.json`
- `.ai/brain/intelligence/validation/validation_checklist.md`
- `.ai/brain/governance/source-of-truth-map.md`
- `.ai/brain/governance/retrieval-contracts.md`
- `.ai/brain/governance/security-preflight.md`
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
3. Preserve source path, source ID, source class, authority, confidence, freshness, owner role, domain, validation status, contradictions, gaps, lifecycle status, and generation metadata.
4. Do not overwrite source-of-truth docs with generated outputs.
5. Surface contradictions and gaps rather than hiding them.
6. Keep prompt convention `TBD` until a canonical prompt convention source exists.
7. Respect security preflight and never read, copy, or persist secrets, `.env.local`, credentials, auth headers, private user data, payment data, or raw chat transcripts.

## TASKS

Future Epic 4 tasks are `TBD` until Epic 3 implementation phases are complete, certified, and accepted.

Likely task categories:

- Consume Maker and Checker context packets.
- Enforce stop conditions before high-risk or out-of-scope work.
- Package handoff evidence for agent-to-agent review.
- Preserve validation evidence and source provenance.
- Keep human approval boundaries for release, credentials, deployment, automation, auth, payment, production data, and destructive operations.

## OUTPUT CONTRACT

Future Epic 4 outputs should include:

- Source records with the shared intelligence metadata.
- Context packet references used.
- Validation evidence.
- Stop conditions checked.
- Human approval requirements when applicable.
- Handoff notes and unresolved risks.

## ACCEPTANCE GATE

Epic 4 is not ready to start until:

1. Epic 3 Phase 02 source-aware retrieval and JSON search output are implemented and validated.
2. Epic 3 Phase 03 authority-aware ranking is implemented and validated.
3. Epic 3 Phase 04 context packet generation is implemented and validated.
4. Epic 3 Phase 05 impact/dependency reasoning is implemented and validated.
5. No required source metadata fields are dropped.
6. AI Brain remains local-first and non-product-facing.
7. Human approval boundaries remain intact.
