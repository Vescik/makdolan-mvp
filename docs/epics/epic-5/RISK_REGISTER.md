# Epic 5 Risk Register

Track active Epic 5 risks here. Keep resolved risks for traceability.

## Risk Matrix

| Risk | Severity | Impact | Mitigation | Status |
| --- | --- | --- | --- | --- |
| Planning artifacts are mistaken for automation approval. | Critical | Could lead to implementation or activation without required review. | Non-authorization language in Epic 5 artifacts; approval gate separates planning, implementation, execution, and activation. | `mitigated` |
| Missing approval is treated as a warning instead of a blocker. | Critical | Could bypass human approval and Checker/Maintainer review. | Stop conditions `E5-STOP-019` and activation gate blocking rules preserve approval blockers. | `mitigated` |
| Dynamic subagent delegation expands into runtime invocation. | Critical | Could introduce uncontrolled delegation or hidden automation. | Initial mode remains disabled; runtime invocation, recursive delegation, and automatic invocation are forbidden until later approval. | `mitigated` |
| Broad subagent expansion starts too early. | High | Developer/Creator or release/deployment subagents could mutate source or publication state prematurely. | Phase 08 and Phase 09 keep implementation subagents deferred and release/deployment subagents forbidden/deferred. | `mitigated` |
| Workspace or planning-start gaps create stale warning churn. | Medium | Future agents may repeatedly carry warnings already safe to resolve. | Populate `docs/epics/epic-5/`; create `epic5_planning_start.md`; add consolidated warning analysis. | `in-progress` |
| Full app/export validation is run under no-secrets planning prompts. | High | Expo export may load `.env.local`, conflicting with prompt rules. | Use docs/AI Brain validation for no-secrets planning prompts; reserve app/export validation for prompts that permit it. | `accepted` |
| Phase certificate gate is incomplete or stale. | High | Publication or PR update would violate epic branch delivery policy. | Keep publication readiness blocked until local certificates exist, pass, and match the current phase-work SHA. | `open` |
| No final release certificate exists. | Critical | Release or GitHub Release creation would violate release policy. | Keep release readiness blocked until final certification passes on `main`. | `open` |

## Risk Status Values

| Status | Meaning |
| --- | --- |
| `open` | Risk is active and needs monitoring. |
| `in-progress` | Mitigation work is underway but not yet validated. |
| `mitigated` | Mitigation is in place, but the risk remains worth tracking. |
| `accepted` | Risk is understood and accepted by the owner. |
| `resolved` | Risk no longer applies. |
| `transferred` | Risk is tracked elsewhere with an owner. |

## Review Cadence

| Field | Value |
| --- | --- |
| Review cadence | Every phase certification and before any approval, PR publication, or release decision. |
| Last reviewed | 2026-07-05 |
| Next review | 2026-08-05 |
| Owner | AI Brain Maintainers |

## Notes

- The detailed automation risk register remains `.ai/brain/agent_harness/orchestration/epic5_automation_risk_register.md`.
- The detailed stop-condition model remains `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md`.
- This workspace risk register summarizes current epic-level risks and publication blockers.
