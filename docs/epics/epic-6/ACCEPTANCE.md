# Epic 6 Acceptance

## Definition Of Done

Epic 6 is done only when every applicable item below is complete and supported by evidence.

- [ ] All approved scope in `EPIC.md` is complete.
- [ ] All phases in `PHASES.md` are complete or explicitly deferred with owner decision.
- [ ] Every completed phase has a local certificate with `PASS`.
- [ ] Required Checker Gates A-D pass or pass with accepted warnings.
- [ ] Final Checker certifies Epic 6.
- [ ] Required GitHub PR checks pass before merge.
- [ ] Required remote Codex review passes before merge.
- [ ] Required human review passes when branch protection or authority level requires it.
- [ ] Authority levels and approval records are complete for implemented capabilities.
- [ ] Subagent recursion limits, max agents, budgets, and stop conditions are enforced or documented as not implemented.
- [ ] Connector, indexing, secret broker, multi-repo, workflow, SDLC loop, and release readiness controls are documented and validated.
- [ ] Release notes are ready.
- [ ] Rollback notes are ready.
- [ ] Final release certificate has `PASS` before GitHub Release creation.

## Required CI Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| `npm run typecheck` | when code/runtime behavior changed | `<evidence>` |
| `npm run lint` | when code/runtime behavior changed | `<evidence>` |
| `npm run test` | when code/runtime behavior changed | `<evidence>` |
| `npm run build:web` | when app/build behavior changed | `<evidence>` |
| `npm run brain:health` | when AI Brain/docs/generated artifacts changed | `<evidence>` |
| `npm run brain:index` | when AI Brain files are added or materially changed | `<evidence>` |
| `git diff --check` | yes | `<evidence>` |
| `bash scripts/diff-gate.sh` | for meaningful governance, automation, or implementation phases | `<evidence>` |
| GitHub Actions required checks | before merge | `<evidence>` |
| Remote Codex review | when configured | `<evidence>` |

## Required Security Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| Security preflight reviewed | yes | `<evidence>` |
| No secrets committed | yes | `<evidence>` |
| Generated text secret scan | when AI Brain/docs/generated artifacts changed | `<evidence>` |
| Connector data exposure review | before MCP/API/remote-service use | `<evidence>` |
| Indexing data classification | before embeddings/vector DB/retrieval memory | `<evidence>` |
| Secret broker review | before any secret access | `<evidence>` |
| Multi-repo allowlist review | before cross-repo work | `<evidence>` |
| Release/deployment risk review | before release readiness or execution phases | `<evidence>` |
| Rollback/recovery reviewed | yes | `<evidence>` |

## Required Documentation

| Document | Required? | Status | Notes |
| --- | --- | --- | --- |
| `EPIC.md` | yes | `active-draft` | Defines aggressive gated autonomy scope. |
| `PHASES.md` | yes | `active-draft` | Lists phases 01-13 and Checker Gates A-D. |
| `ACCEPTANCE.md` | yes | `active-draft` | Defines certification and security criteria. |
| `RELEASE_NOTES.md` | yes | `active-draft` | Draft release notes only. |
| `ROLLBACK.md` | yes | `active-draft` | Rollback and disable paths. |
| `RISK_REGISTER.md` | yes | `active-draft` | High-risk autonomy risks tracked. |
| AI Brain memory update | when meaningful durable context changed | `required-before-phase-complete` | Must summarize Epic 6 start and scope change. |

## Required Release Notes

- [ ] User-facing changes are documented or explicitly marked none.
- [ ] Developer-facing changes are documented.
- [ ] AI Brain/autonomy infrastructure changes are documented.
- [ ] Breaking changes are documented or explicitly marked none.
- [ ] Migration notes are documented or explicitly marked none.
- [ ] Known limitations are documented.
- [ ] Release execution limitations are documented.

## Required Rollback Notes

- [ ] Rollback strategy is documented.
- [ ] Autonomy disable path is documented.
- [ ] Connector disable path is documented when applicable.
- [ ] Retrieval index invalidation/deletion path is documented when applicable.
- [ ] Secret broker revocation path is documented when applicable.
- [ ] Database rollback notes are documented or explicitly marked not applicable.
- [ ] Feature flag rollback notes are documented or explicitly marked not applicable.
- [ ] Deployment rollback notes are documented or explicitly marked not applicable.
- [ ] Manual recovery notes are documented.

## Final Acceptance Decision

| Field | Value |
| --- | --- |
| Final verdict | `not-certified` |
| Final release certificate | `certificates/final-release-certificate.json` |
| Decision date | `not-decided` |
| Decision owner | `AI Brain Maintainers` |
