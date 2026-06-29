# Product Domain

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Defines Makdolan product intent, MVP scope, users, features, acceptance criteria, roadmap status, decisions, and product dependencies. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

Machine-readable companion: `.ai/brain/domains/product/domain.yaml`.
Feature extraction companion: `.ai/brain/domains/product/feature_inventory.md` and `.ai/brain/domains/product/feature_inventory.json`.
Roadmap companion: `.ai/brain/domains/product/roadmap.md` and `.ai/brain/domains/product/roadmap.json`.

## Ownership

Product owns product vision, target users, user problems, MVP boundaries, product decisions, feature acceptance criteria, release-scope claims, and backlog intake rules.

Product does not own UI implementation details, visual design system, architecture choices, test command policy, release operations, or business validation unless those facts are sourced through their own domains.

## Source Hierarchy

1. `docs/product/PRODUCT_DECISIONS.md` for approved MVP product decisions.
2. `docs/product/MVP_SCOPE.md` for in-scope, out-of-scope, release criteria, and rollback criteria.
3. `src/screens/`, `src/domain/recommendations/`, and `app/` for shipped product behavior.
4. `docs/product/PRD.md` and `docs/product/USER_STORIES.md` for requirements, success-metric signals, user stories, and acceptance criteria.
5. `docs/data/SCORING_MODEL.md` for deterministic ranking and hidden-field product constraints.
6. Checkpoint, roadmap, backlog, and brief files only as advisory or historical context unless promoted by approved product decision.

## Vision And Goals

| Item | Product knowledge | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Vision | Makdolan is a budget-first food decision helper for users who do not know what to eat and want a quick suggestion. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md` | High | Current |
| Primary goal | Validate whether users want budget-first food decision help. | `docs/product/PRD.md` | High | Current |
| Positioning | Focus on decision help, not strict money saving; budget must remain central so the app is not a random food picker. | `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| Release scope | MVP uses controlled Rzeszow mock/seed data and deterministic recommendation logic on iOS, Android, and Web. | `docs/product/MVP_SCOPE.md`, `src/domain/recommendations/`, `app/` | High | Current |
| Public readiness | Not ready for public testing until native smoke checks, user feedback handling, and public data stance are approved. | `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Current |

## Target Users And Personas

| Segment or persona | Description | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Students | MVP target users who need quick budget-constrained food ideas. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md` | High | Current |
| Young working people | MVP target users who need quick food decisions nearby. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRD.md` | High | Current |
| Undecided budget user | A user thinking: "I do not know what to eat, I have a specific budget, and I want a quick suggestion." | `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| Rzeszow test user | Tester using Rzeszow local mock/seed data with estimated prices. | `docs/product/MVP_SCOPE.md`, `docs/testing/USER_TESTING_PLAN.md` | High | Current |

## Product Feature Map

Detailed extraction with status grouping, duplicate report, conflict report, acceptance gaps, and metric gaps lives in `.ai/brain/domains/product/feature_inventory.md`.

