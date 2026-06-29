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
