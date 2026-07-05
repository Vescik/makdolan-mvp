# Release Autonomy Levels

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-release-autonomy-levels` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines Release Orchestrator autonomy levels 0 through 7 and action boundaries. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-05 |
| review_after | 2026-08-04 |

## Purpose

Release autonomy levels define what future release agents may do after a human approves a release goal contract and autonomy profile.

These levels are separate from Agent Harness subagent capability levels. In this file, Level 3 means autonomous PR lifecycle, not bounded-write subagent capability.

## Activation Rule

Release autonomy is not continuously active. For every epic, RAL-3 through RAL-5 actions become available only when all of these are true:

1. Epic development is complete for the requested release path.
2. Required local phases are certified and current for the branch state.
3. Local release-readiness gates report no blockers for the requested stage.
4. The maintainer and Codex explicitly confirm together that they are proceeding with release execution for that epic.
5. A per-epic autonomy profile names the exact source branch, target branch, repository, target version, allowed commands, forbidden commands, gates, stop conditions, and logging requirements.
6. Runtime command-policy allow-rule precedence is proven with safe non-mutating or read-only commands.

If runtime allow-rule precedence cannot be proven safely, stop with:

```text
ENVIRONMENT_REQUIRES_EXTERNAL_CONFIGURATION
```

Do not push, open or update PRs, merge, dispatch workflows, store certificates, create GitHub Releases, deploy, or attempt alternate remote-write mechanisms while this stop condition is active.

## Level Matrix

| Level | Name | Allowed actions | Forbidden or still gated |
| --- | --- | --- | --- |
| 0 | Report only | Read local files, run local read-only checks, summarize blockers. | Writes, push, PR, merge, workflow dispatch, release, deploy. |
| 1 | Prepare only | Level 0 plus local release candidate packet, generated PR body draft, local aggregation report when approved. | Push, PR, merge, workflow dispatch, release, deploy. |
| 2 | Remote write with approval | Level 1 plus one explicitly approved remote write at a time. | Unapproved remote writes, merge, final certification, release, deploy. |
| 3 | Autonomous PR lifecycle | Level 2 plus publish certified branch, open/update PR, monitor CI, and fix scoped CI failures when all PR gates pass. | Merge, final certification dispatch, final certificate storage, GitHub Release, deploy, secrets, branch protection. |
| 4 | Autonomous merge after gates | Level 3 plus merge only after branch protection, required checks, remote review, and approval profile allow it. | Final certification, certificate storage, GitHub Release, deploy. |
| 5 | Autonomous GitHub Release | Level 4 plus final certification/storage/release only when profile and all release gates explicitly allow each step. | Deployment and native release unless separately approved. |
| 6 | Autonomous deploy | Level 5 plus deployment only when deployment contract, gate, rollback, monitoring, and approvals are complete. | Production autonomous release beyond approved deployment scope. |
| 7 | Production autonomous release | End-to-end production release autonomy. | Deferred. Requires later explicit approval and mature operational controls. |

## Level 6 Deployment Sublevels

RAL-6 is not a single permission to deploy anything. It is split by environment and platform:

| Sublevel | Name | Scope | Required before execution |
| --- | --- | --- | --- |
| `RAL-6-D0` | Deployment planning/dry-run | Local deployment readiness reports and planning only. | Deployment contract draft and dry-run checker. |
| `RAL-6-D1` | Preview deployment | Deploy to isolated preview environment. | Preview provider/config, URL, access rules, smoke checks, rollback, monitoring, approval. |
| `RAL-6-D2` | Staging deployment | Deploy to staging. | Staging provider/config, data policy, smoke checks, rollback rehearsal, monitoring, incident owner. |
| `RAL-6-D3` | Production web deployment | Deploy web production artifact. | Final cert on `main`, GitHub Release, production provider/config, smoke, monitoring, rollback, owner approval. |
| `RAL-6-D4` | Native beta/internal release | Submit signed iOS/Android build to beta/internal track. | EAS/native config, signing/store access by name only, beta track, crash reporting, rollback/disable path. |
| `RAL-6-D5` | Native production release | Submit or roll out production iOS/Android release. | Store approvals, staged rollout plan, monitoring, incident response, rollback/disable path, explicit owner approval. |

Absent sublevel evidence blocks the corresponding deployment action. `RAL-6-D0` does not authorize deployment.

## First Recommended Target

The first recommended target is Level 3: Autonomous PR lifecycle.

Having Level 3 policy and dry-run planning available does not activate Level 3. Activation requires a separate approved release goal contract, explicit RAL-3 autonomy profile, final local preflight, current gate pass, clean publication state, explicit execution prompt, and remote action logging.

Level 3 may eventually allow:

- Aggregate phase certificates.
- Validate local release readiness.
- Create release candidate packet.
- Generate PR body.
- Push a certified branch.
- Open or update PR.
- Monitor CI.
- Fix CI failures within approved scope.
- Update PR until green.

Level 3 must not allow:

- Merge.
- Final certification workflow dispatch.
- Final certificate storage PR merge.
- GitHub Release creation.
- Deployment.
- Native release.
- Production actions.
- Secret access.
- Branch protection changes.

## Escalation

If requested action exceeds the approved level, stop and request a new autonomy profile or human approval.
