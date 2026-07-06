# Epic 6 SDLC Loop Audit Packet Model

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-sdlc-loop-audit-packet-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines audit packet requirements for every Autonomous SDLC Loop run. |
| domain | AI Brain autonomous SDLC |
| epic | `epic-6` |
| phase | `phase-10-autonomous-sdlc-loop-v1` |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Required Fields

Every loop run must produce an audit packet with:

- Audit ID.
- Task.
- Loop mode.
- Authority level.
- Approval ID or non-approval reason.
- Agents used.
- Child agents created or proposed.
- Retrieval used.
- Files read.
- Files written.
- Commands run.
- Validation results.
- Repair iterations.
- Knowledge updates.
- Risks.
- Stop conditions triggered.
- Rollback notes.
- Review requirement.
- Final disposition.

## Authority And Capability Fields

The packet must explicitly record capability lanes used, blocked, or deferred. MCP/API, retrieval, secrets broker, multi-repo, PR/update, deployment, and release lanes must be recorded as blocked unless a named approval record exists.

Missing, stale, failing, or out-of-scope Checker Gate B evidence must be recorded as a blocker for remote-assisted loop modes. Missing Secrets Broker evidence or missing `L8` broker grant must be recorded as a blocker for secret-capable loop modes.

## Redaction Rules

Audit packets must not contain raw secrets, `.env.local` contents, credentials, auth headers, payment data, private user data, production data, or unnecessary raw transcripts.

## Failure Handling

Audit packet is invalid when:

- Authority level is missing.
- Files written are not listed.
- Validation failure is hidden.
- Stop conditions are omitted.
- Rollback notes are missing.
- Agent or child-agent use is unaudited.
- Secret/private/production data appears.
