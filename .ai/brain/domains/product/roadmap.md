# Product Roadmap

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-roadmap` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Extracts structured Product roadmap knowledge from approved Product scope, advisory roadmap sources, checkpoint evidence, backlog candidates, and shipped implementation evidence. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

Machine-readable companion: `.ai/brain/domains/product/roadmap.json`.

## Source Authority

| Source | Roadmap use | Authority | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `docs/product/PRODUCT_DECISIONS.md` | Approved MVP product decisions, exclusions, future directions, and upgrade constraints. | Primary source of truth for Product scope. | High | Current |
| `docs/product/MVP_SCOPE.md` | MVP scope, release criteria, rollback criteria, and explicit exclusions. | Primary source of truth for MVP boundaries. | High | Current |
| `src/screens/`, `src/domain/recommendations/`, `app/` | Shipped behavior evidence for current Product roadmap status. | Primary evidence for implemented behavior. | High | Current |
| `docs/product/PRODUCT_CHECKPOINT_3.md` | Controlled testing readiness, public-testing blockers, and Sprint 3 recommendations. | Advisory readiness evidence unless promoted by Product decision. | Medium | Current |
| `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Candidate backlog after first controlled testing. | Advisory candidate intake, not committed scope. | Medium | Review soon |
| `docs/roadmap/ROADMAP.md` | Phase ordering and future direction. | Advisory roadmap; not a date commitment. | Medium | Review soon |
| `docs/product/PRD.md` | Product goals, metric signals, and user-story context. | Secondary requirements source. | Medium | Current |
| `docs/product/MONETIZATION_PLAN.md` | Monetization hypotheses. | Advisory Business/Product input; not MVP scope. | Medium | Review soon |

## Status Rules

| Status | Meaning |
| --- | --- |
| `now` | Current shipped baseline or immediate approved controlled-testing work. |
| `next` | Candidate near-term work after controlled testing or before broader testing, without date commitment. |
| `later` | Future roadmap direction after MVP validation, private beta, public MVP, monetization, or scale readiness. |
| `blocked` | Blocked by missing evidence, approval, privacy/security review, native smoke evidence, public data stance, or explicit MVP exclusion. |
| `deprecated` | Retired or replaced roadmap item. No deprecated roadmap items were found. |

## Roadmap Table

