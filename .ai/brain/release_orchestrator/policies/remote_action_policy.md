# Remote Action Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-remote-action-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines preconditions and hard limits for future Release Orchestrator remote actions. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Policy

Remote actions are forbidden unless all of these are true:

1. The release goal contract exists and is in scope.
2. The autonomy profile exists and explicitly allows the action.
3. The requested autonomy level is sufficient.
4. All required gates pass.
5. The action log and audit log entry are prepared.
6. Post-action verification is defined.
7. Rollback or stop path is defined.
8. No hard stop is active.
9. The execution environment permits the approved action without requiring a policy bypass.

Local warning hardening does not grant remote action authority. Warnings classified as `expected_pre_release_limitation`, `gated_future_step`, or `deferred_to_deployment_track` may support release-prep planning, but they remain blockers if the requested action would publish, open or update a PR, merge, dispatch final certification, store a final certificate, create a GitHub Release, deploy, access secrets, or otherwise exceed the approved autonomy profile.

Release artifact lifecycle classifications are defined in `.ai/brain/release_orchestrator/policies/release_artifact_lifecycle_policy.md`. Missing future artifacts such as final certification artifacts, `certification_run_id`, final certificates, final-certificate branches, certificate-only PRs, or epic-on-main evidence do not grant remote action authority and must not be hidden. They are blockers only when the current lifecycle stage requires them.

## Remote Actions

| Remote action | Minimum level | Required gate |
| --- | --- | --- |
| Push certified epic branch | 3 | PR gate. |
| Open or update PR | 3 | PR gate. |
| Comment/update PR evidence | 3 | PR gate. |
| Merge PR | 4 | Merge gate. |
| Dispatch final certification | 5 | Final certification gate. |
| Store final certificate | 5 | Final certification gate plus storage approval. |
| Create GitHub Release | 5 | GitHub Release gate. |
| Deploy | 6 | Deployment gate. |

## Unattended Remote Writes

Remote actions may execute without interactive command-level approval only when the active autonomy profile explicitly allows that exact action and the environment is configured for unattended execution.

For RAL-3, unattended remote writes are limited to PR lifecycle actions:

- Push certified epic branch.
- Open or update PR.
- Update PR evidence.
- Monitor PR checks.
- Push scoped CI repair commits after local validation passes.

Unattended RAL-3 must not escalate to merge, final certification, final certificate storage, GitHub Release, deployment, secret access, branch protection changes, or RAL-4/RAL-5/RAL-6 behavior.

Every unattended remote write must be logged twice:

1. Before execution, with approval basis, gate evidence, preconditions, planned command or mechanism, and rollback or stop path.
2. After execution, with result, remote object affected, verification evidence, blockers, warnings, and next step.

If the command runner blocks a pre-authorized unattended remote write, classify the stop as `environment_policy_blocker`, record the blocked command, and do not attempt an alternate lower-level mechanism unless that mechanism is separately named in the active profile.

## Prohibited In Phase 01

Phase 01 does not execute any remote action.

Remote services, external APIs, MCP, embeddings, vector databases, scheduled agents, background scans, worktrees, production data, and secrets are out of scope.

## Secret and Environment Boundary

Release Orchestrator local scripts must not read `.env.local`, print secret values, summarize secret values, or persist secret-derived content. Existing build tooling may report environment variable names such as `OPENAI_API_KEY` while running local validation; variable-name-only output is not release evidence and must not be treated as authorization to read or disclose secret values.
