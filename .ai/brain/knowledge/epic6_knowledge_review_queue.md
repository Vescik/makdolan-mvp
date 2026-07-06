# Epic 6 Knowledge Review Queue

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-knowledge-review-queue` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines review queue routing, item fields, reviewer roles, outcomes, and escalation behavior for uncertain or conflicting knowledge updates. |
| domain | AI Brain knowledge and memory governance |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

The Knowledge Review Queue prevents unverified knowledge pollution. Any uncertain, conflicting, high-impact, governance-sensitive, security-sensitive, or release-sensitive knowledge update must enter the queue before it is written as durable memory or source-of-truth knowledge.

The JSON shape is scaffolded in `knowledge_review_queue.schema.json`.

## Queue Entry Fields

| Field | Required | Meaning |
| --- | --- | --- |
| `queue_item_id` | Yes | Stable local review item ID. |
| `category` | Yes | Knowledge category. |
| `proposed_update_summary` | Yes | Concise proposed change. |
| `proposed_target_path` | Yes | Intended write path or `undecided`. |
| `source_evidence` | Yes | Direct source paths, commands, reports, or reviews. |
| `evidence_quality` | Yes | Direct, mixed, generated-only, stale, conflicting, or insufficient. |
| `conflict_summary` | Conditional | Required when knowledge conflicts. |
| `sensitive_data_check` | Yes | Secret/private/production data exclusion result. |
| `authority_level_required` | Yes | `L1`, `L2`, `L3`, or higher if later approved. |
| `reviewers_required` | Yes | Main-agent, Checker, Maintainer/Governance, human, security, release, or owner. |
| `decision` | Yes | Pending, accepted, accepted-with-warnings, deferred, rejected, superseded, or blocked. |
| `rollback_or_supersession` | Yes | How to revert or supersede if later wrong. |
| `created_at` | Yes | Date/time. |
| `review_after` | Yes | Review date or expiry. |

## Queue Triggers

Route to queue when:

- Source evidence is incomplete, stale, generated-only, advisory-only, or contradictory.
- Canonical sources disagree.
- A memory update might alter governance, source-of-truth handling, validation, security, release, or authority behavior.
- Agent output suggests a durable rule but lacks enough evidence.
- A Developer/Creator Agent proposes memory or source-of-truth changes.
- A risk learning may require new stop conditions or changed gates.
- A release/handoff learning affects publication or release readiness.
- A proposed update may supersede existing memory.
- Sensitive-data exclusion is uncertain.

## Review Outcomes

| Outcome | Meaning | Allowed next step |
| --- | --- | --- |
| `pending` | Awaiting review. | No durable write. |
| `accepted` | Evidence and review support the update. | Write approved target path. |
| `accepted-with-warnings` | Update is useful but residual warnings remain. | Write with warning record. |
| `deferred` | More evidence or owner decision needed. | Keep in queue or open decision. |
| `rejected` | Update is unsupported, unsafe, obsolete, or out of scope. | Do not write; record rejection reason. |
| `superseded` | Later item replaces this item. | Link superseding item. |
| `blocked` | Stop condition prevents update. | Resolve blocker before retry. |

## Reviewer Routing

| Update type | Required reviewer |
| --- | --- |
| Local implementation memory | Main agent. |
| Governance or authority rule | Checker and Maintainer/Governance. |
| Source-of-truth change | Owner-aware review. |
| Security/privacy-sensitive knowledge | Security/Governance review. |
| Release/handoff knowledge | Release/Governance review. |
| Product or architecture decision | Product/architecture owner or accepted ADR/source doc. |
| Agent behavior heuristic | Checker or Maintainer/Governance. |

## Queue Storage Model

Phase 05 defines the queue model but does not create a persistent queue runner. Queue items may be stored as:

- A section in an approved review/validation report.
- An open decision in `.ai/brain/memory/open-decisions.md`.
- A future dedicated queue artifact if approved.

No background scanner, scheduled process, remote retrieval, embedding index, vector DB, MCP, external API, or remote service is introduced by this queue.

## Stop Conditions

Stop and block queue processing when:

- A proposed update contains secrets/private/production data.
- The update weakens governance, stop conditions, validation, approval, review, or security controls.
- The update claims approval or source-of-truth status without evidence.
- The update requires remote retrieval, MCP, embeddings, vector DB, external APIs, or remote services in Phase 05.
- Reviewers are missing for a high-impact update.
- Conflict cannot be resolved by available source authority.
