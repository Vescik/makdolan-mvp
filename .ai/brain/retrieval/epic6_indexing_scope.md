# Epic 6 Indexing Scope Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-indexing-scope-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines allowlist, denylist, data classification, indexing metadata, and authority requirements for future retrieval-memory indexing. |
| domain | AI Brain retrieval memory |
| epic | `epic-6` |
| phase | `phase-06-embeddings-vector-db-retrieval-memory` |
| prompt_id | `MIP-E6-PHASE06-EMBEDDINGS-VECTOR-RETRIEVAL-001` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

This model defines what may and must not be indexed by future retrieval memory. It is policy and schema scaffolding only; no source is indexed by this document.

## Allowed Sources For Indexing

Allowed sources require explicit source approval and sensitivity classification:

| Source category | Example path | Default sensitivity | Notes |
| --- | --- | --- | --- |
| Approved `.ai/brain` docs | `.ai/brain/knowledge/*.md` | internal project knowledge | Exclude temporary/generated artifacts unless approved. |
| Approved planning docs | `.ai/brain/planning/*.md` | internal project knowledge | Planning docs remain non-authorizing unless promoted. |
| Approved architecture docs | `docs/`, `project-context/`, `knowledge-base/` architecture files | public or internal project knowledge | Must respect source-of-truth ranking. |
| Approved handoff docs | `.ai/brain/agent_harness/handoff/*.md` | internal project knowledge | Handoff facts are advisory unless backed by canonical evidence. |
| Approved validation reports | `.ai/brain/agent_harness/validation/*.md` | internal project knowledge | Reports may contain warnings; index warning metadata. |
| Approved source docs | Repository docs and stable markdown source files | public or internal project knowledge | Source files must be classified before indexing. |

## Forbidden Sources For Indexing

Always denied by default:

- Secrets, credentials, passwords, tokens, refresh tokens, auth headers, private keys, certificates, and payment data.
- `.env`, `.env.*`, `.env.local`, local secret stores, token files, key files, and credential caches.
- Private user data and production data unless a future explicit approval record exists.
- Local machine/user-private files outside approved repository paths.
- Raw private transcripts or unneeded conversation dumps.
- Unreviewed external dumps.
- Generated artifacts marked temporary.
- Build outputs such as `dist/`, coverage output, caches, and dependency folders.
- Files that fail sensitive-data scanning or source classification.

## Data Classification

| Class | Meaning | Indexing default |
| --- | --- | --- |
| `public-project-knowledge` | Public-facing product, docs, or non-sensitive architecture knowledge. | Allowed after approval and source classification. |
| `internal-project-knowledge` | Repository-local planning, governance, memory, validation, or internal architecture. | Allowed after approval and audit. |
| `sensitive-project-knowledge` | Security-sensitive, release-sensitive, authority-sensitive, or operational details. | Requires explicit sensitive-doc indexing approval and narrow retrieval scope. |
| `secret` | Secret values or materials that enable access. | Forbidden. |
| `private-production-data` | Private user, production, payment, auth, or operational production data. | Forbidden by default; future explicit approval required before any exception. |
| `temporary-task-context` | Context packs, working notes, generated temporary summaries, current-turn scratch data. | Forbidden unless promoted by review. |
| `stale-obsolete-knowledge` | Superseded, contradicted, expired, or rejected knowledge. | Do not index as active; may be indexed only as historical if explicitly approved. |

## Metadata Schema Summary

Every indexable item must define:

- Source path.
- Source type.
- Created/updated timestamp if available.
- Epic ID.
- Authority level.
- Sensitivity class.
- Review status.
- Stale status.
- Deletion key.

## Authority Requirements

| Action | Minimum authority | Additional requirement |
| --- | --- | --- |
| Classify indexing scope | `L1-plan-recommend` | Direct source evidence. |
| Write indexing policy/artifacts | `L2-local-artifact-write` | Exact approved output paths. |
| Implement local indexer/runtime code | `L3-local-source-test-docs-write` | Named implementation approval and path allowlist. |
| Run local indexing validation | `L4-local-validation-execution` | Validation plan and no sensitive output. |
| Index approved non-sensitive docs | `L5-local-autonomous-SDLC-loop` only if automated; otherwise named lower-scope approval | Indexing approval and audit log. |
| Query local retrieval memory | Same as approved retrieval mode | Query contract and audit ID required. |
| Delete or re-index records | Same or higher authority than indexing action | Deletion key and audit log required. |
| Index sensitive docs | Explicit approval at the required authority for sensitivity and access mode | Security/Governance review. |
| Connect remote vector DB | `L6-remote-retrieval-and-external-API-use` | Connector policy, network approval, data exposure review. |

## Stop Conditions

Stop indexing when:

- Allowlist/denylist decision is missing.
- Sensitivity class is missing or uncertain.
- Source path is outside approved scope.
- Source is temporary, generated-only, stale, or unreviewed.
- Secret/private/production data may be present.
- Metadata cannot include deletion key, review status, stale status, and source path.
- Approval is missing, ambiguous, fake, broad, or expired.
