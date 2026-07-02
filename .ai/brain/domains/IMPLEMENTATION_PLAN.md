# Epic 2 Knowledge Domains Implementation Plan

Metadata:

| Field | Value |
| --- | --- |
| id | `epic2-knowledge-domains-implementation-plan` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the Epic 2 strategy, build plan, and acceptance criteria for Layer 2 Knowledge Domains. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Implementation Strategy

Create a reference-first domain layer under `.ai/brain/domains/` that organizes existing Makdolan knowledge without inventing facts or replacing source-of-truth documents.

## Build Plan

| Step | Output | Validation |
| --- | --- | --- |
| Define shared schema and policies. | `DOMAIN_SCHEMA.md`, confidence and freshness policies. | Metadata and source inspection. |
| Register all eight domains. | `DOMAIN_REGISTRY.md`. | Ensure each domain has owner, scope, rules, validation, freshness. |
| Create domain skeleton files. | Eight domain folders with required files. | File existence and source-aware claim tables. |
| Populate source-aware knowledge. | Domain README, source maps, glossaries, decisions, rules, dependencies, open questions, validation reports. | Cross-check against canonical docs, code, tests, and CI. |
| Identify contradictions and gaps. | `CONTRADICTIONS_AND_GAPS.md`. | Unknowns marked `TBD`; contradictions not hidden. |
| Prepare Epic 3 handoff. | `EPIC3_HANDOFF_PACKET.md`. | Handoff includes dependencies, gaps, and retrieval needs. |

## Domain-By-Domain Build Plan

| Domain | First build focus | Done when |
| --- | --- | --- |
| Product | MVP boundaries, source hierarchy, backlog intake. | Agents can answer "what is in scope?" with sources. |
| UX | Current flow, research plan, accessibility gaps. | Agents can inspect user flow and know missing research evidence. |
| Design | UI primitive map, design gaps, open decisions. | Agents know design is source-light and must not invent a design system. |
| Architecture | ADRs, current-vs-future architecture, data/scoring constraints. | Agents can separate current local app from future services. |
| Development | Module map, implementation ownership, workflow commands. | Agents know where code changes belong. |
| Testing | Validation profile routing, tests, CI, smoke checks. | Agents can pick validation by change scope. |
| Operations | CI, release gates, automation/security restrictions. | Agents know what is safe locally and what requires approval. |
| Business | Monetization stance, metrics, commercial unknowns. | Agents know business hypotheses do not expand MVP scope. |

## Acceptance Criteria

- All eight domains exist.
- Each domain has the required eight files.
- Each domain defines ownership, boundaries, source-of-truth rules, validation rules, and freshness rules.
- Important claims include source, confidence, and freshness.
- Unknowns are marked `TBD`.
- Contradictions and gaps are recorded.
- Epic 3 can consume the registry, schema, dependencies, and handoff packet.
