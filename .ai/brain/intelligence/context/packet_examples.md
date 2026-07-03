# Context Packet Examples

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-intelligence-context-packet-examples` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Provides representative Maker and Checker packet examples for Epic 3 context generation. |
| domain | AI Brain context |
| created | 2026-07-02 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

Epic 3 Phase 04 implements deterministic local Maker and Checker context packets from Phase 03 ranked JSON retrieval output.

Use silent npm output when piping JSON:

```bash
npm --silent run brain:context -- "Product MVP budget recommendation" --json --mode=maker --intent=implementation --domain=Product --limit=5
npm --silent run brain:context -- "Testing coverage smoke diff gate" --json --mode=checker --intent=review --domain=Testing --limit=5
```

Existing Markdown context-pack generation remains available without `--json`:

```bash
npm run brain:context -- "Short task name" --phase=DISCOVER
```

Generated packets are advisory task-start maps. They must not be treated as source of truth, and agents must inspect the returned source paths before planning, editing, approving, or rejecting work.

## Output Shape

All generated JSON packets include:

- `packet_id`
- `generated_at`
- `generated_by`
- `objective`
- `intent_type`
- `mode`
- `relevant_domains`
- `source_evidence`
- `ranked_results`
- `facts`
- `constraints`
- `dependencies`
- `contradictions`
- `gaps`
- `open_questions`
- `assumptions_not_allowed`
- `validation_requirements`
- `tests_or_checks`
- `stop_conditions`
- `human_review_required`
- `safe_to_proceed`
- `confidence_summary`
- `freshness_summary`
- `metadata_missing`
- `suggested_next_files`
- `warnings`
- `validation`

## Example: Maker Product/Development Task

Command:

```bash
npm --silent run brain:context -- "Product MVP budget recommendation" --json --mode=maker --intent=implementation --domain=Product --limit=5
```

Expected behavior:

- `mode` and `packet_type` are `maker`.
- Ranked Product evidence is copied into `source_records`, `source_evidence`, and `ranked_results`.
- Maker constraints emphasize source-backed implementation scope and validation.
- Gaps and contradictions remain visible when retrieval surfaces them.

Representative excerpt:

```json
{
  "schema_version": "1.0",
  "packet_type": "maker",
  "mode": "maker",
  "intent_type": "implementation",
  "objective": "Product MVP budget recommendation",
  "relevant_domains": [{ "domain": "Product", "owner_role": "Product owner", "reason": "Requested target domain.", "confidence": "High" }],
  "ranked_results": { "ranking_status": "generated", "policy": ".ai/brain/intelligence/retrieval/ranking_policy.md", "results": [] },
  "warnings": ["Generated context packet is advisory and must not be treated as source of truth."],
  "validation": { "phase_04_context_packet_generation": true, "phase_05_impact_traversal": false }
}
```

## Example: Checker Product/Testing Task

Command:

```bash
npm --silent run brain:context -- "Testing coverage smoke diff gate" --json --mode=checker --intent=review --domain=Testing --limit=5
```

Expected behavior:

- `mode` and `packet_type` are `checker`.
- `human_review_required` is `true`.
- Constraints emphasize evidence quality, validation requirements, acceptance risk, and assumptions that must not be made.
- `tests_or_checks` includes `npm run brain:context:validate`.

Representative excerpt:

```json
{
  "packet_type": "checker",
  "mode": "checker",
  "intent_type": "review",
  "human_review_required": true,
  "safe_to_proceed": false,
  "assumptions_not_allowed": ["Do not assume Phase 05 impact/dependency traversal has run."],
  "tests_or_checks": ["npm run brain:context:validate"]
}
```

## Example: Maker UX/Design Task

Command:

```bash
npm --silent run brain:context -- "UX Design result card accessibility reason chips" --json --mode=maker --intent=implementation --domain=UX --limit=6
```

Expected behavior:

- UX and Design evidence appear in `relevant_domains` when retrieved.
- Constraints require direct source inspection before changing UI behavior.
- Freshness, confidence, and missing metadata remain visible in summaries and warnings.

## Example: Checker Operations Release-Readiness Task

Command:

```bash
npm --silent run brain:context -- "Operations release workflow certificate" --json --mode=checker --intent=release-review --domain=Operations --limit=6
```

Expected behavior:

- Operations workflow, release, rollback, or certificate evidence appears in ranked results when retrieved.
- Checker packet surfaces release-blocking gaps and stale/weak evidence.
- Stop conditions block release-readiness claims until source evidence and required checks are inspected.

## Example: Contradiction Handling

Command:

```bash
npm --silent run brain:context -- "KC-006 future Architecture services conflict" --json --mode=checker --intent=contradiction-review --limit=8
```

Expected behavior:

- `contradictions` includes the relevant contradiction.
- `stop_conditions` includes a contradiction-specific stop condition.
- `safe_to_proceed` is `false`.

Representative excerpt:

```json
{
  "mode": "checker",
  "contradictions": [{ "id": "KC-006", "summary": "Future Architecture services conflict with current local-only Development implementation.", "severity": "High", "source_path": ".ai/brain/domains/contradiction_report.md" }],
  "stop_conditions": ["Stop and inspect related contradiction records before approving or implementing affected behavior."],
  "safe_to_proceed": false
}
```

## Example: Knowledge Gap Handling

Command:

```bash
npm --silent run brain:context -- "KG-IMP-001 backend API provider contracts missing" --json --mode=checker --intent=gap-review --limit=8
```

Expected behavior:

- `gaps` includes the relevant gap.
- `open_questions` includes the gap as a review question when applicable.
- `metadata_missing` preserves missing or `TBD` source fields instead of omitting them.
- `stop_conditions` blocks implementation, validation, or release claims when the gap is blocking.

Representative excerpt:

```json
{
  "mode": "checker",
  "gaps": [{ "id": "KG-IMP-001", "summary": "Backend, API, provider, authentication, authorization, queue, and event contracts are missing because they are not shipped.", "severity": "High", "source_path": ".ai/brain/domains/knowledge_gap_report.md" }],
  "open_questions": [{ "id": "KG-IMP-001", "question": "Backend, API, provider, authentication, authorization, queue, and event contracts are missing because they are not shipped.", "owner_role": "TBD", "blocking_status": "blocking", "source_path": ".ai/brain/domains/knowledge_gap_report.md" }],
  "safe_to_proceed": false
}
```

## Known Limits

- Phase 04 consumes ranked retrieval results; it does not implement Phase 05 graph-backed impact/dependency traversal.
- `dependencies` are derived only from domains already visible in retrieved evidence metadata.
- Context packets inherit the Phase 03 keyword prefilter limit.
- Generated packet output remains advisory and must be regenerated when source evidence changes.
