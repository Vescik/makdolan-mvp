# Epic 6 Acceptance

## Definition Of Done

Epic 6 is done only when every applicable item below is complete and supported by evidence.

- [x] All approved local governance scope in `EPIC.md` is complete with warnings.
- [x] All phases in `PHASES.md` have local governance evidence.
- [ ] Every completed phase has a local certificate with `PASS`.
- [x] Required Checker Gates A-D pass or pass with accepted warnings.
- [x] Final local Checker certifies Epic 6 with warnings.
- [ ] Required GitHub PR checks pass before merge.
- [ ] Required remote Codex review passes before merge.
- [ ] Required human review passes when branch protection or authority level requires it.
- [x] Authority levels and approval records are complete for local governance scaffolding; live capability approvals remain intentionally absent and blocked.
- [x] Subagent recursion limits, max agents, budgets, and stop conditions are documented for local governance scaffolding.
- [x] Connector, indexing, secret broker, multi-repo, workflow, SDLC loop, and release readiness controls are documented and validated locally.
- [x] Release notes are ready locally.
- [x] Rollback notes are ready locally.
- [ ] Final release certificate has `PASS` before GitHub Release creation.

## Required CI Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| `npm run typecheck` | when code/runtime behavior changed | `<evidence>` |
| `npm run lint` | when code/runtime behavior changed | `<evidence>` |
| `npm run test` | when code/runtime behavior changed | `<evidence>` |
| `npm run build:web` | when app/build behavior changed | `<evidence>` |
| `npm run brain:health` | when AI Brain/docs/generated artifacts changed | PASS, 0 errors and 0 warnings before release-path docs update. |
| `npm run brain:index` | when AI Brain files are added or materially changed | PASS, index refreshed before release-path docs update. |
| `git diff --check` | yes | PASS before release-path docs update. |
| `bash scripts/diff-gate.sh` | for meaningful governance, automation, or implementation phases | PASS before release-path docs update. |
| GitHub Actions required checks | before merge | `<evidence>` |
| Remote Codex review | when configured | `<evidence>` |

## Required Security Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| Security preflight reviewed | yes | `.ai/brain/governance/security-preflight.md` inspected during release-path work. |
| No secrets committed | yes | `npm run brain:health` generated text secret scan passed before release-path docs update. |
| Generated text secret scan | when AI Brain/docs/generated artifacts changed | `npm run brain:health` PASS before release-path docs update; rerun required before publication. |
| Connector data exposure review | before MCP/API/remote-service use | `<evidence>` |
| Indexing data classification | before embeddings/vector DB/retrieval memory | `<evidence>` |
| Secret broker review | before any secret access | `<evidence>` |
| Multi-repo allowlist review | before cross-repo work | `<evidence>` |
| Release/deployment risk review | before release readiness or execution phases | `<evidence>` |
| Rollback/recovery reviewed | yes | `<evidence>` |

## Required Documentation

| Document | Required? | Status | Notes |
| --- | --- | --- | --- |
| `EPIC.md` | yes | `local-certification-prep` | Defines aggressive gated autonomy scope and local completion state. |
| `PHASES.md` | yes | `local-certification-prep` | Lists phases 01-13 and Checker Gates A-D. |
| `ACCEPTANCE.md` | yes | `local-certification-prep` | Defines local and remote certification criteria. |
| `RELEASE_NOTES.md` | yes | `ready-local` | Draft release notes for `v0.6.0`. |
| `ROLLBACK.md` | yes | `ready-local` | Rollback and disable paths. |
| `RISK_REGISTER.md` | yes | `active-draft` | High-risk autonomy risks tracked. |
| AI Brain memory update | when meaningful durable context changed | `required-before-phase-complete` | Must summarize Epic 6 start and scope change. |

## Required Release Notes

- [x] User-facing changes are documented or explicitly marked none.
- [x] Developer-facing changes are documented.
- [x] AI Brain/autonomy infrastructure changes are documented.
- [x] Breaking changes are documented or explicitly marked none.
- [x] Migration notes are documented or explicitly marked none.
- [x] Known limitations are documented.
- [x] Release execution limitations are documented.

## Required Rollback Notes

- [x] Rollback strategy is documented.
- [x] Autonomy disable path is documented.
- [x] Connector disable path is documented when applicable.
- [x] Retrieval index invalidation/deletion path is documented when applicable.
- [x] Secret broker revocation path is documented when applicable.
- [x] Database rollback notes are documented or explicitly marked not applicable.
- [x] Feature flag rollback notes are documented or explicitly marked not applicable.
- [x] Deployment rollback notes are documented or explicitly marked not applicable.
- [x] Manual recovery notes are documented.

## Final Acceptance Decision

| Field | Value |
| --- | --- |
| Final verdict | `local-checker-certified-with-warnings; release-not-certified` |
| Final release certificate | `certificates/final-release-certificate.json` |
| Decision date | `2026-07-06` |
| Decision owner | `AI Brain Maintainers` |
