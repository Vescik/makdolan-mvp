# Operations Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-operations-rules` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Defines Operations rules, validation expectations, and stop conditions. |
| domain | Operations |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

| Rule | Enforcement | Validation method | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Use npm scripts from `package.json` for current local operations and validation. | Required | Inspect `package.json`; run applicable script. | `package.json`, `README.md` | High | Current |
| Run the smallest validation profile that fully covers the change; use full gate for broad, release-sensitive, security-sensitive, or generated AI Brain artifacts. | Required | Inspect `.ai/brain/governance/validation-profiles.md`; record command evidence. | `.ai/brain/governance/validation-profiles.md` | High | Current |
| Do not push or update PR for epic phase work without a matching local PASS certificate and passing checker. | Required | Run `./scripts/check-phase-certificate.sh <epic-id> <phase-number>` before publication. | `docs/epic-branch-policy.md`, `docs/local-phase-certification.md`, `scripts/check-phase-certificate.sh` | High | Current |
| Do not create a GitHub Release before final epic certification passes on `main`. | Required | Use manual final certification and release workflows only after required evidence exists. | `docs/epic-branch-policy.md`, `.github/workflows/final-epic-certification.yml`, `.github/workflows/create-github-release.yml` | High | Current |
| Do not inspect, print, summarize, or persist `.env.local` or secret values. | Required | Use generated text secret hygiene; run `npm run brain:health` for AI Brain generated text changes. | `.ai/brain/governance/security-preflight.md` | High | Current |
| Do not enable automation without an activation record, local validation, first-run review, and human sign-off. | Required | Run `npm run brain:automation:check -- <activation-record>` before activation. | `.ai/brain/governance/automation-activation-validation.md` | High | Current |
| Do not claim production hosting, monitoring, alerting, backup, health-check, or native release readiness without implementation/config evidence. | Required | Check source map, environment map, observability map, and risk report. | `.ai/brain/domains/operations/source_map.json`, repository inspection | High | Current |
| Treat workflow output as operational evidence but not as product, architecture, or testing truth beyond its configured checks. | Required | Cross-check Product, Architecture, Development, and Testing domains before using workflow results for cross-domain claims. | `.ai/brain/domains/domain_registry.yaml`, `.ai/brain/domains/cross_domain_dependency_map.md` | Medium | Current |
| Stop before release, deployment, credential, database, auth, payment, destructive, production data, or automation operations without explicit approval. | Required | Apply security preflight stop conditions. | `.ai/brain/governance/security-preflight.md` | High | Current |
