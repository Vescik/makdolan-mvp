# Epic 4 Acceptance

## Definition Of Done

The epic is done only when every applicable item below is complete and supported by evidence.

- [ ] All approved scope in `EPIC.md` is complete.
- [ ] All phases in `PHASES.md` are complete.
- [ ] Every phase has a local certificate with `PASS`.
- [ ] Required GitHub PR checks passed.
- [ ] Required remote Codex review passed.
- [ ] Required human review passed, if applicable.
- [x] Documentation workspace is initialized and no longer uses template placeholders for active Phase 01 state.
- [ ] Release notes are ready.
- [ ] Rollback notes are ready.
- [ ] Final release certificate has `PASS`.

## Required CI Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| `npm run typecheck` | yes before publication/full gate | `bash scripts/diff-gate.sh` for local full-gate evidence when a phase changes draft canonical contracts or governance policy. |
| `npm run lint` | yes before publication/full gate | `bash scripts/diff-gate.sh` for local full-gate evidence when a phase changes draft canonical contracts or governance policy. |
| `npm run test` | yes before publication/full gate | `bash scripts/diff-gate.sh` for local full-gate evidence when a phase changes draft canonical contracts or governance policy. |
| `npm run build:web` | yes before publication/full gate | `bash scripts/diff-gate.sh` for local full-gate evidence when a phase changes draft canonical contracts or governance policy. |
| GitHub Actions required checks | yes before merge | Not run; branch has not been pushed and PR is not opened. |
| Remote Codex review | when configured before merge | Not run; branch has not been pushed and PR is not opened. |

## Required Security Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| Security preflight reviewed | yes for AI Brain governance/workflow work | `AGENTS.md`; `.ai/brain/governance/security-preflight.md`; Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, and Phase 06 docs preserve local-only boundaries. |
| No secrets committed | yes | `npm run brain:health` generated text secret scan; `bash scripts/diff-gate.sh` untracked hygiene. |
| Generated text secret scan | when AI Brain/docs/generated artifacts changed | `npm run brain:health`. |
| Auth/payment/database/release risk reviewed | when applicable | Not applicable to Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, or Phase 06; no app runtime, auth, payment, database, deployment, or release behavior changed. |
| Rollback/recovery reviewed | yes | `ROLLBACK.md`. |

## Required Documentation

| Document | Required? | Status | Notes |
| --- | --- | --- | --- |
| `EPIC.md` | yes | `active` | Defines Epic 4 scope, non-goals, status, and source links. |
| `PHASES.md` | yes | `active` | Tracks Phase 01, Phase 02, Phase 03, Phase 04, Phase 05, Phase 05.5, Phase 05.6, and Phase 06 local implementation state and later-phase deferrals. |
| `ACCEPTANCE.md` | yes | `active` | Tracks epic acceptance gates without claiming final completion. |
| `RELEASE_NOTES.md` | yes | `draft` | Draft notes for local documentation/schema changes only. |
| `ROLLBACK.md` | yes | `active` | Documents docs-only rollback path. |
| `RISK_REGISTER.md` | yes | `active` | Tracks active source authority, automation, and readiness risks. |
| AI Brain memory update | when meaningful durable context changed | `active` | `.ai/brain/memory/implementation-history.md`. |

## Required Release Notes

- [x] User-facing changes are documented as none.
- [x] Developer-facing changes are documented.
- [x] Breaking changes are documented or explicitly marked none.
- [x] Migration notes are documented or explicitly marked none.
- [ ] Known limitations are finalized for the full epic after all phases are certified.

## Phase Acceptance Status

| Phase | Local implementation | Local certificate | Publication readiness |
| --- | --- | --- | --- |
| `phase-01` | `implemented-pending-checker` | `not-certified` | `not-ready` |
| `phase-02` | `implemented-pending-checker` | `not-certified` | `not-ready` |
| `phase-03` | `implemented-pending-checker` | `not-certified` | `not-ready` |
| `phase-04` | `implemented-pending-checker` | `not-certified` | `not-ready` |
| `phase-05` | `implemented-pending-checker` | `not-certified` | `not-ready` |
| `phase-05-5` | `implemented-pending-checker` | `certificate-pass-local` | `not-published` |
| `phase-05-6` | `implemented-pending-checker` | `certificate-pass-local` | `not-published` |
| `phase-06` | `implemented-pending-checker` | `certificate-pass-local` | `not-published` |

## Required Rollback Notes

- [x] Rollback strategy is documented.
- [x] Database rollback notes are documented or explicitly marked not applicable.
- [x] Feature flag rollback notes are documented or explicitly marked not applicable.
- [x] Deployment rollback notes are documented or explicitly marked not applicable.
- [x] Manual recovery notes are documented.

## Final Acceptance Decision

| Field | Value |
| --- | --- |
| Final verdict | `not-certified` |
| Final release certificate | `certificates/final-release-certificate.json` |
| Decision date | `not-decided` |
| Decision owner | `AI Brain maintainers` |
