# Epic 6 Aggressive Autonomy Start Record

## Metadata

| Field | Value |
| --- | --- |
| id | `epic6-aggressive-autonomy-start-record` |
| artifact_class | `start-record` |
| lifecycle_status | `active-draft` |
| owner | AI Brain Maintainers |
| epic | `epic-6` |
| branch | `epic/epic-6-autonomous-ai-brain` |
| target_version | `v0.6.0` |
| created | `2026-07-06` |
| prompt_id | `MIP-E6-MEMORY-BRAIN-OVERVIEW-AGGRESSIVE-AUTONOMY-001` |

## Start Decision

Epic 6 may start because Epic 5 has final certification evidence and the release cycle for `v0.5.0` completed. Epic 5 final certification was `PASS` for release evidence and `EPIC 5 CERTIFIED WITH WARNINGS` for governance certification.

Epic 6 scope is intentionally more aggressive than the Epic 5 handoff default. The new Epic 6 prompt supersedes the earlier controlled-only Epic 6 planning prompt by promoting high-risk autonomy capabilities into gated implementation tracks.

## Source Evidence

| Evidence | Status | Result |
| --- | --- | --- |
| `.ai/brain/agent_harness/validation/epic5_certification_report.md` | `inspected` | `EPIC 5 CERTIFIED WITH WARNINGS` |
| `docs/epics/epic-5/certificates/final-release-certificate.json` | `inspected` | `PASS`; `release_allowed: true` |
| `.ai/brain/agent_harness/handoff/epic6_handoff_packet.md` | `inspected` | Valid handoff with warnings and target capability list. |
| `.ai/brain/agent_harness/orchestration/epic5_stop_conditions.md` | `inspected` | Provides stop-condition baseline. |
| `.ai/brain/agent_harness/orchestration/epic5_activation_gate.md` | `inspected` | Provides approval separation baseline. |

## Initial Branch And Workspace

| Field | Value |
| --- | --- |
| Branch | `epic/epic-6-autonomous-ai-brain` |
| Workspace | `docs/epics/epic-6/` |
| Start command | `./scripts/start-epic.sh epic-6 autonomous-ai-brain v0.6.0` |
| Initial start commit | `3365c92` |
| Remote publication | `not-pushed` |
| PR | `not-opened` |

## Scope Posture

Epic 6 is not planning-only. It is a gated implementation epic. This start record does not itself approve implementation of every track. Each track must pass its authority level, approval, review, validation, audit, and rollback gates before implementation, invocation, connector use, secret access, release execution, or protected-branch action.

## Active Non-Negotiable Limits

- Unbounded autonomy is forbidden.
- Unbounded recursive agent creation is forbidden.
- Raw secrets in logs or generated artifacts are forbidden.
- External APIs and MCP require connector policy.
- Vector indexing requires indexing policy and data classification.
- Secrets access requires a broker.
- Production/native release execution requires explicit release approval.
- Protected-branch merge and destructive operations require explicit approval.

## Initial Warnings

| Warning | Impact | Required handling |
| --- | --- | --- |
| Epic 5 certified with warnings, not clean certification. | Warnings become Epic 6 gates. | Carry forward as authority controls. |
| Aggressive scope includes previously forbidden areas. | Higher security and governance risk. | Use authority levels and Checker gates before implementation. |
| No Epic 6 phase certificates exist yet. | Branch cannot be published. | Certify phase work before push/PR. |
| No connector, indexing, secret broker, or subagent runtime approval exists yet. | High-risk tracks cannot execute. | Create approvals per track before use. |

## Start Status

`EPIC 6 AGGRESSIVE AUTONOMY STARTED WITH WARNINGS`
