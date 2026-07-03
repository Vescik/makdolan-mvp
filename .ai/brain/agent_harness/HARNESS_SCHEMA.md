# Agent Harness Schema

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-schema` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines shared metadata expectations for Epic 4 Agent Harness documents and future contract artifacts. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

This schema defines shared metadata expectations for Agent Harness documents. It aligns with Epic 3 Intelligence Layer metadata and AI Brain source-of-truth governance instead of inventing a competing contract.

The machine-readable planning companion is `HARNESS_SCHEMA.yaml`.

## Scope

Phase 01 covers shared harness metadata only. It does not define goal contracts, role contracts, Maker/Checker loop schemas, handoff schemas, validation gates, tool-use matrices, escalation matrices, orchestration readiness records, or Epic 5 automation.

## Required Document Metadata

New Agent Harness Markdown contracts should include a metadata table with:

| Field | Required | Meaning |
| --- | --- | --- |
| `id` | Yes | Stable lowercase identifier for the harness artifact. |
| `class` | Yes | File class from AI Brain source-of-truth governance. |
| `owner` | Yes | Role accountable for review and maintenance. |
| `status` | Yes | `draft`, `active`, `needs-review`, `superseded`, or `archived`. |
| `authority` | Yes | What the artifact is allowed to decide. |
| `domain` | Yes | Knowledge or workflow domain. |
| `created` | Yes | Creation date. |
| `last_reviewed` | Yes | Last review date. |
| `review_after` | Yes | Freshness review date. |
| `supersedes` | No | Prior artifact or decision replaced by this one. |
| `superseded_by` | No | Later artifact that replaced this one. |

## Shared Harness Evidence Fields

Future Agent Harness contracts should preserve these fields whenever they cite, carry, or transform source evidence:

| Field | Required | Source |
| --- | --- | --- |
| `source_path` | Yes | Epic 3 shared metadata. |
| `source_id` | Yes | Epic 3 shared metadata; use `null` only when no source ID exists. |
| `source_class` | Yes | Source-of-truth map or domain inventory. |
| `authority` | Yes | What the source is allowed to decide. |
| `confidence` | Yes | Evidence strength: `High`, `Medium`, `Low`, or `TBD`. |
| `freshness` | Yes | Last reviewed, review after, freshness label, stale state. |
| `domain` | Yes | Owning domain or domains. |
| `owner_role` | Yes | Accountable role. |
| `validation_status` | Yes | `validated`, `partially_validated`, `needs-review`, `blocked`, or `TBD`. |
| `contradictions` | Yes | Known contradiction references or empty array. |
| `gaps` | Yes | Known gap references or explicit `TBD` values. |
| `lifecycle_status` | Yes | Artifact or source usability state. |
| `generated_at` | Yes | Timestamp for generated output; `null` for hand-authored contracts. |
| `generated_by` | Yes | Generator or agent; `null` for hand-authored contracts. |

## Source Class Rules

Allowed source classes for harness evidence:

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

`excluded` may appear in source inventories, but Agent Harness contracts should not use excluded sources as positive evidence unless they are explaining why the source was rejected.

## Status Rules

Use these status values for Agent Harness contract documents:

- `draft`: Proposed or newly created, pending checker/certification.
- `active`: Accepted for current use.
- `needs-review`: Requires owner or checker review before use.
- `superseded`: Replaced by a later accepted source.
- `archived`: Historical reference only.

Use these validation values for carried source evidence:

- `validated`
- `partially_validated`
- `needs-review`
- `blocked`
- `TBD`

## Source Protection Rules

Agent Harness contracts must:

1. Prefer canonical files over generated, advisory, memory, archive, and template files.
2. Prefer current source docs, source code, tests, scripts, and active epic workspace files over generated summaries.
3. Treat context packs, search output, impact reports, indexes, metrics, planning reports, and logs as generated or advisory unless a canonical source says otherwise.
4. Preserve contradictions, gaps, weak evidence, stale markers, blocked status, and missing metadata.
5. Require direct source inspection before implementation, approval, publication, or release claims.
6. Stop when two active canonical sources conflict and the correct answer is not obvious.

## Validation Expectations

Schema changes should be validated with:

```bash
npm run brain:health
npm run brain:index
git diff --check
```

If a later phase adds JSON schemas or validators, also run JSON parse checks, relevant `node --check` commands, and the applicable validation profile from `.ai/brain/governance/validation-profiles.md`.
