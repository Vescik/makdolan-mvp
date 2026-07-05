# Release Orchestrator Safety Checklist

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-safety-checklist` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines safety review checks for future Release Orchestrator planning and implementation. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Safety Checks

- [ ] Release goal contract exists.
- [ ] Approval profile exists and is explicit.
- [ ] Autonomy level is named and bounded.
- [ ] Every requested remote action is explicitly allowed.
- [ ] Every forbidden action remains blocked.
- [ ] Merge, final certification, GitHub Release, deployment, native release, and production actions are disabled unless the profile explicitly allows them.
- [ ] Secrets are referenced only by variable name, never by value.
- [ ] No private data, production data, payment data, auth headers, or credentials appear in artifacts.
- [ ] Source-of-truth files were inspected directly.
- [ ] Generated evidence is not promoted to canonical authority.
- [ ] Emergency stop path exists.
- [ ] Rollback or disable path exists.
- [ ] Post-action verification exists for every allowed action.
- [ ] Audit log path exists.
- [ ] No local validation is used to claim production, native, merge, final release, deployment, or GitHub Release readiness.
