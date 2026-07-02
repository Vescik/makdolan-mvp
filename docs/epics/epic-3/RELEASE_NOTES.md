# Release Notes

Use this file as the draft source for the final GitHub Release notes after the epic receives final release certification.

## Summary

Epic 3 builds the AI Brain Intelligence Layer: deterministic, local, source-aware contracts and later implementation phases for retrieval, ranking, context packets, impact analysis, dependency reasoning, validation, and Epic 4 handoff.

## User-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| None in Phase 01 | No user-facing app behavior changes. | Phase 01 is docs and schema contracts only. |

## Developer-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| Intelligence Layer contracts | Future AI Brain retrieval, ranking, context, and impact work has stable local schemas and policy docs. | `.ai/brain/intelligence/` |
| Epic 4 handoff placeholder | Future Agent Harness work has an initial contract boundary. | No Epic 4 implementation in Phase 01. |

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
| No JSON search output yet | Consumers cannot rely on structured search output until Phase 02. | Implement Phase 02 source-aware retrieval and JSON search output. |
| No ranking implementation yet | Authority-aware ranking remains policy only. | Implement Phase 03 ranking. |
| No context packet generator yet | Maker/Checker packets remain examples only. | Implement Phase 04 context packet generation. |
| No impact traversal yet | Impact reports remain schema/examples only. | Implement Phase 05 dependency reasoning. |

## Validation Summary

| Evidence | Result |
| --- | --- |
| Local Phase 01 validation | Pending final certification rerun on `epic/epic-3-intelligence-layer`. |

## Release Readiness

| Field | Value |
| --- | --- |
| Final certificate path | `certificates/final-release-certificate.json` |
| GitHub Release allowed? | `no` |
| Reason | `Final release certificate has not passed yet.` |
