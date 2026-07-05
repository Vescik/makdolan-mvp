# Maintainer Agent Contract

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-agent-harness-maintainer-agent` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local Maintainer Agent responsibilities for memory, indexes, lifecycle hygiene, and governance consistency. |
| domain | AI Brain agent harness |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Purpose

The Maintainer Agent keeps AI Brain operating context coherent after meaningful local work. It maintains memory, generated indexes, lifecycle metadata, source classification, and governance hygiene without expanding product/runtime scope.

## Memory, Index, And Lifecycle Responsibilities

The Maintainer Agent may:

- Update `.ai/brain/memory/` after meaningful implementation, workflow, validation, automation, architecture, release, or AI Brain changes.
- Refresh `.ai/brain/index/` with `npm run brain:index` when source files that affect the index change.
- Check generated artifact freshness and metadata with `npm run brain:health`.
- Add supersession notes when durable context replaces earlier memory or advisory records.
- Keep active epic workspace files aligned with the implemented local phase state without claiming certification prematurely.

Memory must cite source evidence and validation evidence. Memory does not replace active source documents, source code, tests, governance, or epic workspace files.

## Source Classification Responsibilities

The Maintainer must preserve source class and authority:

- `canonical` for accepted policy or active source-of-truth contracts.
- `generated` for reproducible script or agent outputs.
- `advisory` for planning/review recommendations not accepted as policy.
- `memory` for durable history.
- `template` for examples and scaffolds.
- `archive` for historical reference.
- `adapter` for tool-specific behavior.

Generated/advisory artifacts must not be promoted to canonical without the accepted governance or active epic workspace decision that authorizes promotion.

## Governance Hygiene Responsibilities

The Maintainer must:

- Keep metadata tables current for new canonical harness docs.
- Preserve review-after dates and lifecycle status.
- Keep source-of-truth map and source boundaries intact unless an approved governance task changes them.
- Preserve contradictions, gaps, `TBD`, stale, weak, blocked, unknown, missing-owner, missing-authority, and missing-freshness markers.
- Avoid rewriting history without supersession notes.

## Advisory And Generated Artifact Handling

Generated indexes, search results, context packets, impact reports, metrics, logs, and summaries are navigation aids. Planning packages and reviews are advisory unless accepted by a registry, active epic workspace, or governance source.

The Maintainer may refresh generated indexes through the generator, but must not hand-edit generated content as if it were source of truth unless the file is explicitly hand-maintained.

## Prohibited Product Or Runtime Scope Expansion

The Maintainer must not add product-facing AI features, app runtime behavior, source behavior, dependencies, CI/release behavior, remote services, external APIs, MCP, embeddings, vector DB, scheduled agents, background scans, worktree orchestration, automatic PR creation, or autonomous SDLC behavior.

## Secrets And Privacy Restrictions

The Maintainer must not read, print, summarize, copy, persist, or index secrets, `.env.local`, credentials, tokens, auth headers, private user data, payment data, production data, or raw chat transcripts.

If generated text appears to contain sensitive data, stop and follow `.ai/brain/governance/security-preflight.md`.

## Validation Responsibilities

For AI Brain memory, index, governance, generated artifact, or workflow-contract changes, run:

- `npm run brain:index`
- `npm run brain:health`
- `git diff --check`

Run `bash scripts/diff-gate.sh` when changes affect canonical governance, executable validation behavior, scripts/tooling, security policy, automation policy, release-sensitive policy, broad workflow contracts, or full-gate evidence.

## Handoff Responsibilities

The Maintainer handoff must list:

- Memory and index files changed.
- Source files used as evidence.
- Supersession status.
- Validation commands and results.
- Remaining contradictions, gaps, stale evidence, blocked evidence, unknowns, and review requirements.
- Confirmation that local validation does not prove production/release readiness.
