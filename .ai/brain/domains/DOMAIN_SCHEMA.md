# Knowledge Domain Schema

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-domain-schema` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines the shared schema for AI Brain Layer 2 Knowledge Domain files. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Required Domain Metadata

Every domain file must include a metadata table with:

| Field | Required value |
| --- | --- |
| `id` | Stable lowercase identifier. |
| `class` | Usually `canonical`; use `memory`, `advisory`, `template`, or `generated` only when appropriate. |
| `owner` | Role accountable for the domain file. |
| `status` | `active`, `needs-review`, `draft`, `superseded`, or `archived`. |
| `authority` | What the file is allowed to decide. |
| `domain` | Domain name. |
| `created` | Creation date. |
| `last_reviewed` | Last review date. |
| `review_after` | Freshness review date. |

## YAML Schema

The reusable machine-readable schema is stored in `DOMAIN_SCHEMA.yaml`.

Agents should use the YAML schema when generating, validating, or converting full domain records. Markdown domain files remain the current human-readable representation, but they must preserve the same concepts: ownership, lifecycle, source authority, source confidence, freshness, dependencies, validation, open questions, and agent usage rules.

## Required Claim Shape

Important claims must be represented in tables with:

| Field | Meaning |
| --- | --- |
| Claim | Short statement. |
| Source | Source path or command. |
| Confidence | `High`, `Medium`, `Low`, or `TBD`. |
| Freshness | `Current`, `Review soon`, `Stale`, or `TBD`. |

## Required Domain Files

Each domain directory must contain:

| File | Purpose |
| --- | --- |
| `README.md` | Domain ownership, boundaries, and current structured knowledge. |
| `source-map.md` | Canonical, supporting, advisory, generated, code, and test sources. |
| `glossary.md` | Domain terms future agents should use consistently. |
| `decision-log.md` | Accepted, proposed, deferred, or TBD domain decisions. |
| `rules.md` | Domain-specific rules, stop conditions, and source-of-truth rules. |
| `dependencies.md` | Upstream and downstream domain dependencies. |
| `open-questions.md` | Unknowns and unresolved decisions. |
| `validation-report.md` | Current validation status and required validation for changes. |

## Unknowns And Contradictions

- Unknown information must be written as `TBD`.
- Contradictions must be listed in `CONTRADICTIONS_AND_GAPS.md` or the relevant domain open-questions file.
- Do not silently resolve contradictions between canonical sources.
- Prefer current implementation over outdated docs when behavior is already shipped, but record the mismatch.

## Field-By-Field Explanation

| Field | Meaning |
| --- | --- |
| `id` | Stable domain identifier for retrieval and references. |
| `name` | Human-readable domain name. |
| `description` | Domain purpose and scope summary. |
| `owner_role` | Accountable role for review and correctness. |
| `status` | Current usability state: `active`, `needs-review`, `draft`, `superseded`, or `archived`. |
| `lifecycle` | Created, updated, reviewed, supersession, and change-summary metadata. |
| `source_of_truth` | Ordered canonical/current sources with class, authority, confidence, and freshness. |
| `accepted_sources` | Sources or source classes that may support domain claims. |
| `rejected_sources` | Sources that cannot drive decisions without promotion or review. |
| `entities` | Domain concepts, actors, files, workflows, or artifacts. |
| `relationships` | Links between domain entities. |
| `decisions` | Accepted, proposed, deferred, rejected, superseded, or unknown decisions. |
| `constraints` | Scope limits, hard rules, and stop conditions. |
| `rules` | Agent-operational rules for using or changing the domain. |
| `freshness_policy` | Review cadence, stale thresholds, refresh triggers, and stale handling. |
| `validation_policy` | Required checks, escalation triggers, evidence, and skip policy. |
| `agent_usage_policy` | Allowed/prohibited agent uses, must-read sources, and conflict handling. |
| `quality_gates` | Gates required before a domain is considered usable. |
| `open_questions` | Unknowns agents must not answer by inference. |
| `dependencies` | Cross-domain dependencies and impact validation. |
| `last_updated` | Last update date for the domain instance. |
| `review_cycle` | Domain review cadence. |

## Required Fields

The YAML schema's `required_top_level_sections` list is authoritative for full structured domain records. Required fields are: `id`, `name`, `description`, `owner_role`, `status`, `lifecycle`, `source_of_truth`, `accepted_sources`, `rejected_sources`, `entities`, `relationships`, `decisions`, `constraints`, `rules`, `freshness_policy`, `validation_policy`, `agent_usage_policy`, `quality_gates`, `open_questions`, `dependencies`, `last_updated`, and `review_cycle`.

## Optional Fields

Optional fields are `examples`, `retrieval_hints`, `migration_notes`, `audit_history`, and `related_files`.

## Agent Usage Notes

- Use the schema for structured domain generation and Epic 3 retrieval design.
- Read source paths before implementing behavior from a domain claim.
- Treat `TBD` as a stop signal for factual inference.
- Use `rejected_sources` only for history or navigation unless a source is promoted by governance.
- When sources conflict, apply `.ai/brain/governance/source-of-truth-map.md` before acting.

## Schema Validation Rules

- Every required top-level section must exist.
- Every source-backed item must include source, confidence, and freshness when the item schema requires them.
- Unknown factual values must be represented as `TBD`.
- Dependencies must use one of the eight registered domain names.
- Validation policy must include required checks, escalation triggers, evidence requirements, and skip policy.
- Agent usage policy must include allowed uses, prohibited uses, must-read sources, and conflict resolution.
