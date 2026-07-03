# Intelligence Layer Schema

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-schema` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines shared metadata and contract expectations for Epic 3 Intelligence Layer outputs. |
| domain | AI Brain intelligence |
| created | 2026-07-02 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-02 |

## Purpose

This schema describes the shared metadata every Intelligence Layer output must preserve. It is designed for local deterministic retrieval, ranking, context packets, impact analysis, dependency reasoning, validation, search-evolution artifacts, and future Epic 4 handoff.

The machine-readable field contract lives in `INTELLIGENCE_SCHEMA.yaml`. Capability-specific JSON Schemas live inside their capability folders:

- `retrieval/retrieval_record.schema.json`
- `context/context_packet.schema.json`
- `impact/impact_report.schema.json`

## Required Shared Metadata

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `source_path` | string | Yes | Repository-relative path to the source file or source root. |
| `source_id` | string or null | Yes | Stable ID from the source artifact when available, such as `KS-001`, `XD-001`, or `KC-003`; use `null` only when no source ID exists. |
| `source_class` | enum | Yes | Source class from `.ai/brain/governance/source-of-truth-map.md` or `.ai/brain/domains/source_inventory.json`. |
| `authority` | string | Yes | What the source is allowed to decide or how it should be used. |
| `confidence` | enum | Yes | Evidence strength: `High`, `Medium`, `Low`, or `TBD`. |
| `freshness` | object | Yes | Review and staleness metadata from the source when available. |
| `domain` | string or array | Yes | Owning knowledge domain or domains. |
| `owner_role` | string | Yes | Accountable role, not necessarily a named person. |
| `validation_status` | enum | Yes | Validation state of the output or source claim. |
| `contradictions` | array | Yes | Contradiction IDs, summaries, or empty array. Do not suppress known contradictions. |
| `gaps` | array | Yes | Knowledge gap IDs, summaries, or empty array. Use `TBD` instead of inventing missing facts. |
| `lifecycle_status` | enum | Yes | Usability state such as `draft`, `active`, `needs-review`, `superseded`, or `archived`. |
| `generated_at` | string or null | Yes | ISO 8601 timestamp for generated outputs; `null` for hand-authored contracts. |
| `generated_by` | string or null | Yes | Script, command, automation, or agent that generated the output; `null` for hand-authored contracts. |

## Source Class Values

Use the source classes defined by AI Brain governance and domains:

- `canonical`
- `source_code`
- `test`
- `config`
- `adapter`
- `memory`
- `advisory`
- `generated`
- `template`
- `archive`
- `TBD`

`excluded` may appear in source inventories but should not be emitted as a ranked retrieval result unless the output is explicitly explaining why a source was rejected.

## Validation Status Values

Use these statuses consistently:

- `validated`: Direct source evidence and required checks exist.
- `partially_validated`: Some evidence exists, but gaps or missing checks remain.
- `needs-review`: Owner or checker review is required before relying on the output.
- `blocked`: A contradiction, missing source, security boundary, or policy gate prevents use.
- `TBD`: Validation state is unknown.

## Freshness Model

Every output should preserve source freshness when available:

```json
{
  "last_reviewed": "2026-07-02",
  "review_after": "2026-08-02",
  "freshness_label": "Current",
  "stale": false,
  "source_last_updated": "2026-07-02"
}
```

Allowed freshness labels are `Current`, `Review soon`, `Stale`, and `TBD`.

## Contradiction And Gap Handling

Future Intelligence Layer outputs must surface contradictions and gaps. They must not hide contradictions by choosing a convenient source, and they must not infer missing facts.

Use source-backed IDs where available:

- Contradictions from `.ai/brain/domains/contradiction_report.md`, such as `KC-003`.
- Gaps from `.ai/brain/domains/knowledge_gap_report.md`, such as `KG-E3-001`.
- Dependency IDs from `.ai/brain/domains/cross_domain_dependency_map.json`, such as `XD-014`.
- Entity relationship IDs from `.ai/brain/domains/epic_3_impact_analysis_seed_map.json`, such as `E3-REL-001`.

## Phase Boundaries

Phase 01 defines contracts only.

Phase 02 implements source-aware retrieval and JSON search output. Phase 03 implements authority-aware ranking. Phase 04 implements context packet generation. Phase 05 implements deterministic local impact/dependency reasoning from Epic 2 graph inputs. Phase 06 implements search-evolution policy/log artifacts and final local validation reporting.

No schema authorizes runtime app changes, remote services, embeddings, vector databases, MCP servers, autonomous SDLC behavior, runtime search evolution behavior, Epic 4 Agent Harness behavior, or source-of-truth overwrites.
