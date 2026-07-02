# Epic 2

## Epic Identity

| Field | Value |
| --- | --- |
| Epic ID | `epic-2` |
| Epic title | `Epic 2` |
| Owner | `Makdolan maintainers` |
| Target release version | `v0.2.0` |
| Base branch | `main` |
| Epic branch | `epic/epic-2` |

## Business Goal

Define and deliver the approved `v0.2.0` scope for Makdolan while preserving the MVP boundaries, deterministic recommendation baseline, and first-class iOS, Android, and Web support.

## Scope

Phase scope is not defined yet. Add approved product, technical, documentation, governance, or operational work during phase planning.

| Item | Description | Owner | Status |
| --- | --- | --- | --- |
| `phase-01-knowledge-domains` | Implement Layer 2 Knowledge Domains for Product, UX, Design, Architecture, Development, Testing, Operations, and Business. | `Makdolan maintainers` | `implemented-pending-local-certificate` |

## Non-Goals

| Non-goal | Reason |
| --- | --- |
| Ordering, checkout, or payments | Outside current MVP boundaries unless separately approved. |
| Production scraping or uncontrolled external menu ingestion | Current baseline uses controlled local MVP data. |
| Full authentication, delivery tracking, nutrition/macros, social features, or AI chat as the main UI | Outside current MVP boundaries unless separately approved. |
| GitHub push, PR creation, merge, or release during startup | Startup is local-only until phase certification allows publication. |

## Success Measures

| Measure | Target | Evidence |
| --- | --- | --- |
| Local epic workspace exists | `docs/epics/epic-2/` is present and committed locally. | `git log --oneline -1` |
| Epic branch exists locally | Current branch is `epic/epic-2`. | `git branch --show-current` |
| Phase delivery follows certification policy | Each phase has a local `PASS` certificate before push or PR update. | `docs/epics/epic-2/certificates/` |

## Source Links

| Source | Purpose |
| --- | --- |
| `AGENTS.md` | Repository rules and Codex workflow. |
| `.ai/brain/governance/validation-profiles.md` | Validation profile selection. |
| `docs/epic-branch-policy.md` | Epic branch, certificate, PR, and release policy. |
| `docs/local-phase-certification.md` | Local phase certificate schema and checker rules. |

## Current Status

| Field | Value |
| --- | --- |
| Status | `phase-01-implemented-pending-local-certificate` |
| Current phase | `phase-01-knowledge-domains` |
| Last updated | `2026-07-02` |
| Last reviewed by | `Codex` |

## Notes

- Keep this file concise.
- Put phase details in `PHASES.md`.
- Put release content in `RELEASE_NOTES.md`.
- Put rollback content in `ROLLBACK.md`.
- Put active risks in `RISK_REGISTER.md`.
