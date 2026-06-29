# Knowledge Domain Validation Model

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-domain-validation-model` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Defines validation requirements for Knowledge Domain creation and changes. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Required Validation For Domain Changes

| Change type | Required validation | Source |
| --- | --- | --- |
| Domain docs only | `git diff --check`, targeted source inspection. | `.ai/brain/governance/validation-profiles.md` |
| Broad AI Brain domain changes | `npm run brain:health`, `npm run brain:index`, `git diff --check`, `bash scripts/diff-gate.sh`. | `.ai/brain/governance/validation-profiles.md` |
| Domain changes that affect scripts or generated output | Script syntax check, representative safe command, full gate. | `.ai/brain/governance/validation-profiles.md` |
| Domain changes that affect app behavior | Relevant app profile: domain logic, UI/screens, navigation/routes, or full gate. | `.ai/brain/governance/validation-profiles.md` |
| Certification or publication | Local phase certificate and `scripts/check-phase-certificate.sh`. | `docs/local-phase-certification.md` |

## Current Build Validation Target

This initial domain build changes AI Brain docs and generated index outputs only. It requires AI Brain Governance validation and the full local gate because it creates a broad canonical-style domain layer.