| ID | Title | Description | Domain owner | Related epic | Priority | Delivery phase | Status | Expected impact | Dependencies | Risks | Acceptance criteria | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `product-roadmap-001` | Phase 0 planning and validation setup | Align MVP scope, stack, data strategy, architecture, Rzeszow market, and Product Decision Board baseline. | Product owner; Architecture review board; Quality lead | Epic 1 / Epic 2 source context | Must have | Phase 0 | now | Creates stable scope and validation footing for MVP work. | Approved Product decisions, ADRs, data policy, validation docs. | If stale planning docs override shipped behavior, agents may expand scope incorrectly. | Planning docs approved, stack ADR accepted, data/scraping policies documented, Product decisions recorded. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_DECISIONS.md`; `docs/architecture/ADR-0001-cross-platform-stack.md` | High | Current |
| `product-roadmap-002` | MVP prototype local loop | Maintain the shipped budget-first Rzeszow local recommendation loop across iOS, Android, and Web targets. | Product owner; Engineering lead | Epic 1 / Epic 2 source context | Must have | Phase 1 MVP Prototype | now | Enables controlled user testing of the core decision-helper value proposition. | `src/screens/`, `src/domain/recommendations/`, controlled seed data, manual smoke checklist. | Shipped behavior can drift from docs if Product artifacts are not refreshed after code changes. | User can enter budget, choose preferences, view ranked recommendations, and open details without exposed internal fields. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/MVP_SCOPE.md`; `src/screens/`; `src/domain/recommendations/`; `app/` | High | Current |
| `product-roadmap-003` | First controlled user testing | Run the approved 3-5 participant controlled test before broader or public testing. | Product owner; UX researcher; Quality lead | Epic 2 Product / Testing evidence | Must have | Phase 1 validation | now | Provides real evidence for recommendation usefulness, copy comprehension, and backlog promotion. | User testing plan, feedback template, smoke-ready app build. | Without recorded observations, Product cannot claim usefulness or promote backlog candidates safely. | Test observations are recorded, issues are categorized, and decisions are sourced before scope changes. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/testing/USER_TESTING_PLAN.md`; `docs/testing/USER_TEST_FEEDBACK_TEMPLATE.md` | High | Current |
| `product-roadmap-004` | Manual feedback and test-results package | Use manual feedback capture before building in-app feedback or analytics. | Product owner; UX researcher; Quality lead | Epic 2 Product / Testing evidence | Must have | Phase 1 validation | now | Keeps evidence collection lightweight while avoiding premature backend, analytics, or auth scope. | Controlled user testing, manual feedback template, privacy-aware notes. | Missing owner assignment and missing result summary can make feedback unusable for prioritization. | Feedback template is used; a Product-readable test-results summary exists; unsupported claims stay `TBD`. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`; `docs/testing/USER_TEST_FEEDBACK_TEMPLATE.md` | High | Current |
| `product-roadmap-005` | Web manual smoke record | Record web manual smoke evidence for the current MVP loop. | Quality lead; Product owner | Epic 2 Product / Testing evidence | Must have | Phase 1 validation | now | Establishes evidence for controlled web-ish testing readiness. | Web runtime, manual smoke checklist, hidden-field checks. | A missing smoke record weakens controlled testing readiness claims. | Web manual smoke result is recorded with budget flow, no-results handling, details, responsive layout, and hidden-field checks. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `product-roadmap-006` | Native iOS and Android smoke evidence | Record iOS and Android smoke checks before mobile testing or broader release claims. | Quality lead; Operations owner | Epic 2 Product / Testing evidence | Must have before mobile testing | Phase 1 validation | blocked | Prevents unsupported cross-platform readiness claims. | Simulator/device access, Expo runtime, manual smoke checklist. | Native verification is unrecorded; broader testing could overstate mobile readiness. | iOS and Android smoke checks are recorded, or tooling unavailability is documented with exact follow-up. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md`; `AGENTS.md` | High | Current |
| `product-roadmap-007` | UX and copy fixes from controlled testing | Fix small UX/copy issues only after controlled test evidence identifies them. | Product owner; UX researcher; Engineering lead | Epic 2 Product / UX | Must fix if observed | Phase 1 post-test hardening | next | Improves comprehension and reduces flow blockers before broader testing. | Controlled test observations, Product approval, affected screen tests. | Implementing unsourced preference/copy changes can hide the actual learning from tests. | Each fix maps to a recorded observation or approved Product decision; app checks pass. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |
| `product-roadmap-008` | Automated web E2E smoke | Add automated web E2E coverage if it remains low-risk after current validation. | Quality lead; Engineering lead | Epic 2 Product / Testing | Should have | Phase 1 post-test hardening | next | Reduces regression risk for the budget-first flow. | Test harness choice, stable web build, CI/runtime constraints. | Adding tooling prematurely can expand maintenance burden. | E2E covers budget entry, preferences, recommendations, details, invalid/empty states, and hidden-field expectations. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | Medium | Review soon |
| `product-roadmap-009` | Seed data improvement from feedback | Improve controlled Rzeszow seed data after testing identifies coverage, price, or category gaps. | Product owner; Business owner; Engineering lead | Epic 2 Product / Business | Should have | Phase 1 or Phase 2 | next | Increases usefulness without production scraping or external data dependency. | Test feedback, source policy, controlled seed fixtures. | Handcrafted prices can become stale or misleading; real data reliability remains unresolved. | Added seed records include source/confidence/freshness metadata and pass recommendation tests. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`; `docs/roadmap/ROADMAP.md`; `src/domain/recommendations/mockRecommendations.ts` | Medium | Review soon |
| `product-roadmap-010` | Local persistence for last budget or preferences | Consider remembering last budget or preferences only if controlled testers show repeated-search need. | Product owner; Engineering lead; UX researcher | Epic 2 Product / Development | Conditional | Phase 1 post-test candidate | next | Could reduce repeat-use friction without adding account, sync, or backend scope. | Controlled test demand, privacy review, local storage design. | Premature persistence may create privacy and product expectations beyond MVP. | Product decision approves the behavior; no cloud/account/sync scope is added; tests cover reset and privacy-safe storage. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`; `docs/product/PRODUCT_DECISIONS.md` | Medium | Review soon |
| `product-roadmap-011` | Typed client state and form validation boundary | Replace route-param-only search state and strengthen budget/location validation only if aligned with approved MVP behavior. | Engineering lead; Product owner | Epic 2 Product / Development | Should have | Phase 1 implementation hardening | next | Improves maintainability and error recovery for current flows. | Current navigation, screen state, Product decision on fixed Rzeszow scope. | Roadmap mentions manual location validation while current Product decisions keep Rzeszow fixed; location scope must not expand silently. | Typed state boundary exists; budget errors are visible; any manual location behavior is approved or explicitly omitted. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_DECISIONS.md`; `src/screens/` | Medium | Review soon |
| `product-roadmap-012` | Provider abstraction for future place data | Keep Google Places or other real providers behind future abstractions; do not activate real APIs in MVP. | Architecture review board; Product owner; Engineering lead | Epic 2 Product / Architecture | Future candidate | Phase 1 candidate / future | later | Prepares for future data evolution while preserving local deterministic MVP. | Architecture approval, data policy, no secrets, no network activation. | Real API use can add cost, privacy, secrets, and reliability scope before validation. | Abstraction does not call real APIs; no secrets are added; MVP behavior remains deterministic local data. | `docs/roadmap/ROADMAP.md`; `docs/product/MVP_SCOPE.md`; `docs/product/PRODUCT_DECISIONS.md` | Medium | Review soon |
| `product-roadmap-013` | Private beta data quality and review queue | Create a process for stale/conflicting prices and expand controlled coverage after MVP feedback. | Product owner; Operations owner; Business owner | Future Epic / Phase 2 | Future priority | Phase 2 Private Beta | later | Makes data operations sustainable for one city before public scale. | Feedback evidence, data reliability stance, operations process. | Price mismatch rates are unknown; no owner or queue implementation is currently defined. | Repeat/useful signals are measurable; price mismatch rate is understood; data ops are sustainable for one city. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_CHECKPOINT_3.md` | Medium | Review soon |
| `product-roadmap-014` | In-app recommendation feedback | Build lightweight in-app feedback only after manual feedback patterns justify it. | Product owner; UX researcher; Engineering lead | Future Epic / Phase 2 | Future candidate | Phase 2 Private Beta | later | Improves learning loop and ranking/data improvement evidence. | Manual feedback findings, privacy requirements, no full-auth dependency unless approved. | In-app feedback can imply backend, identity, storage, moderation, or analytics scope. | Product/privacy approval exists; feedback is minimal; no full auth is introduced without separate approval. | `docs/product/USER_STORIES.md`; `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |
| `product-roadmap-015` | Analytics dashboard | Add analytics only after privacy and Product requirements are approved. | Product owner; Business owner; Operations owner | Future Epic / Phase 2 | Future candidate | Phase 2 Private Beta | blocked | Could quantify repeat use and usefulness after privacy-safe requirements exist. | Privacy approval, metrics definition, event taxonomy, data storage decision. | Analytics can collect sensitive behavior or create unsupported success claims. | Privacy/product requirements approved; metrics are defined; implementation and retention rules are validated. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`; `docs/product/PRD.md` | Medium | Review soon |
| `product-roadmap-016` | Public MVP readiness and focused-market launch | Public MVP launch remains blocked until native smoke, feedback handling, data freshness, and compliance evidence exist. | Product owner; Operations owner; Quality lead; Business owner | Future Epic / Phase 3 | Must have for public launch | Phase 3 Public MVP | blocked | Prevents public launch from relying on handcrafted data and incomplete platform evidence. | Native smoke, feedback handling, data freshness process, legal/compliance review, release gates. | Public testing could damage trust if prices are stale or platform readiness is unsupported. | Core flows pass iOS, Android, and Web verification; data freshness process is documented and staffed; compliance is acceptable. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/MVP_SCOPE.md` | High | Current |
| `product-roadmap-017` | Restaurant claim interest or waitlist | Consider a restaurant claim interest form or waitlist after public MVP planning, without adding a full owner panel to MVP. | Product owner; Business owner | Future Epic / Phase 3 | Future candidate | Phase 3 Public MVP | later | Tests restaurant-side demand without committing to full self-service tools. | Business validation, Product approval, privacy/legal review. | Can be confused with the explicitly excluded MVP restaurant owner panel. | Approved as lightweight interest capture; no owner self-service panel or paid tooling ships in MVP. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md` | Medium | Review soon |
| `product-roadmap-018` | Monetization experiments | Explore restaurant tools, featured verified budget items, affiliate links, or paid tools only after trust and willingness-to-pay evidence exists. | Business owner; Product owner | Future Epic / Phase 4 | Future candidate | Phase 4 Monetization Experiments | later | Tests business viability without reducing recommendation trust. | Business metrics, validated user trust, Product approval. | Monetization can undermine trust or violate MVP no-premium/no-paywall decisions. | Experiments do not reduce trust; conversion or willingness-to-pay evidence exists; MVP exclusions are not violated. | `docs/roadmap/ROADMAP.md`; `docs/product/MONETIZATION_PLAN.md`; `docs/product/PRODUCT_DECISIONS.md` | Medium | Review soon |
| `product-roadmap-019` | Scale beyond Rzeszow and advanced ranking | Expand cities, partnerships, official data integrations, ML ranking, promotions, dietary filters, delivery-aware results, or AI assistant only after MVP validation. | Product owner; Architecture review board; Business owner | Future Epic / Phase 5 | Future candidate | Phase 5 Scale | later | Enables growth once market launch playbook and data quality metrics are stable. | MVP validation, data partnerships, operations capacity, architecture decisions. | Premature scale expands data, compliance, moderation, and model-risk burden. | Market launch playbook exists; data quality metrics are stable; future capabilities have separate approval. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md` | Medium | Review soon |
| `product-roadmap-020` | MVP-excluded expansion items | Keep ordering, checkout, payments, production scraping, full auth, delivery tracking, nutrition/macros, social features, maps/distance display, backend/API/database, premium/paywalls, and AI chat as main UI out of MVP unless later approved. | Product owner; Operations owner; Architecture review board | Future scope control | Must not do in MVP | MVP boundary | blocked | Protects the budget-first MVP from uncontrolled scope expansion. | Approved Product decision before any exception. | These items can add security, privacy, release, and operational risk. | Any exception has a sourced Product decision, impact analysis, tests, and cross-domain updates. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md`; `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | High | Current |

