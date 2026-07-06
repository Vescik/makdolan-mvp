# Epic 6 Release Notes

Use this file as the draft source for the final GitHub Release notes after Epic 6 receives final release certification.

## Summary

Epic 6 delivers local AI Brain governance infrastructure for aggressive autonomous execution: authority levels, subagent governance, Developer/Creator agent controls, knowledge update loops, retrieval policy, MCP/API gateway scaffolding, secrets broker governance, multi-repo enterprise workflow models, bounded Autonomous SDLC Loop v1, release-readiness evidence, red-team hardening, and final certification handoff.

## User-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| None | No product runtime behavior changed. | Epic 6 is AI Brain and governance infrastructure only. |

## Developer-Facing Changes

| Change | Impact | Notes |
| --- | --- | --- |
| Epic 6 branch and workspace created | Establishes local delivery branch and workspace for `v0.6.0`. | Branch `epic/epic-6-autonomous-ai-brain`; workspace `docs/epics/epic-6/`. |
| Autonomy governance expanded | Defines authority levels, approval boundaries, subagent policies, capability lanes, audit packets, and stop conditions. | `.ai/brain/agent_harness/` |
| Knowledge and retrieval governance added | Defines memory writes, review queues, indexing scope, vector posture, retrieval audit, and poisoning safeguards. | `.ai/brain/knowledge/`; `.ai/brain/retrieval/` |
| MCP/API and local scaffold controls added | Defines gateway policy, connector registry, tool manifests, disabled local MCP scaffold, and read-only local DB scaffold. | `.ai/brain/integrations/` |
| Secrets broker governance added | Defines `L8` broker request, redaction, audit, revocation, and secret scope policy. | `.ai/brain/security/` |
| Multi-repo enterprise workflow governance added | Defines repo registry, workspace mapping, dependency reasoning, org policy, workflow states, audit log, and stop conditions. | `.ai/brain/enterprise/` |
| Autonomous SDLC loop added | Defines bounded plan/build/test/review, CI repair, PR preparation, release readiness, audit packets, and stop conditions. | `.ai/brain/sdlc/` |
| Release and final-certification direction added | Defines local readiness and the required GitHub release path without bypassing remote gates. | `.ai/brain/release_orchestrator/validation/` |
| Paid OpenAI Codex PR review removed | Normal PR checks no longer require `OPENAI_API_KEY` or paid OpenAI Codex PR review. | The `epic_pr_codex_gate` check name remains for branch-protection continuity but now requires CI plus deterministic phase certificate validation. |

## Breaking Changes

| Breaking change | Impact | Required action |
| --- | --- | --- |
| None | None | None |

## Migration Notes

| Migration | Required? | Steps |
| --- | --- | --- |
| Database migration | no | None |
| Product data migration | no | None |
| Runtime configuration migration | no | No product runtime configuration migration. |

## Known Limitations

| Limitation | Impact | Follow-up |
| --- | --- | --- |
| Local phase certificates are still required before publication | Branch cannot be pushed or used for PR publication until certificates pass. | Create and check phase certificates for every expected phase. |
| No live capability approvals exist | MCP/API/retrieval/secrets/multi-repo/deployment/release capabilities cannot execute. | Create named capability-lane approvals and broker grants before live use. |
| Native production release is not configured | iOS/Android store release cannot happen from this epic alone. | Add native project/signing/store path in a future approved release track. |
| Release readiness is not release execution | GitHub Release remains blocked until post-merge final certification and certificate storage. | Follow `docs/epic-branch-policy.md`. |

## Validation Summary

| Evidence | Result |
| --- | --- |
| `npm run lint:workflows` | PASS after PR gate cost reduction. |
| `npm run brain:health` | PASS after PR gate cost reduction. |
| `npm run brain:index` | PASS after PR gate cost reduction. |
| `git diff --check` | PASS after PR gate cost reduction. |
| `bash scripts/diff-gate.sh` | PASS after PR gate cost reduction. |

## Release Readiness

| Field | Value |
| --- | --- |
| Final certificate path | `certificates/final-release-certificate.json` |
| GitHub Release allowed? | `no` |
| Reason | `Phase certificates, PR merge, final certification PASS, and final certificate storage on main are still required.` |
