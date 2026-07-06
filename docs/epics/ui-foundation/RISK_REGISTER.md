# Risk Register

Track active epic risks here. Keep resolved risks for traceability.

## Risk Matrix

| Risk | Severity | Impact | Mitigation | Status |
| --- | --- | --- | --- | --- |
| Uploaded handoff contains future delivery/location/provider concepts | `Medium` | UI could accidentally expand MVP scope beyond canonical product decisions. | Adapt only visual language and MVP-safe components; document deferred concepts in `docs/design/MVP_UI_FOUNDATION.md`. | `mitigated` |
| Shared UI primitives introduce cross-platform layout regressions | `Medium` | Budget chips, result cards, or panels could overflow on small screens or web. | Run typecheck, lint, tests, web build, diff gate, and responsive web smoke. | `mitigated` |
| Accessibility evidence is manual-first | `Low` | Claims could exceed actual verified behavior. | Keep claims limited to labels/states/touch targets and record skipped native/device validation explicitly. | `accepted` |

## Risk Status Values

| Status | Meaning |
| --- | --- |
| `open` | Risk is active and needs monitoring. |
| `mitigated` | Mitigation is in place, but the risk remains worth tracking. |
| `accepted` | Risk is understood and accepted by the owner. |
| `resolved` | Risk no longer applies. |
| `transferred` | Risk is tracked elsewhere with an owner. |

## Review Cadence

| Field | Value |
| --- | --- |
| Review cadence | `Every phase certification` |
| Last reviewed | `2026-07-06` |
| Next review | `PR #22 remote review completion` |
| Owner | `Design system owner` |

## Notes

- Add security, release, data, migration, and operational risks early.
- Update this register before local phase certification.
- Link mitigations to source files, docs, tests, or owner decisions when possible.
