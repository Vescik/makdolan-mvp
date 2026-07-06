# Epic 6 Capability Stop Condition Matrix

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-capability-stop-condition-matrix` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines stop conditions for governed high-risk capability lanes. |
| domain | AI Brain capability governance |
| epic | `epic-6` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Matrix

| Capability | Stop condition | Required response |
| --- | --- | --- |
| Any capability lane | Missing Delegation Decision Record capability-lane entry. | Block task or downgrade to planning-only. |
| Any capability lane | Missing, fake, broad, ambiguous, expired, or conflicting approval. | Block capability use and record authority blocker. |
| MCP connector | MCP server or tool is not allowlisted. | Stop tool use and require lane approval. |
| MCP connector | Tool requests broader file, network, secret, release, or write scope than approved. | Stop and escalate to governance review. |
| External API | Request would send private, production, or secret-bearing data outside approval. | Stop, redact, and require data exposure approval. |
| External API | Remote service fails in a way that could produce partial or misleading evidence. | Stop dependent plan and record warning. |
| Database | DB target is production/private and approval is local/dev/test only. | Stop and require production/private data approval. |
| Database | Write, migration, destructive query, or broad dump is attempted under read-only approval. | Stop and require explicit write/migration approval. |
| Retrieval/embeddings/vector DB | Source includes secrets, raw private data, raw production data, or unrelated repositories. | Stop indexing/retrieval and quarantine draft output. |
| Retrieval/embeddings/vector DB | Retrieved content lacks evidence provenance. | Treat as advisory only and require source inspection. |
| Secrets broker | Secret request bypasses broker or asks for raw value exposure. | Stop, revoke request, and require broker flow. |
| Secrets broker | Secret value appears in logs, memory, docs, audit, or command output. | Stop, redact without quoting value, and require security review. |
| Multi-repo | Repository or path is not allowlisted. | Stop cross-repo work and require owner approval. |
| Multi-repo | Validation differs across repositories or rollback is incomplete. | Stop publication and require cross-repo review. |
| PR/update | Phase certificate is missing, stale, failing, or mismatched to current HEAD. | Block PR/update behavior. |
| PR/update | Branch protection, remote checks, or required review would be bypassed. | Block PR/update behavior. |
| Deployment/release | Final release certificate or release-owner approval is missing. | Block release execution. |
| Deployment/release | Target SHA, tag, version, or environment does not match approval. | Stop release and preserve audit. |
| Deployment/release | Rollback path is missing or unverified. | Block release execution. |

## Required Audit Response

When a stop condition triggers:

1. Stop the capability action.
2. Preserve non-secret evidence.
3. Redact sensitive values without quoting them.
4. Record the blocker in the Delegation Decision Record or audit packet.
5. Downgrade to the highest safe lower authority.
6. Require checker, governance, security, release-owner, or human review as applicable.

## Validation

Validate stop condition coverage with:

```bash
npm run brain:capabilities:check
```
