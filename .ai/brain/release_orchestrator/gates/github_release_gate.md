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

## Missing Certificate Handling

Missing `docs/epics/<epic-id>/certificates/final-release-certificate.json` is an expected pre-release-prep limitation before post-merge final certification and certificate storage. It is not a local release-prep blocker, but it is a hard blocker for GitHub Release creation. This gate must not create, infer, or repair missing certification evidence.

## Artifact Lifecycle Classification

Use `.ai/brain/release_orchestrator/policies/release_artifact_lifecycle_policy.md` when classifying release artifacts.

During `github_release`, missing `docs/epics/<epic-id>/certificates/final-release-certificate.json` on `main` is `BLOCKER_FOR_CURRENT_STAGE`. Missing release notes, rollback notes, an invalid final certificate, a mismatched version, non-empty blocking findings, or an existing tag for the same version also blocks this gate.

## Boundary

GitHub Release creation is not deployment. It must not infer missing certification evidence.
