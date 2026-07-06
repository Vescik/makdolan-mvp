# Epic Acceptance

## Definition Of Done

The epic is done only when every applicable item below is complete and supported by evidence.

- [x] All approved scope in `EPIC.md` is complete.
- [x] All phases in `PHASES.md` are complete.
- [x] Every phase has a local certificate with `PASS`.
- [ ] Required GitHub PR checks passed.
- [ ] Required remote Codex review passed.
- [ ] Required human review passed, if applicable.
- [x] Documentation is updated.
- [x] Release notes are ready.
- [x] Rollback notes are ready.
- [ ] Final release certificate has `PASS`.

## Required CI Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| `npm run typecheck` | yes | `PASS via local diff gate and phase certificate` |
| `npm run lint` | yes | `PASS via local diff gate and phase certificate` |
| `npm run test` | yes | `PASS, 4 files / 28 tests via local diff gate and phase certificate` |
| `npm run build:web` | yes for web/app changes | `PASS via local diff gate and phase certificate` |
| GitHub Actions required checks | yes | `Pending in PR #22` |
| Remote Codex review | when configured | `Pending in PR #22` |

## Required Security Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| Security preflight reviewed | yes | `No auth, payment, database, deployment, release, external API, or production integration behavior was introduced.` |
| No secrets committed | yes | `npm run brain:health secret scan PASS; GitHub OPENAI_API_KEY secret name verified without exposing value.` |
| Generated text secret scan | when AI Brain/docs/generated artifacts changed | `npm run brain:health PASS, 0 errors / 0 warnings` |
| Auth/payment/database/release risk reviewed | when applicable | `Not applicable to phase implementation; release remains blocked until PR/final gates pass.` |
| Rollback/recovery reviewed | yes | `ROLLBACK.md updated and reviewed` |

## Required Documentation

| Document | Required? | Status | Notes |
| --- | --- | --- | --- |
| `EPIC.md` | yes | `ready-for-pr-review` | `Phase scope complete; PR #22 open.` |
| `PHASES.md` | yes | `ready-for-pr-review` | `Phase 01 locally certified; remote checks pending.` |
| `ACCEPTANCE.md` | yes | `ready-for-pr-review` | `Local acceptance complete; final release acceptance pending.` |
| `RELEASE_NOTES.md` | yes | `ready-for-pr-review` | `User-facing and developer-facing changes documented.` |
| `ROLLBACK.md` | yes | `ready-for-pr-review` | `Source-only rollback path documented.` |
| `RISK_REGISTER.md` | yes | `ready-for-pr-review` | `Current phase risks mitigated or accepted.` |
| AI Brain memory update | when meaningful durable context changed | `complete` | `Implementation history and OpenAI key-source memory updated without storing secrets.` |

## Required Release Notes

- [x] User-facing changes are documented.
- [x] Developer-facing changes are documented.
- [x] Breaking changes are documented or explicitly marked none.
- [x] Migration notes are documented or explicitly marked none.
- [x] Known limitations are documented.

## Required Rollback Notes

- [x] Rollback strategy is documented.
- [x] Database rollback notes are documented or explicitly marked not applicable.
- [x] Feature flag rollback notes are documented or explicitly marked not applicable.
- [x] Deployment rollback notes are documented or explicitly marked not applicable.
- [x] Manual recovery notes are documented.

## Final Acceptance Decision

| Field | Value |
| --- | --- |
| Final verdict | `not-certified-pending-pr-and-final-release-gates` |
| Final release certificate | `certificates/final-release-certificate.json` |
| Decision date | `2026-07-06` |
| Decision owner | `Codex local certification; remote PR/final release gates pending` |
