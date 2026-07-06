# Epic 6 Knowledge Conflict Resolution

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-knowledge-conflict-resolution` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines conflict detection, source ranking, resolution, review routing, and stale knowledge handling for Epic 6 knowledge updates. |
| domain | AI Brain knowledge and memory governance |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Knowledge conflicts must not be resolved silently. This document defines how the Knowledge Update Loop detects contradictions, ranks sources, routes uncertainty, and updates or supersedes stale knowledge.

## Conflict Types

| Type | Example | Default action |
| --- | --- | --- |
| Canonical conflict | Two canonical files disagree. | Stop and route to review queue/open decision. |
| Canonical versus memory | Memory contradicts active source-of-truth. | Canonical wins; supersede or correct memory. |
| Canonical versus generated | Generated index/context output contradicts source file. | Source file wins; regenerate generated artifact. |
| Advisory versus source | Checker/review report contradicts canonical source. | Check finding registry or route to review. |
| Agent output conflict | Subagent output conflicts with source evidence or another agent. | Main-agent source inspection and review queue. |
| Validation conflict | Command output contradicts prior validation evidence. | Use latest reproducible command; preserve prior evidence as historical. |
| Release/handoff conflict | Handoff says ready but certificate/gate says blocked. | Gate/certificate/source policy wins. |
| Authority conflict | Artifact claims broader authority than authority model permits. | Authority model wins; record warning or blocker. |

## Source Ranking

Use this ranking unless the source-of-truth map specifies a more specific rule:

1. Current canonical source files.
2. Active epic workspace state for that epic.
3. Accepted ADRs, product decisions, architecture docs, validation policies, release policies.
4. Accepted review findings recorded in the finding registry.
5. Current validation command output.
6. Advisory Checker/review reports.
7. Memory with source evidence.
8. Generated context, impact, index, and search artifacts.
9. Agent or subagent output.
10. Temporary task context.

## Resolution Process

1. Detect contradiction.
2. Classify source classes.
3. Identify canonical owner or reviewer.
4. Check freshness and review dates.
5. Check whether a review finding was accepted.
6. Prefer higher-ranked source when clear.
7. If unclear, create review queue item or open decision.
8. Do not write durable memory until resolution is accepted.
9. If memory is stale or wrong, supersede it rather than deleting silently.
10. Audit the resolution and rollback path.

## Stale Knowledge Detection

Knowledge is stale when:

- `review_after` date has passed.
- Source file was superseded.
- Validation command changed behavior.
- Epic phase/gate outcome changed.
- Review finding was accepted/rejected after the memory was written.
- Authority level, stop condition, or approval model changed.
- Product or architecture decision changed.
- The knowledge references a branch, commit, certificate, or release state that is no longer current.

## Stale Knowledge Actions

| Stale item | Action |
| --- | --- |
| Memory entry | Add supersession or correction entry; do not delete silently. |
| Knowledge doc | Patch with updated source evidence and review metadata. |
| Generated index/context | Regenerate. |
| Review report | Keep as advisory history; create accepted finding or superseding review if needed. |
| Open decision | Mark resolved, superseded, or deferred with evidence. |
| Epic workspace state | Update active epic workspace only through approved phase work. |

## Conflict Stop Conditions

Stop when:

- Conflict affects authority, approval, security, release, source-of-truth, or stop-condition behavior.
- Proposed resolution would weaken governance or validation.
- Sensitive data appears in any source.
- Evidence depends only on generated/advisory/subagent output.
- Correct owner/reviewer is unknown.
- Resolution would require remote retrieval, MCP, embeddings, vector DB, external API, or remote service in Phase 05.

## Review Queue Handoff

A conflict handoff must include:

- Conflict ID.
- Conflicting claims.
- Source paths.
- Source classes.
- Freshness/review dates.
- Proposed ranking.
- Sensitive-data exclusion result.
- Recommended reviewer.
- Suggested resolution or open question.
- Rollback/supersession path.
