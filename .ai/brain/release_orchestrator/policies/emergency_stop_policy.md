# Emergency Stop Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-emergency-stop-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines stop triggers and required response for release orchestration. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Emergency Stop Triggers

Stop immediately when:

- A requested action exceeds the autonomy profile.
- A gate fails, is missing, or becomes stale.
- A phase certificate is stale or mismatched.
- A PR check fails outside approved CI repair scope.
- Secrets, credentials, private data, production data, payment data, or auth data appear.
- Branch protection, repository settings, or required checks would need alteration.
- A remote action creates unexpected changes.
- Deployment, release, or merge risk exceeds the approved profile.
- A source-of-truth conflict affects the action.
- Human owner, Checker, or release reviewer revokes approval.

## Required Response

1. Stop further actions.
2. Record the stop in the audit log.
3. Preserve evidence without copying secrets.
4. Notify or hand off to the owner role.
5. Run only approved local inspection/validation.
6. Do not resume until unblock evidence and approval exist.

## Phase 01 Boundary

This policy defines stop behavior only. It does not create automation or remote action handlers.