| Feature | Status | Product behavior | Acceptance criteria | Success metric or gap | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Budget-first search | Shipped MVP behavior | User enters budget first; currency is `PLN`; budget filters and ranks results. | Valid budget continues to preferences; invalid, zero, negative, or non-numeric budget shows visible error; results fit submitted budget. | Metric signal: budget search completion rate. | `docs/product/MVP_SCOPE.md`, `docs/product/USER_STORIES.md`, `src/screens/HomeBudgetScreen.tsx`, `src/domain/recommendations/scoring.ts` | High | Current |
| Simple preference selection | Shipped MVP behavior | User may select chicken, burger, pizza, kebab, vegetarian, small meal, filling meal, or something quick; no preference is allowed. | Preference selection is optional; selected tags prioritize matching results; empty states explain when no options are known. | Metric gap: no user-test result yet for label comprehension. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/USER_STORIES.md`, `src/screens/PreferencesScreen.tsx`, `src/domain/recommendations/tagLabels.ts` | High | Current |
| Ranked recommendations | Shipped MVP behavior | Deterministic scoring ranks controlled Rzeszow candidates by budget fit, preference match, internal location context, rating, portion, confidence, and freshness. | System returns stable ranked results under budget from controlled data; score internals remain hidden. | Metric signal: recommendation usefulness; gap until user feedback exists. | `docs/product/PRD.md`, `docs/data/SCORING_MODEL.md`, `src/domain/recommendations/scoring.ts`, `src/domain/recommendations/scoring.test.ts` | High | Current |
| Simple result cards | Shipped MVP behavior | Cards show restaurant/brand, item, estimated price, up to 3 tags, and safe UX reason chips; cards hide internal score, confidence, source, sourceUrl, lastVerifiedAt, distance, and scoring breakdown. | Manual smoke hidden-field checks pass; cards remain within approved MVP card surface plus safe checkpoint reason chips. | Metric gap: no controlled test evidence on reason-chip usefulness yet. | `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/screens/RecommendationResultsScreen.tsx` | High | Current |
| Recommendation details | Shipped MVP behavior | Details show restaurant, item, estimated price, tags, and safe reasons without exposing internal metadata. | Opening a recommendation shows the same item; details provide simple decision context; hidden fields stay hidden. | Metric signal: detail opens; no analytics or feedback source yet. | `docs/product/USER_STORIES.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/screens/RecommendationDetailsScreen.tsx` | High | Current |
| Empty and invalid states | Shipped MVP behavior | Invalid budgets and no-result searches provide user-facing recovery paths. | Invalid budget blocks flow with visible message; no-results state suggests increasing budget or removing preferences. | Metric gap: no user-test result yet for recovery comprehension. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md`, `src/screens/HomeBudgetScreen.tsx`, `src/screens/RecommendationResultsScreen.tsx` | High | Current |
| Controlled Rzeszow seed data | Shipped MVP behavior | Current data includes 8 brands, 8 outlets, and 27 menu items across chain and local-style categories. | Seed data includes popular chains/local categories; internal price metadata exists; results come from Rzeszow test data. | Metric gap: mock data cannot validate real price accuracy or full coverage. | `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/domain/recommendations/mockRecommendations.ts` | High | Current |
| Basic recommendation feedback | Not shipped / future | User story exists for useful/not useful feedback without full auth, but no in-app feedback collection is currently shipped. | TBD: implement only after product approval; feedback must not require full auth or log private data. | Missing feature and missing feedback result source. | `docs/product/USER_STORIES.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Review soon |
| Local persistence | Candidate / not committed | Remembering last budget or preferences is listed as later/stretch candidate only. | TBD: promote only if controlled testing shows repeated-search need. | Missing user-test evidence. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |

## Epics And Roadmap Status

Detailed roadmap extraction with now/next/later/blocked/deprecated grouping, blockers, roadmap gaps, priority inconsistencies, source evidence, confidence, and freshness lives in `.ai/brain/domains/product/roadmap.md`.

| Roadmap item | Product status | Handling | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Phase 1 MVP prototype | Current implemented baseline | Use for current MVP only where implementation confirms behavior. | `docs/roadmap/ROADMAP.md`, `src/screens/`, `src/domain/recommendations/` | High | Current |
| First controlled user testing | Ready to run, not completed | Treat outcomes as `TBD` until result summary exists. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | Medium | Current |
| Sprint 3 backlog candidates | Candidate only | Do not implement until evidence and approval promote items. | `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |
| Private beta/public MVP | Future | Not current release scope. | `docs/roadmap/ROADMAP.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Review soon |
| Monetization experiments | Future | Must not affect MVP scope; no paywalls or recommendation limits. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MONETIZATION_PLAN.md`, `docs/roadmap/ROADMAP.md` | Medium | Review soon |

## Product Decisions Summary

Detailed decision extraction with decision maker/date gaps, rationale gaps, implementation contradictions, disputed decisions, and cross-domain impact lives in `.ai/brain/domains/product/decisions.md`.

