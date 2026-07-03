# Epic Acceptance

## Definition Of Done

The epic is done only when every applicable item below is complete and supported by evidence.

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
| `jq empty` for Intelligence Layer JSON schemas | yes | Required before Phase 01 certificate. |
| Schema field coverage check | yes | Required before Phase 01 certificate; must cover checker-required retrieval/context/impact fields. |
| `node --check .ai/brain/scripts/search-brain.mjs` | yes | Required before Phase 02 certificate. |
| `node --check .ai/brain/scripts/validate-search-json.mjs` | yes | Required before Phase 02 certificate. |
| Human-readable `npm run brain:search -- "budget" --limit=3` smoke | yes | Required before Phase 02 certificate. |
| JSON `npm --silent run brain:search -- "budget" --limit=3 --json` smoke | yes | Required before Phase 02 certificate. |
| `npm run brain:search:validate` | yes | Required before Phase 02 certificate; covers envelope fields, result metadata, eight domains, contradictions, gaps, and forbidden-capability flags. |
| Ranked JSON `npm --silent run brain:search -- "Product MVP budget recommendation" --limit=5 --json` smoke | yes | Required before Phase 03 certificate. |
| Phase 03 `npm run brain:search:validate` ranking cases | yes | Required before Phase 03 certificate; covers ranking fields, deterministic sorted order, authority/source-class/freshness/confidence/validation/gap/contradiction signals, and forbidden-capability flags. |
| Structured context Maker packet smoke | yes | Required before Phase 04 certificate; `npm --silent run brain:context -- "Product MVP budget recommendation" --json --mode=maker --intent=implementation --domain=Product --limit=5`. |
| Structured context Checker packet smoke | yes | Required before Phase 04 certificate; `npm --silent run brain:context -- "Testing coverage smoke diff gate" --json --mode=checker --intent=review --domain=Testing --limit=5`. |
| `npm run brain:context:validate` | yes | Required before Phase 04 certificate; covers required packet fields, Maker/Checker modes, gaps, contradictions, missing metadata, advisory warnings, and Phase 05 guardrails. |
| `node --check .ai/brain/scripts/analyze-impact.mjs` | yes | Required before Phase 05 certificate. |
| `node --check .ai/brain/scripts/validate-impact-analysis.mjs` | yes | Required before Phase 05 certificate. |
| Human-readable `npm run brain:impact -- "Phase 05 markdown smoke" --output=/tmp/makdolan-phase05-impact-smoke.md` smoke | yes | Required before Phase 05 certificate. |
| Product impact JSON smoke | yes | Required before Phase 05 certificate; verifies direct impacts, indirect impacts, affected domains, dependency paths, and high-impact dependencies. |
| Contradiction impact JSON smoke | yes | Required before Phase 05 certificate; verifies `KC-006` is surfaced with blockers. |
| Knowledge-gap impact JSON smoke | yes | Required before Phase 05 certificate; verifies `KG-IMP-001` is surfaced with blockers. |
| `npm run brain:impact:validate` | yes | Required before Phase 05 certificate; covers Product, UX, Design, API/data, Testing, Operations, Business, contradiction, gap, missing-owner, and circular dependency cases. |
| `npm run brain:health` | yes | Required before Phase 01 certificate. |
| `npm run brain:index` | yes | Required before Phase 01 certificate. |
| `git diff --check` | yes | Required before Phase 01 certificate. |
| `bash scripts/diff-gate.sh` | yes | Required before Phase 01 certificate. |
| GitHub Actions required checks | yes before merge | Not run until PR exists. |
| Remote Codex review | when configured | Not run until PR exists. |

## Required Security Checks

| Check | Required? | Evidence |
| --- | --- | --- |
| Security preflight reviewed | yes | `.ai/brain/governance/security-preflight.md` reviewed for Phase 01. |
| No secrets committed | yes | `npm run brain:health` generated text secret scan required before certificate. |
| Generated text secret scan | yes | `npm run brain:health` required before certificate. |
| Auth/payment/database/release risk reviewed | yes | Phase 01 does not implement auth, payment, database, release, remote services, or runtime feature code. |
| Rollback/recovery reviewed | yes | `ROLLBACK.md` documents contract-only rollback. |

## Required Documentation

| Document | Required? | Status | Notes |
| --- | --- | --- | --- |
| `EPIC.md` | yes | `active` | Epic 3 scope and non-goals defined. |
| `PHASES.md` | yes | `active` | Phase 01 status and required checks defined. |
| `ACCEPTANCE.md` | yes | `active` | Acceptance evidence requirements defined for Phase 01 and Phase 02. |
| `RELEASE_NOTES.md` | yes | `draft` | Contract-only and source-aware retrieval release notes started. |
| `ROLLBACK.md` | yes | `draft` | Contract-only and source-aware retrieval rollback path defined. |
| `RISK_REGISTER.md` | yes | `active` | Initial risks recorded. |
| `.ai/brain/intelligence/validation/search_quality_report.md` | yes for Phase 02 | `active` | Records JSON search quality coverage and known limits. |
| `.ai/brain/intelligence/validation/ranking_validation_report.md` | yes for Phase 03 | `active` | Records ranking quality coverage, weights, validation cases, and known limits. |
| `.ai/brain/intelligence/validation/context_packet_validation_report.md` | yes for Phase 04 | `active` | Records context packet validation coverage, command usage, and known limits. |
| `.ai/brain/intelligence/validation/impact_analysis_validation_report.md` | yes for Phase 05 | `active` | Records impact/dependency validation coverage, command usage, and known limits. |
| AI Brain memory update | when meaningful durable context changed | `complete` | `.ai/brain/memory/implementation-history.md` includes Epic 3 Phase 01 through Phase 05 entries after Phase 05 validation. |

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
| Decision date | `none` |
| Decision owner | `AI Brain maintainers` |
