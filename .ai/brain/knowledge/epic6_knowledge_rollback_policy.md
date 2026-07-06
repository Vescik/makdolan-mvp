# Epic 6 Knowledge Rollback Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `epic6-knowledge-rollback-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active-draft` |
| authority | Defines rollback, supersession, revocation, and audit behavior for Epic 6 knowledge and memory updates. |
| domain | AI Brain knowledge and memory governance |
| created | 2026-07-06 |
| last_reviewed | 2026-07-06 |
| review_after | 2026-08-06 |

## Purpose

Knowledge updates must be reversible. Rollback may mean reverting a file, superseding a memory entry, invalidating a generated artifact, moving a claim to review queue, or marking knowledge obsolete.

Rollback must not delete history silently.

## Rollback Triggers

Rollback or supersede knowledge when:

- Source evidence was wrong, stale, missing, or misclassified.
- Update included secret/private/production data.
- Update weakened governance, validation, review, approval, or stop conditions.
- Update was written to the wrong path.
- Canonical source later contradicts memory.
- Review rejects the update.
- Authority changed and prior memory is misleading.
- Generated index/context output is stale.
- Release or handoff readiness was overclaimed.

## Rollback Methods

| Update type | Rollback method |
| --- | --- |
| Uncommitted artifact | Patch or remove own change after diff inspection. |
| Committed artifact | Revert commit or add corrective commit per repository policy. |
| Memory entry | Add superseding/correction entry; do not silently erase historical memory. |
| Open decision | Mark `Resolved`, `Superseded`, or `Deferred` with evidence. |
| Knowledge doc | Patch with corrected source evidence, review date, and supersession note. |
| Generated index/context | Regenerate with approved helper. |
| Review report | Preserve advisory history; create superseding review or accepted finding. |
| Sensitive-data exposure | Stop, remove exposed data from artifacts, preserve non-sensitive audit, rotate credentials if exposure occurred. |

## Rollback Audit Fields

Every rollback or supersession should record:

- Rollback ID.
- Affected update ID.
- Affected files.
- Reason.
- Source evidence.
- Sensitive-data assessment.
- Reviewer.
- Commands or patches used.
- Validation after rollback.
- Supersedes/superseded-by links.
- Residual risk.

## Reversibility Requirements

Before writing durable knowledge, the update must define:

- How to identify the exact changed lines/files.
- How to revert or supersede.
- Which validation proves rollback is safe.
- Which reviewer must approve rollback if governance/source-of-truth is affected.
- Whether generated artifacts need regeneration.

## Sensitive Data Response

If a knowledge update includes secret/private/production data:

1. Stop immediately.
2. Do not quote sensitive value in reports.
3. Remove or patch the sensitive content from own uncommitted changes.
4. If committed or exposed, follow incident and credential rotation path.
5. Preserve a redacted audit record.
6. Run `npm run brain:health`.
7. Require security review before continuing.

## Rollback Stop Conditions

Stop rollback and escalate when:

- Rollback would delete unrelated user work.
- Rollback target is unclear.
- Sensitive data exposure may require credential rotation.
- Corrective action would modify governance/source-of-truth files without review.
- Rollback would hide historical evidence instead of superseding it.
- Rollback requires destructive git commands not explicitly approved.
