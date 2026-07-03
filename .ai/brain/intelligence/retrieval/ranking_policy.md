# Retrieval Ranking Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-ranking-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines authority-aware ranking policy for Epic 3 retrieval. |
| domain | AI Brain retrieval |
| created | 2026-07-02 |
| last_reviewed | 2026-07-02 |
| review_after | 2026-08-02 |

## Purpose

This policy defines how Phase 03 authority-aware ranking orders local retrieval results. Ranking remains deterministic, local-first, and advisory.

Phase 02 implemented source-aware retrieval and JSON search output. Phase 03 implements authority-aware ranking using this policy and `retrieval_record.schema.json`.

## Ranking Inputs

Ranking considers:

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

## Phase 03 Initial Weights

These are conservative Phase 03 defaults. They are intentionally simple and deterministic so future checker runs can audit the score without a model, embedding index, network service, or vector database.

| Signal | Positive weights | Penalties |
| --- | --- | --- |
| Query match strength | Existing keyword score divided by 4, capped at `30`. | None. |
| Domain relevance | `+10` exact domain query match; `+5` token-level domain match. | `0` when unknown. |
| Source class | `source_code`/`test` `+24`; `config` `+22`; `canonical` `+20`; `adapter` `+12`; `memory` `+6`. | `advisory` `0`; `generated` `-8`; `template` `-10`; `archive` `-14`; `TBD` `-16`. |
| Authority/source-of-truth | `+18` source-of-truth or authority-defining text; `+12` primary; `+10` approved/accepted/ADR; `+4` supporting. | `-8` unknown/TBD authority. |
| Confidence | `High` `+14`; `Medium` `+4`. | `Low` `-10`; `TBD` `-12`. |
| Freshness | `Current` `+10`. | `Review soon` `-3`; `Stale` `-14`; `TBD` `-8`. |
| Validation status | `validated` `+10`; `partially_validated` `+2`. | `needs-review` `-8`; `blocked` `-24`; `TBD` `-10`. |
| Owner role presence | `+4` when owner role is known. | `0` when unknown/TBD; missing owner is also represented in `metadata_missing` when applicable. |
| Source path specificity | `+6` exact file path; `+3` folder/pattern source. | `0` unknown. |
| Contradictions | `+3` resolved contradiction visibility. | `-10` related contradiction; `-16` high-severity unresolved contradiction. |
| Gaps | None, except issue report boost below. | `-8` related gap; `-16` high-severity or blocking gap. |
| Issue report surfacing | `+18` for contradiction/gap report result files so blockers remain visible. | Issue reports still keep their contradiction/gap penalties. |
| Metadata completeness | None. | `-3` per field in `metadata_missing`. |

## Phase 03 Ranking Tiers

| Tier | Rule |
| --- | --- |
| `canonical` | Score `>= 82` and not blocked. |
| `strong` | Score `>= 62` and not blocked. |
| `usable` | Score `>= 38` and not blocked. |
| `weak` | Score below `38` and not blocked/unknown. |
| `blocked` | Validation status is `blocked` or a blocking related gap exists. |
| `unknown` | Source class/confidence is `TBD` or four or more metadata fields are missing. |

## Phase 03 Output Fields

Ranked JSON retrieval records include:

- `ranking_score`.
- `ranking_tier`.
- `ranking_explanation`.
- `ranking_signals`.
- `ranking_penalties`.
- `ranking_warnings`.

The legacy `rank_explanation` field remains as a backward-compatible alias of `ranking_explanation`.