| Decision | Status | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| MVP is budget-first and Rzeszow-scoped. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| Recommendations are product-level food options for dine-in or pickup-style usage. | Accepted | `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| Delivery fees, delivery pricing, and delivery platform dependency are excluded. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| Result cards must hide internal reliability and scoring metadata. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| Premium, subscriptions, paywalls, and recommendation/search limits are excluded from MVP. | Accepted | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| Controlled user testing can proceed, but public testing is not approved. | Accepted for controlled testing only | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/USER_TESTING_PLAN.md` | Medium | Current |
| Sprint 3 candidate scope is not committed until promoted after controlled user-test evidence and Product approval. | TBD | `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |

## Out Of Scope

The MVP excludes ordering, basket, checkout, refunds, payments, subscriptions, premium/paywalls/recommendation limits, production scraping, full authentication, restaurant owner panels or self-service tools, delivery fee calculation, delivery platform integration, delivery pricing, real-time menu availability, nutrition/macros, social features, AI chat as the main interface, distance display in MVP result cards, full restaurant menu coverage, multi-city operations dashboard, backend/API/database/migrations, maps/route planning, analytics, public testing, and expansion outside Rzeszow unless separately approved.

Sources: `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`. Confidence: High for MVP exclusions; Medium for candidate/public-testing gates. Freshness: Current or Review soon as listed in source map.

## Success Metrics

| Metric | Status | Product interpretation | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- |
| Budget search completion rate | Defined signal, not yet measured | Users submit budget-first searches successfully. | `docs/product/PRD.md` | Medium | Current |
| Recommendation usefulness | Defined signal, not yet measured | Users open details or mark suggestions useful once feedback exists. | `docs/product/PRD.md` | Medium | Current |
| Decision speed | Defined signal, not yet measured | Users can move from budget input to recommendation list quickly. | `docs/product/PRD.md` | Medium | Current |
| Coverage gap rate | Defined signal, not yet measured | No-results frequency decreases as seed data improves. | `docs/product/PRD.md` | Medium | Current |
| Repeat usage | Defined signal, not yet measured | Users return for additional quick decisions. | `docs/product/PRD.md` | Medium | Current |
| Pass/fail thresholds | TBD | Numeric thresholds are not defined. | `docs/product/PRD.md`, `.ai/brain/domains/knowledge_gap_report.md` | High | Current |

## Acceptance Criteria Gaps

| Gap | Impact | Source | Status |
| --- | --- | --- | --- |
| Controlled user-test results are missing. | Recommendation usefulness, label comprehension, reason-chip trust, and backlog promotion cannot be claimed. | `docs/testing/USER_TESTING_PLAN.md`, `.ai/brain/domains/knowledge_gap_report.md` | `TBD` |
| Numeric public-readiness thresholds are missing. | PRD metric signals cannot be used as gates yet. | `docs/product/PRD.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | `TBD` |
| In-app feedback is not shipped. | Feedback user story acceptance is not satisfied by current implementation. | `docs/product/USER_STORIES.md`, source inspection | `TBD` |
| Native iOS/Android smoke outcomes are unrecorded. | Mobile readiness is not fully evidenced for broader testing. | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `TBD` |

## Dependencies

| Domain | Dependency | Product impact |
| --- | --- | --- |
| UX | Product scope drives budget-first flow, Rzeszow copy, preference labels, empty states, and details behavior. | UX changes can affect product acceptance and user-test readiness. |
| Design | Product card surface and hidden-field policy constrain visual presentation. | Design changes must preserve simple decision helper behavior. |
| Architecture | Product scope constrains provider, backend, AI, scraping, and local-data architecture decisions. | Architecture changes can accidentally expand MVP scope. |
| Development | Implementation is the shipped-behavior evidence for current Product claims. | Code changes can require Product domain refresh. |
| Testing | Acceptance criteria must map to test/manual smoke evidence. | Missing tests become product readiness gaps. |
| Operations | Release, public testing, and publication gates depend on certification and local/remote checks. | Product readiness claims must not bypass operational gates. |
| Business | Monetization and metrics inform but do not override MVP product scope. | Business hypotheses require validation before scope expansion. |

## Stop Conditions

Stop before implementing or treating as approved any product claim involving payments, ordering, delivery, production scraping, full auth, restaurant owner tools, premium/recommendation limits, public testing, analytics, persistence, backend/API/database, expansion outside Rzeszow, or AI chat/ranking unless a later approved product source supersedes the current MVP decisions.
