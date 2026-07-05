# Release Candidate Preflight Policy

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-release-candidate-preflight-policy` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local-only release candidate preflight inputs, checks, blockers, warnings, and readiness boundaries. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |
| source_prompt | `MIP-RELEASE-ORCHESTRATOR-PHASE-02-IMPLEMENT` |

## Purpose

Release candidate preflight is a local, dry-run validation step for an epic workspace. It checks whether the local evidence packet is coherent enough to support future release preparation without performing remote actions or claiming release readiness.

Preflight supports future **Release Autonomy Level 3: Autonomous PR lifecycle** by making local evidence machine-checkable before any branch publication or PR lifecycle automation is considered.

## Local-Only Rule

Preflight may:

- Read local repository files.
- Parse active epic workspace documents.
- Inspect local phase certificate JSON files.
- Run local git read commands such as current branch and current `HEAD`.
- Write a local report only when the user passes `--out <path>`.

Preflight must not:

- Push branches.
- Open or update pull requests.
- Merge.
- Dispatch GitHub workflows.
- Create final release certificates.
- Create tags or GitHub Releases.
- Deploy web, native, production, or store artifacts.
- Access secrets, `.env.local`, credentials, tokens, signing material, private user data, or production data.
- Call remote services, external APIs, MCP, embeddings, vector databases, or background/scheduled automation.

## Expected Inputs

| Input | Required | Notes |
| --- | --- | --- |
| `--epic <epic-id>` | yes | Path-safe epic workspace ID, for example `epic-4`. |
| `--json` | optional | Emits the full machine-readable preflight report to stdout. |
| `--out <path>` | optional | Writes the same JSON report to a local path. |
| `docs/epics/<epic-id>/EPIC.md` | yes | Source for epic identity, target branch, target version, and epic branch. |
| `docs/epics/<epic-id>/PHASES.md` | yes | Source for expected phase discovery. |
| `docs/epics/<epic-id>/ACCEPTANCE.md` | yes | Source for local and future release gates. |
| `docs/epics/<epic-id>/RELEASE_NOTES.md` | yes | Draft release-note evidence only. |
| `docs/epics/<epic-id>/ROLLBACK.md` | yes | Rollback evidence only. |
| `docs/epics/<epic-id>/RISK_REGISTER.md` | yes | Risk evidence only. |
| `docs/epics/<epic-id>/certificates/` | yes | Local phase certificate evidence. |

## Required Documents

The following documents must exist, be non-empty, and not contain template placeholders:

- `EPIC.md`
- `PHASES.md`
- `ACCEPTANCE.md`
- `RELEASE_NOTES.md`
- `ROLLBACK.md`
- `RISK_REGISTER.md`

Missing, empty, or placeholder-filled required docs are blockers for local release candidate preflight.

## Required Phase Certificates

Preflight discovers expected phases from `PHASES.md` rows matching:

```text
| `phase-NN` |
| `phase-NN-S` |
```

For each discovered phase, preflight expects:

```text
docs/epics/<epic-id>/certificates/<phase>-certificate.json
```

Each certificate must:

- Be valid JSON.
- Use `certificate_type: local_phase_certificate`.
- Match the requested epic ID.
- Match the expected phase ID.
- Use `verdict: PASS`.
- Use `push_allowed: true`.
- Have an empty `blocking_findings` array.
- Include non-empty `tests_run` and `files_reviewed` arrays.
- Use `base_branch: main`.
- Record a plausible 40-character `head_sha`.

## Fractional Phase Support

Fractional phase IDs are supported when they use the approved local format:

- `phase-05-5`
- `phase-05-6`
- Other `phase-NN-S` values that appear in the active `PHASES.md` table.

Preflight must not collapse fractional phases into integer phases. `phase-05`, `phase-05-5`, and `phase-05-6` are separate expected phases with separate certificate paths.

## Local Validation Requirements

Preflight checks local evidence coherence only. It may mark local release candidate evidence as passing when:

- All required docs exist and are non-empty.
- Expected phases are discovered.
- Every expected phase maps to a passing local certificate.
- No unexpected local evidence blocker is found.
- `final-release-certificate.json` is absent or, if present, is reported according to the final certificate status rules.

The check does not run app tests, lint, web builds, remote CI, remote Codex review, branch protection, or final release workflows. Those gates remain separate.

## Blocker Conditions

Blockers include:

- Missing epic workspace or certificate directory.
- Missing, empty, or placeholder-filled required docs.
- No expected phases discovered in `PHASES.md`.
- Missing certificate for an expected phase.
- Invalid certificate JSON.
- Certificate schema or evidence mismatch.
- Certificate verdict other than `PASS`.
- Non-empty certificate `blocking_findings`.
- Missing validation evidence in a certificate.
- Unexpected phase certificate not listed in `PHASES.md`.
- Any evidence that claims local checks alone authorize merge, final certification, GitHub Release, production, native, public, or deployment readiness.

## Warning Conditions

Warnings include:

- Current branch differs from the epic branch named in `EPIC.md`.
- Local worktree has uncommitted changes during a dry-run preflight.
- Final release certificate is absent, because it is expected to be created only by a later post-merge/final gate.
- Remote PR, merge, final certification, GitHub Release, and deployment gates have not run.
- Optional generated aggregation reports are absent or stale.

Warnings must not be hidden. A warning may still allow local evidence preflight to complete when it does not invalidate required local evidence.

## Readiness Boundaries

Preflight must report readiness in separate buckets:

| Readiness level | Local preflight meaning |
| --- | --- |
| `local_readiness` | Required local docs and phase certificate evidence are coherent. |
| `pr_readiness` | Requires separate publication gate, explicit approval, and future RAL-3 profile before push or PR update. |
| `merge_readiness` | Requires GitHub checks, branch protection, remote review, and human review where applicable. |
| `final_certification_readiness` | Requires merge to `main` and manual final certification gate. |
| `github_release_readiness` | Requires final release certificate on `main` and GitHub Release workflow prerequisites. |
| `deployment_readiness` | Requires deployment contract, environment approval, smoke checks, rollback path, and separate release/deployment authorization. |

Only `local_readiness` may pass from this local script. All broader readiness levels must remain `not_ready`, `blocked`, or `not_assessed` unless their authoritative gates have actually run.

## Final Certificate Wording

`docs/epics/<epic-id>/certificates/final-release-certificate.json` is a post-merge/final gate artifact.

When it is absent before final certification, preflight must report:

```text
not_created_expected_post_merge_final_gate
```

Absence is not a local preflight blocker by itself. Preflight must not invent, infer, or require a final release certificate before the final certification/storage process.

When it is present, preflight must report that the file exists and that authoritative release readiness still depends on policy, branch, workflow, and certificate validation against `main`.

## Secret Exposure Prevention

Preflight must not read, print, summarize, persist, or validate:

- `.env.local`
- `.env`
- Credentials
- Tokens
- Authorization headers
- Signing keys
- Store credentials
- Private user data
- Production data

Secret-dependent gates must be reported as future remote or environment gates, not checked locally.

## No Remote Action Rule

Every preflight report must include:

```json
"remote_actions_performed": false
```

If a future change needs remote action support, it must be implemented under a later approved phase, with a declared RAL, approval profile, action log, rollback path, and explicit gate checks.
