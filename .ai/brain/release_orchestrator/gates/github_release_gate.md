# GitHub Release Gate

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-github-release-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines prerequisites before GitHub Release creation can be allowed. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Required Evidence

- Final release certificate exists on `main`.
- Final certificate verdict is `PASS`.
- `release_allowed` is true.
- Target branch is `main`.
- Version/tag does not already exist.
- Release notes and rollback content are present.
- Approved Level 5 or higher profile explicitly allows GitHub Release creation.

## Boundary

GitHub Release creation is not deployment. It must not infer missing certification evidence.
