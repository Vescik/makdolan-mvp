# Operations Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Routes CI, release gates, automation policy, security preflight, and operational runbook knowledge. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Ownership

Owns local/remote validation gates, CI workflow routing, epic publication gates, release boundaries, automation activation rules, and security preflight routing.

Does not own feature implementation, product scope, visual design policy, or business model approval.

## Structured Knowledge

| Claim | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Epic branches require local phase certificates before Codex may push or update PRs. | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md` | High | Current |
| GitHub Release creation is reserved for final certified epic after merge to `main`. | `docs/epic-branch-policy.md`, `.github/workflows/create-github-release.yml` | High | Current |
| Automation must remain disabled unless activation validation and approval are in place. | `.ai/brain/governance/security-preflight.md`, `.ai/brain/governance/automation-activation-validation.md` | High | Current |
| `.env.local` must not be read or copied into docs/memory. | `.ai/brain/governance/security-preflight.md`, `.ai/brain/knowledge/known-risks.md` | High | Current |
| Production deployment/release path is not approved by this domain build. | `docs/epic-branch-policy.md`, `.ai/brain/certification/EPIC2_READINESS_CERTIFICATE.md` | High | Current |

## Validation And Freshness

Operations changes usually use AI Brain Governance, Scripts/Tooling, Security/Privacy, Release-Sensitive, or Full Confidence validation depending on scope.

## Stop Conditions

Stop before push, PR creation/update, release, credential operations, deployment, automation activation, destructive commands, migrations, auth, payment, or production data operations without explicit approval.
