# Epic 6 Retrieval Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-retrieval-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines retrieval query, result, ranking, citation, agent-use, and governance precedence policy for Epic 6 retrieval memory. |
| domain | AI Brain retrieval memory |
| epic | `epic-6` |
| phase | `phase-06-embeddings-vector-db-retrieval-memory` |
| prompt_id | `MIP-E6-PHASE06-EMBEDDINGS-VECTOR-RETRIEVAL-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Retrieval memory helps agents find relevant approved local context. It does not replace direct source inspection, source-of-truth ranking, approval records, validation, Checker review, stop conditions, or human decisions.

## Retrieval Query Contract

Every future retrieval query must include:

- Query ID.
- Requesting agent ID.
- Task ID or prompt ID.
- Purpose.
- Authority level.
- Allowed source types.
- Allowed source paths or path prefixes.
- Forbidden source paths or patterns.
- Sensitivity ceiling.
- Max results.
- Freshness requirement.
- Conflict handling mode.
- Audit ID.

Queries must fail closed when the requesting authority level, source scope, sensitivity ceiling, or audit ID is missing.

## Retrieval Result Contract

Every result must include:

- Result ID.
- Query ID.
- Source path.
- Source type.
- Source locator such as heading, line, schema object, or section when available.
- Matched chunk ID.
- Rank score and ranking factors.
- Authority level.
- Sensitivity class.
- Review status.
- Stale status.
- Conflict status.
- Deletion key.
- Citation text or citation pointer.
- Use limits.

Results without source path, sensitivity class, review status, stale status, or deletion key are invalid and must not be used.

## Ranking

Retrieval ranking must combine:

| Factor | Effect |
| --- | --- |
| Source authority | Canonical and active epic source files outrank advisory, memory, generated, and temporary context. |
| Sensitivity | Lower sensitivity preferred; sensitive project knowledge requires explicit approval and narrower display. |
| Review status | Reviewed and active artifacts outrank drafts, stale records, or warning-bearing reports. |
| Freshness | Current source and non-stale vectors outrank older or superseded records. |
| Similarity | Semantic similarity helps recall but cannot override governance ranking. |
| Exact path or term match | Boosts precise source/path matches. |
| Conflict status | Conflicting results route to review and must not be merged silently. |

## Internal Citation

Agents may use retrieved context only when they cite or internally record:

- Source path.
- Source locator when available.
- Retrieval query ID.
- Retrieval audit ID.
- Review/stale status.
- Whether direct source inspection is still required.

For governance, security, release, authority, and stop-condition decisions, retrieved context is a pointer to inspect sources, not final evidence by itself.

## Agent Use Rules

| Agent/action | Retrieval use |
| --- | --- |
| Main agent planning | May use approved retrieval to find sources, then inspect source files directly for final claims. |
| Brain Update Agent | May use retrieval only after retrieval memory is approved; conflicting results go to review queue. |
| Developer/Creator agents | May request retrieval through main-agent policy; cannot widen source or sensitivity scope. |
| Checker agents | May use retrieval as a source-discovery aid, but certification must cite inspected source files. |
| Autonomous loop | Future only; requires loop approval plus retrieval approval. |

## Governance Precedence

Retrieved context must never override:

1. Active stop conditions.
2. Epic 6 authority levels.
3. Approval records.
4. Source-of-truth map.
5. Current canonical source files.
6. Security and privacy rules.
7. Checker, Maintainer/Governance, or human reviewer blockers.

If retrieval conflicts with any higher-priority governance source, stop, cite the conflict, and route to review.

## Forbidden Retrieval Behavior

- Querying secret, credential, `.env*`, private, production, payment, or auth data.
- Querying local machine/user-private files outside approved repository paths.
- Using remote retrieval without approved `L6` connector policy.
- Using MCP without approved `L7` policy.
- Using retrieval output to claim approval, execution readiness, release readiness, or source-of-truth status.
- Injecting retrieved context into agent prompts without source path and audit metadata.
- Continuing when retrieved results conflict with authority, stop, approval, or source-of-truth rules.

## Status

This policy defines retrieval memory behavior but does not implement a retriever, runner, index, provider, connector, background job, or autonomous retrieval loop.
