# Final Certification Gate

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-final-certification-gate` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines prerequisites before final release certification can be dispatched or accepted. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Required Evidence

- Epic PR merged to `main`.
- Target branch is correct for the final certification policy.
- All expected phases have valid certificates.
- Release notes and rollback notes are ready.
- Required validation commands are expected to run in the workflow.
- `OPENAI_API_KEY` availability is checked by the workflow, not by local docs.
- Approved Level 5 or higher autonomy profile explicitly allows dispatch or acceptance.

## Expected Pre-Dispatch State

Before this gate is run, a missing local `final-release-certificate.json` is expected and must not be filled by local release-prep tooling. The certificate is produced by the final certification path and then stored through the certificate-storage path; local Release Orchestrator evidence must not invent or infer it.

## Boundary

Final certification does not create a GitHub Release, deploy, merge, or store the final certificate on `main` by itself.
