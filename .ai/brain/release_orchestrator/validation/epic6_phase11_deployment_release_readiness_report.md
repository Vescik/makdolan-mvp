# Epic 6 Phase 11 Deployment And Production/Native Release Readiness

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-phase11-deployment-production-native-release-readiness` |
| class | `advisory` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Provides local deployment and release-readiness evidence for Epic 6. It does not authorize deployment, native release, workflow dispatch, tag creation, or GitHub Release creation. |
| domain | AI Brain release orchestration |
| epic | `epic-6` |
| phase | `phase-11-deployment-production-native-release-readiness` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Summary

`PHASE 11 DEPLOYMENT AND RELEASE READINESS COMPLETE LOCALLY WITH WARNINGS`

Epic 6 has local release-readiness models, release gates, rollback notes, final certification workflow definitions, final certificate storage workflow definitions, and GitHub Release workflow definitions. This phase does not deploy or release anything.

## Source Evidence

| Source | Status | Notes |
| --- | --- | --- |
| `docs/epic-branch-policy.md` | inspected | Defines phase certificates, PR gates, final certification, certificate storage, and GitHub Release workflow. |
| `.github/workflows/final-epic-certification.yml` | inspected | Produces final release certificate artifact after merge to `main`. |
| `.github/workflows/store-final-release-certificate.yml` | inspected | Stores a final certificate through a certificate-only PR. |
| `.github/workflows/create-github-release.yml` | inspected | Creates tag and GitHub Release only after final certificate exists on `main`. |
| `.ai/brain/release_orchestrator/gates/deployment_gate.md` | inspected | Deployment remains blocked without deployment contract, target owner, provider config, smoke, rollback, monitoring, and release evidence. |
| `.ai/brain/release_orchestrator/gates/final_certification_gate.md` | inspected | Final certification requires merged epic PR and valid phase certificates. |
| `.ai/brain/release_orchestrator/gates/github_release_gate.md` | inspected | GitHub Release requires final certificate on `main`, release notes, rollback notes, version match, and no existing tag. |
| `docs/epics/epic-6/RELEASE_NOTES.md` | inspected | Release notes updated for local Epic 6 scope. |
| `docs/epics/epic-6/ROLLBACK.md` | inspected | Rollback and disable paths documented. |

## Readiness Matrix

| Area | Local status | Release effect |
| --- | --- | --- |
| Web build evidence | `available` | `bash scripts/diff-gate.sh` ran web export successfully before this phase. |
| iOS native release | `not-configured` | No native `ios/` project or signing/store path is present; production native release remains blocked. |
| Android native release | `not-configured` | No native `android/` project or signing/store path is present; production native release remains blocked. |
| Deployment provider | `not-selected` | No provider deployment contract or environment owner approval exists. |
| GitHub Release workflow | `defined` | Can run only after final certification and certificate storage on `main`. |
| Secrets | `blocked` | No `L8` broker grant or release-secret approval exists. |
| MCP/API/DB/retrieval | `blocked` | No named capability-lane approvals exist for live use. |
| Multi-repo writes | `blocked` | No `L9` allowlist/owner approval exists. |

## Required Path To Actual Release

1. Commit all local phase work.
2. Create passing local phase certificates for every expected Epic 6 phase.
3. Push the certified epic branch.
4. Open an Epic 6 PR to `main`.
5. Wait for required GitHub checks, remote Codex review, and human/branch-protection gates.
6. Merge only when all required PR gates pass.
7. Run `final-epic-certification` on `main` for `epic-6` and `v0.6.0`.
8. Store the final certificate through `store-final-release-certificate`.
9. Merge the certificate-only PR.
10. Run `create-github-release` from `main`.

## Warnings

- Production/native deployment remains blocked because no deployment contract, provider target, store signing path, smoke plan, monitoring owner, or incident owner exists.
- GitHub Release remains blocked until final certification returns `PASS` and the final certificate exists on `main`.
- This phase is local readiness only; it does not prove remote PR checks or branch protection outcomes.

## Non-Authorization

This report does not authorize deployment, native release, production release, workflow dispatch, branch push, PR creation/update, merge, tag creation, GitHub Release creation, secret access, MCP/API use, database writes, retrieval, embeddings/vector DB use, or multi-repo writes.
