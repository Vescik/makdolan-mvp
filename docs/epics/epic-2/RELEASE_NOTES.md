# Epic 2 Release Notes

Use this file as the draft source for the final GitHub Release notes after Epic 2 receives final release certification.

## Summary

Phase 01 adds the Epic 2 Knowledge Domains artifact layer for future agent planning and Epic 3 retrieval/impact-analysis work. It also updates local validation and release-gate tooling needed to publish and certify the epic safely. No app runtime behavior changes are included.

## User-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| `None` | `No user-facing app behavior changed.` | Phase 01 is documentation and AI Brain domain artifact work only. |

## Developer-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| `Knowledge Domains` | `Adds source-aware AI Brain Layer 2 domain entrypoints for future agent planning.` | Phase 01 local work; no app runtime behavior change. |
| `Validation smoke scripts` | `Adds low-cost web export and static accessibility smoke coverage to local validation.` | Covered by `scripts/smoke-web-export.mjs`, `scripts/smoke-accessibility-static.mjs`, package scripts, and `bash scripts/diff-gate.sh`. |
| `Release workflow audit text` | `Allows a final certificate-only storage commit while tagging the certified target SHA and recording that target clearly.` | Covered by `.github/workflows/create-github-release.yml`; no GitHub Release is created by this PR. |
| `AI Brain index refresh` | `Keeps AI Brain file catalog and repository map aligned with the new domain and validation artifacts.` | Generated metadata only; future agents use it for routing. |

## Breaking Changes

| Breaking change | Impact | Required action |
| --- | --- | --- |
| `None known` | `None` | `None` |

## Migration Notes

| Migration | Required? | Steps |
| --- | --- | --- |
| `None known` | no | `None` |

## Known Limitations

| Limitation | Impact | Follow-up |
| --- | --- | --- |
| `No app behavior change` | `Knowledge Domains organize project knowledge only.` | App validation still runs through full local gate for confidence. |
| `Design and Business source gaps remain` | `Some domain questions are marked TBD.` | Tracked in domain open questions and contradictions/gaps. |
| `Public and production readiness is future scope` | `Hosted environments, monitoring, incident ownership, backups, support/compliance, and native release paths are not certified by Epic 2.` | Tracked as future-scope Operations and Business gaps. |

## Validation Summary

| Evidence | Result |
| --- | --- |
| `npm run brain:health` | `PASS` |
| `npm run brain:index` | `PASS` |
| `bash scripts/diff-gate.sh` | `PASS` |

## Release Readiness

| Field | Value |
| --- | --- |
| Final certificate path | `certificates/final-release-certificate.json` |
| GitHub Release allowed? | `no` |
| Reason | `Final release certificate has not passed yet.` |
