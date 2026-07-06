# Open Decisions

Track decisions that should not be silently made by Codex.

## Entry Format

Use `.ai/brain/templates/open-decision-template.md` for new entries.

Every open decision should include a concise decision title, status, and note explaining what is unresolved, why it matters, and when or by whom it should be resolved. Move stale or completed items to `Resolved Decisions` during phase closeout.

## Current Open Decisions

| Decision | Status | Notes |
|---|---|---|
| Native production build path | Open | No native `ios/` or `android/` folders are present. Decide later whether to use Expo/EAS or checked-in native projects for release validation. |
| Markdown/docs validation tooling | Open | No markdown lint or link-check script is configured. Decide whether docs checks are worth adding after AI Brain structure stabilizes. |
| AI Brain automation enablement | Open | Existing Codex GitHub workflows are present. Additional AI Brain automation should be designed and approved before enabling. |
| Product manual location behavior | Open | Product decision `PD-015` is disputed: PRD/MVP/user-story sources allow manual or mocked/default location, but shipped behavior remains fixed to controlled Rzeszow data. Product owner must decide whether manual location is removed, disabled, copy-only, or implemented with clear Rzeszow constraints before related feature work. Memory ID: `memory-decision-2026-06-29-product-manual-location-behavior`. Created: 2026-06-29. Last reviewed: 2026-06-29. Review after: 2026-07-29. Source evidence: `.ai/brain/domains/product/decisions.md`. Supersedes: none. Superseded by: none. |
| Product reason-chip card-surface approval | Open | Product decision `PD-016` is disputed: safe reason chips are shipped, but Product Decision Board v1's strict result-card surface does not explicitly include them. Product owner and UX researcher must reconcile whether reason chips are approved card content before expanding them. Memory ID: `memory-decision-2026-06-29-product-reason-chip-card-surface-approval`. Created: 2026-06-29. Last reviewed: 2026-06-29. Review after: 2026-07-29. Source evidence: `.ai/brain/domains/product/decisions.md`. Supersedes: none. Superseded by: none. |
| Product in-app recommendation feedback path | Open | Product decision `PD-017` is unknown: feedback user stories exist, but current guidance recommends manual feedback first and no in-app feedback is approved or shipped. Product owner, UX researcher, and Operations owner must approve manual-first, in-app, or deferred feedback handling before implementation. Memory ID: `memory-decision-2026-06-29-product-in-app-recommendation-feedback-path`. Created: 2026-06-29. Last reviewed: 2026-06-29. Review after: 2026-07-29. Source evidence: `.ai/brain/domains/product/decisions.md`. Supersedes: none. Superseded by: none. |
| Product public-readiness success thresholds | Open | Product decision `PD-018` is unknown: PRD metric signals exist, but numeric thresholds for public MVP expansion are not defined. Product and Business owners must define thresholds before public-readiness or success claims. Memory ID: `memory-decision-2026-06-29-product-public-readiness-success-thresholds`. Created: 2026-06-29. Last reviewed: 2026-06-29. Review after: 2026-07-29. Source evidence: `.ai/brain/domains/product/decisions.md`. Supersedes: none. Superseded by: none. |
| OpenAI key source for GitHub gates | Open | User clarified that the OpenAI key needed for GitHub/Codex-backed gates is available on GitHub, and `gh secret list --repo Vescik/makdolan-mvp --app actions` confirmed an `OPENAI_API_KEY` Actions secret exists without exposing its value. No secret value is stored in AI Brain. Local `npm run epic:preflight -- --require-openai-env` still checks the local process environment and cannot read GitHub Actions secrets directly, so release operators must either rely on the remote workflow secret context or explicitly approve a local ignored env-file key setup before local require-env checks. Memory ID: `memory-decision-2026-07-06-openai-key-github-gates`. Created: 2026-07-06. Last reviewed: 2026-07-06. Review after: 2026-08-05. Source evidence: user release-gate clarification during `ui-foundation` certification; redacted secret-name verification via GitHub CLI. Supersedes: none. Superseded by: none. |

## Resolved Decisions

None yet.
