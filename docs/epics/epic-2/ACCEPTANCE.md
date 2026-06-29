# Epic 2 Acceptance

## Definition Of Done

Epic 2 is done only when every applicable item below is complete and supported by evidence.

- [ ] All approved scope in `EPIC.md` is complete.
- [ ] All phases in `PHASES.md` are complete.
- [ ] Every phase has a local certificate with `PASS`.
- [ ] Required GitHub PR checks passed.
- [ ] Required remote Codex review passed.
- [ ] Required human review passed, if applicable.
- [ ] Documentation is updated.
- [ ] Release notes are ready.
- [ ] Rollback notes are ready.
- [ ] Final release certificate has `PASS`.

## Required CI Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| `npm run typecheck` | yes | `pending` |
| `npm run lint` | yes | `pending` |
| `npm run test` | yes | `pending` |
| `npm run build:web` | yes for web/app changes | `pending` |
| GitHub Actions required checks | yes before merge | `pending` |
| Remote Codex review | when configured | `pending` |

## Required Security Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| Security preflight reviewed | yes for large, ambiguous, security-sensitive, automation, governance, or multi-file work | `pending` |
| No secrets committed | yes | `pending` |
| Generated text secret scan | when AI Brain, docs, or generated artifacts changed | `pending` |
| Auth/payment/database/release risk reviewed | when applicable | `pending` |
| Rollback/recovery reviewed | yes | `pending` |

## Required Documentation

| Document | Required? | Status | Notes |
| --- | --- | --- | --- |
| `EPIC.md` | yes | `started` | Epic identity and startup scope recorded. |
| `PHASES.md` | yes | `not-planned` | Phase 01 planning is pending. |
| `ACCEPTANCE.md` | yes | `started` | Epic-level definition of done recorded. |
| `RELEASE_NOTES.md` | yes | `started` | Placeholder sections recorded. |
| `ROLLBACK.md` | yes | `started` | Placeholder sections recorded. |
| `RISK_REGISTER.md` | yes | `started` | Empty risk table recorded. |
| AI Brain memory update | when meaningful durable context changed | `pending` | Update when phase planning or implementation creates durable context. |

## Required Release Notes

- [ ] User-facing changes are documented.
- [ ] Developer-facing changes are documented.
- [ ] Breaking changes are documented or explicitly marked none.
- [ ] Migration notes are documented or explicitly marked none.
- [ ] Known limitations are documented.

## Required Rollback Notes

- [ ] Rollback strategy is documented.
- [ ] Database rollback notes are documented or explicitly marked not applicable.
- [ ] Feature flag rollback notes are documented or explicitly marked not applicable.
- [ ] Deployment rollback notes are documented or explicitly marked not applicable.
- [ ] Manual recovery notes are documented.

## Final Acceptance Decision

| Field | Value |
| --- | --- |
| Final verdict | `not-certified` |
| Final release certificate | `certificates/final-release-certificate.json` |
| Decision date | `pending` |
| Decision owner | `Makdolan maintainers` |
