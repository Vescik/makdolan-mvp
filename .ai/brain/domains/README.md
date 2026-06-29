# AI Brain Knowledge Domains

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-knowledge-domains` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the Layer 2 Knowledge Domains entrypoint and routes agents to source-aware domain knowledge. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

Knowledge Domains organize Makdolan project knowledge into thin, source-aware, validated domain entrypoints. They do not replace canonical project sources, app source code, tests, AI Brain governance, or epic workspaces.

## Domain Set

| Domain | Owner role | Status | Entrypoint |
| --- | --- | --- | --- |
| Product | Product owner | `active` | `product/README.md` |
| UX | UX researcher | `active` | `ux/README.md` |
| Design | Design system owner | `needs-review` | `design/README.md` |
| Architecture | Architecture review board | `active` | `architecture/README.md` |
| Development | Engineering lead | `active` | `development/README.md` |
| Testing | Quality lead | `active` | `testing/README.md` |
| Operations | Operations owner | `active` | `operations/README.md` |
| Business | Business owner | `needs-review` | `business/README.md` |

## Root Contracts

| File | Purpose |
| --- | --- |
| `IMPLEMENTATION_PLAN.md` | Epic 2 implementation strategy, build plan, and acceptance criteria. |
| `DOMAIN_SCHEMA.md` | Shared schema every domain must follow. |
| `DOMAIN_SCHEMA.yaml` | Machine-readable structured domain schema for full domain records and future Epic 3 retrieval. |
| `DOMAIN_REGISTRY.md` | Registry of all eight domains, owners, authority, and status. |
| `SKELETON_SPEC.md` | Required per-domain file skeleton. |
| `SOURCE_CONFIDENCE_POLICY.md` | Confidence scoring policy for domain claims. |
| `FRESHNESS_POLICY.md` | Freshness and review policy for domain claims and files. |
| `CROSS_DOMAIN_DEPENDENCIES.md` | Cross-domain dependency and impact model. |
| `VALIDATION_MODEL.md` | Validation requirements for domain changes. |
| `SOURCE_AUDIT.md` | Audited source inventory used for initial population. |
| `CONTRADICTIONS_AND_GAPS.md` | Known contradictions and knowledge gaps. |
| `EPIC3_HANDOFF_PACKET.md` | Handoff packet for Epic 3 Intelligence Layer consumption. |

## Use Rules

- Read `.ai/brain/governance/source-of-truth-map.md` before treating any domain claim as authoritative.
- Follow domain source maps to canonical sources before implementing behavior.
- Treat generated files, context packs, planning reports, review reports, and memory as supporting evidence unless the source-of-truth map says otherwise.
- Mark unknowns as `TBD`; do not infer missing product, release, design, business, or operational decisions.
- Do not copy secrets, `.env.local` values, credentials, private user data, payment data, or raw chat transcripts into domain files.
