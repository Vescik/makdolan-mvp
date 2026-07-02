# Retrieval Ranking Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-ranking-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines future authority-aware ranking policy for Epic 3 retrieval without implementing ranking code. |
| domain | AI Brain retrieval |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Purpose

This policy defines how future Phase 03 authority-aware ranking should order local retrieval results. It is policy only. It does not implement a ranking engine.

Phase 02 will implement source-aware retrieval and JSON search output. Phase 03 will implement authority-aware ranking using this policy and `retrieval_record.schema.json`.

## Ranking Inputs

Future ranking must consider:

- Query relevance from deterministic local search.
- Source class from AI Brain governance and domain inventories.
- Authority and source-of-truth routing from `.ai/brain/governance/source-of-truth-map.md` and `.ai/brain/domains/source_of_truth_resolver.json`.
- Confidence from `.ai/brain/domains/source_confidence_policy.md`.
- Freshness from source metadata and domain freshness policy.
- Owner role and domain ownership.
- Validation status and quality/readiness evidence.
- Contradictions and gaps.
- Whether the source is generated, advisory, memory, archive, or template.

## Authority Ordering

When two results have equivalent relevance, rank in this order unless the source-of-truth map says otherwise:

1. Current source code, tests, executable scripts, and CI config for shipped behavior and validation facts.
2. Active canonical product, architecture, data, validation, security, governance, and epic workspace docs for decisions within their authority.
3. ADRs for accepted architecture decisions.
4. Active domain routing artifacts for source discovery, impact seeds, contradictions, gaps, and owner routing.
5. Memory entries for durable operating history.
6. Advisory reviews and planning artifacts after checking accepted status and source evidence.
7. Generated context packs, impact reports, indexes, and summaries as navigation aids.
8. Templates and archived files only when the query asks for scaffolds or history.

## Required Downgrades

Downgrade results when:

- `source_class` is `generated`, `advisory`, `memory`, `template`, or `archive` and a current canonical/source-code/test result answers the same question.
- `confidence` is `Medium`, `Low`, or `TBD`.
- `freshness.freshness_label` is `Review soon`, `Stale`, or `TBD`.
- `validation_status` is `partially_validated`, `needs-review`, `blocked`, or `TBD`.
- The source is connected to unresolved contradictions or blocking gaps.
- The result could expand MVP scope, public-readiness claims, release readiness, security, auth, payment, external data, provider, analytics, persistence, or automation behavior without approval.

## Required Surfacing

Do not hide lower-ranked contradictions or gaps. If a top-ranked result is contradicted or blocked, the retrieval output must include:

- Contradiction ID and summary.
- Gap ID and summary.
- A clear stop condition when the gap blocks implementation, release, or readiness claims.
- Suggested canonical sources to inspect next.

## Determinism Rules

Future ranking must be deterministic:

- Use local files only.
- Do not use embeddings, vector databases, remote APIs, network calls, MCP servers, or model-generated relevance scores.
- Tie-break on explicit metadata, then stable path ordering.
- Include `rank_explanation` so agents can audit why a result was ordered.

## Scope Guardrail

Ranking must never promote Business hypotheses, future architecture, generated summaries, memory, or advisory reports into implementation scope unless Product, Architecture, Security, Operations, and Testing source-of-truth evidence supports the promotion.
