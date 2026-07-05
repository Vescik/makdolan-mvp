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
