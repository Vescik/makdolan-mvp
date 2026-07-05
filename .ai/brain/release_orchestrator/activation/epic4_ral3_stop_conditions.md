# Epic 4 RAL-3 Stop Conditions

## Metadata

| Field | Value |
| --- | --- |
| id | `release-orchestrator-epic4-ral3-stop-conditions` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines hard stops for Epic 4 RAL-3 activation setup and future PR lifecycle execution. |
| domain | AI Brain release orchestration |
| created | 2026-07-05 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-05 |
| source_prompt | `MIP-RO-RAL3-ACTIVATION-PHASE-01-IMPLEMENT` |

## Purpose

These stop conditions apply to Epic 4 RAL-3 activation setup and any later approved RAL-3 Autonomous PR Lifecycle execution.

If any condition is active, stop the RAL-3 path, record the blocker, and request maintainer direction or a new explicit approval where appropriate.

## Evidence And Validation Stops

Stop when:

- Any expected Epic 4 phase certificate is missing.
- Any expected Epic 4 phase certificate is stale.
- Any expected Epic 4 phase certificate has `verdict` other than `PASS`.
- Any expected Epic 4 phase certificate has `push_allowed` other than `true`.
- Any expected Epic 4 phase certificate contains blocking findings.
- Local validation fails.
- Release candidate preflight fails.
- Release candidate preflight reports blockers.
- Release candidate packet generation fails.
- Release candidate packet reports blockers.
- RAL-3 PR lifecycle planning fails.
- RAL-3 PR lifecycle gate reports blockers.
- Required evidence is missing, contradictory, generated from the wrong branch, or too stale to trust.

## Repository State Stops

Stop when:

- Current branch is not `epic/epic-4-agent-harness`.
- Target branch is not `main`.
- Worktree is dirty with unexplained unrelated changes.
- A certificate-only evidence commit contains non-certificate files.
- The branch is detached.
- The remote branch state is ambiguous.
- GitHub authentication state is unclear before a future remote action.
- Remote action log path is missing before a future remote action.
- Required PR URL or PR number is ambiguous after the PR should exist.

## Security And Privacy Stops

Stop when:

- Secret exposure is found or suspected.
- `.env.local` would need to be read, printed, summarized, copied, or persisted.
- Credentials, tokens, authorization headers, payment data, private user data, production data, signing data, or store credentials would be needed.
- A repair requires credential, repository setting, branch protection, deployment, production, native release, or external service access.

## Scope And Authority Stops

Stop when:

- A requested action exceeds RAL-3.
- Merge is requested.
- Final certification workflow dispatch is requested.
- Final release certificate storage or certificate storage PR merge is requested.
- GitHub Release creation is requested.
- Tag creation is requested.
- Deployment is requested.
- Production release is requested.
- Native iOS or Android release is requested.
- Branch protection changes are requested.
- Scheduled/background automation is requested.
- MCP, embeddings, vector DB, worktree orchestration, or external release services are requested.
- RAL-4, RAL-5, RAL-6, or RAL-7 behavior is requested.

## PR And CI Stops

Stop when:

- The PR does not exist but the action assumes PR monitoring or PR update.
- A PR check failure is outside the approved repair scope.
- CI repair would require scope expansion.
- CI repair would alter MVP product behavior without approval.
- CI repair would weaken tests, lint, typecheck, workflows, branch protection, release gates, or review gates.
- The same CI failure signature repeats after two scoped repair attempts.
- Required remote PR checks, remote Codex review, branch protection, or human review are missing or blocked.

## Contradiction Stops

Stop when:

- Two active canonical sources conflict and the correct answer is not obvious.
- Local evidence conflicts with remote evidence.
- The release goal and autonomy profile disagree.
- The approval record and requested action disagree.
- A blocker is unresolved.
- A warning is being treated as resolved without evidence.
- Local validation is being used to claim merge, final release, GitHub Release, deployment, native release, production release, or public readiness.

## Stop Output

When stopped, produce a short stop report with:

- Active stop condition.
- Evidence path or command.
- Last safe action completed.
- Files changed, if any.
- Whether remote actions occurred.
- Recommended maintainer decision.
