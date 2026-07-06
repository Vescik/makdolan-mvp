# Release Notes

Use this file as the draft source for the final GitHub Release notes after the epic receives final release certification.

## Summary

Adds a reusable MVP UI foundation and applies the warm Appetite visual direction to the existing budget-first Rzeszow flow.

## User-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| `Budget-first screen polish` | The first screen now gives the budget input stronger hierarchy with quick chips and clearer Rzeszow MVP context. | No route or scoring behavior changed. |
| `Preference and recommendation UI polish` | Preference chips, result cards, empty states, and details use a warmer, more consistent visual system. | Cards remain MVP-safe and do not expose internal metadata. |

## Developer-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| `MVP UI foundation doc` | Future UI work has a documented design source and scope boundary. | `docs/design/MVP_UI_FOUNDATION.md`. |
| `Shared UI tokens and primitives` | Screens can reuse role tokens, panels, chips, budget input, and recommendation cards. | No new dependencies. |
| `Worktree-safe AI Brain indexing` | `npm run brain:index` no longer indexes the `.git` marker file when run from a linked worktree. | Required for this epic's isolated worktree workflow. |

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
| `No custom fonts or visual regression baseline` | UI uses platform-safe fonts and manual smoke evidence. | Consider custom font loading and visual regression in a later design-system phase. |
| `No delivery/location/provider UI` | Uploaded handoff concepts are adapted, not implemented literally. | Requires separate product approval before implementation. |

## Validation Summary

| Evidence | Result |
| --- | --- |
| `npm run typecheck` | `PASS` |
| `npm run lint` | `PASS` |
| `npm test` | `PASS, 4 files / 28 tests` |
| `npm run build:web` | `PASS` |
| `npm run smoke:web-export` | `PASS` |
| `npm run smoke:a11y-static` | `PASS` |
| `bash scripts/diff-gate.sh` | `PASS, 9 commands` |
| `npm run brain:index` | `PASS, indexed 752 files across 120 directories` |
| `npm run brain:health` | `PASS, 0 errors / 0 warnings` |
| `node --check .ai/brain/scripts/create-repo-index.mjs` | `PASS` |

## Release Readiness

| Field | Value |
| --- | --- |
| Final certificate path | `certificates/final-release-certificate.json` |
| GitHub Release allowed? | `no` |
| Reason | `Final release certificate has not passed yet.` |