## Now

- `product-roadmap-001`: Phase 0 planning and validation setup.
- `product-roadmap-002`: MVP prototype local loop.
- `product-roadmap-003`: First controlled user testing.
- `product-roadmap-004`: Manual feedback and test-results package.
- `product-roadmap-005`: Web manual smoke record.

## Next

- `product-roadmap-007`: UX and copy fixes from controlled testing.
- `product-roadmap-008`: Automated web E2E smoke.
- `product-roadmap-009`: Seed data improvement from feedback.
- `product-roadmap-010`: Local persistence for last budget or preferences.
- `product-roadmap-011`: Typed client state and form validation boundary.

## Later

- `product-roadmap-012`: Provider abstraction for future place data.
- `product-roadmap-013`: Private beta data quality and review queue.
- `product-roadmap-014`: In-app recommendation feedback.
- `product-roadmap-017`: Restaurant claim interest or waitlist.
- `product-roadmap-018`: Monetization experiments.
- `product-roadmap-019`: Scale beyond Rzeszow and advanced ranking.

## Blocked

| ID | Blocker | Source | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| `product-roadmap-006` | Native smoke evidence is not recorded. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| `product-roadmap-015` | Analytics requires privacy and Product requirements before implementation. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md`; `docs/product/PRD.md` | Medium | Review soon |
| `product-roadmap-016` | Public MVP requires native smoke, feedback handling, data freshness, compliance, and release evidence. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| `product-roadmap-020` | MVP-excluded items require later approved Product decisions before implementation. | `docs/product/PRODUCT_DECISIONS.md`; `docs/product/MVP_SCOPE.md` | High | Current |

## Deprecated

No deprecated roadmap items were found. MVP-excluded work is classified as `blocked`, `later`, or out of scope rather than deprecated.

## Roadmap Gap Report

| Gap | Impact | Source evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Exact dates and timeline commitments are missing. | Roadmap must use now/next/later/blocked/later rather than dates. | `docs/roadmap/ROADMAP.md` | High | Current |
| Named owners are missing. | Roadmap assigns owner roles, not people. | Source inspection; `.ai/brain/domains/domain_registry.yaml` | High | Current |
| Numeric success thresholds are missing. | Product cannot claim measured success, only metric signals. | `docs/product/PRD.md`; `.ai/brain/domains/product/index.md` | High | Current |
| Controlled user-test results are missing. | Backlog candidates and usefulness claims remain unvalidated. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/testing/USER_TESTING_PLAN.md` | High | Current |
| Native iOS/Android smoke evidence is missing. | Mobile testing and public readiness remain blocked. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | High | Current |
| Public data reliability stance is missing. | Public testing and broader launch cannot be approved from current handcrafted data. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/roadmap/ROADMAP.md` | High | Current |
| Analytics requirements and privacy stance are missing. | Analytics dashboard remains blocked. | `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |
| Manual location behavior is unclear. | Roadmap mentions manual location validation, while approved MVP decisions keep Rzeszow as the fixed first market. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_DECISIONS.md` | Medium | Review soon |

## Priority Inconsistency Report

| Issue | Handling | Source evidence | Confidence | Freshness |
| --- | --- | --- | --- | --- |
| Phase 1 roadmap says users can search iOS, Android, and Web, but checkpoint evidence says iOS/Android smoke is unrecorded. | Keep current status as web-controlled ready and native/public readiness blocked until smoke evidence exists. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_CHECKPOINT_3.md` | High | Current |
| Phase 1 next steps mention feedback capture UI, while checkpoint/backlog sources recommend manual feedback before in-app feedback. | Treat in-app feedback as later until manual patterns justify it. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | High | Current |
| Phase 1 next steps mention provider abstraction, while Product decisions and MVP scope exclude real external data/API activation. | Treat provider abstraction as later technical preparation only; no real API calls or secrets in MVP. | `docs/roadmap/ROADMAP.md`; `docs/product/MVP_SCOPE.md`; `docs/product/PRODUCT_DECISIONS.md` | High | Current |
| Roadmap mentions manual location validation, while MVP decisions keep Rzeszow as the first controlled market. | Do not implement manual location expansion without an approved Product decision. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_DECISIONS.md`; `src/screens/` | Medium | Review soon |
| Phase 2 roadmap includes analytics dashboard, while checkpoint/backlog sources require privacy and Product approval before analytics. | Keep analytics blocked until requirements and privacy stance exist. | `docs/roadmap/ROADMAP.md`; `docs/product/PRODUCT_CHECKPOINT_3.md`; `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |

## Agent Usage Notes

- Do not infer dates from roadmap phase ordering.
- Treat `docs/roadmap/ROADMAP.md` as advisory unless an approved Product decision or shipped implementation confirms the claim.
- Treat `now` items as current baseline or immediate controlled-testing work, not proof of measured user success.
- Treat `next` items as candidates that still need source evidence, approval, or test results before implementation.
- Treat `later` and `blocked` items as forbidden for feature implementation unless a later approved source explicitly promotes them.
