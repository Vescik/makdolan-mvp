# Testing Open Questions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-testing-open-questions` |
| class | `canonical` |
| owner | Quality lead |
| status | `active` |
| authority | Tracks unresolved Testing questions and required review timing. |
| domain | Testing |
| created | 2026-06-29 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

| Question ID | Question | Owner | Source | Status | Review timing | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `TEST-Q001` | What is the release-grade iOS/Android validation path? | Quality lead; Operations owner | `verify-mobile-web.yml`; manual smoke checklist | Open | Before mobile release or public testing. | High | Current |
| `TEST-Q002` | Should browser E2E, component/widget, or screenshot tests be added before broader testing? | Quality lead; Engineering lead; Design system owner | manual smoke checklist; Design component map | Open | Before broad UI changes or broader user testing. | High | Current |
| `TEST-Q003` | What accessibility evidence is required before claiming web, iOS, or Android readiness? | Quality lead; UX researcher | UX accessibility audit | Open | Before accessibility or release-readiness claims. | High | Current |
| `TEST-Q004` | What performance thresholds matter for the local recommendation flow and web build? | Quality lead; Architecture review board | `docs/VERIFY_MATRIX.md`; repo inspection | Open | Before performance claims or larger data sets. | Medium | Review soon |
| `TEST-Q005` | What backend/API contract test strategy will be used if provider, persistence, feedback, or auth work begins? | Quality lead; Architecture review board; Engineering lead | Architecture and Development maps | Deferred | Before backend/API implementation. | High | Current |
| `TEST-Q006` | Where will completed controlled user-test results be stored and linked to coverage/readiness claims? | Quality lead; UX researcher; Business owner | user testing docs; Business domain | Open | Before user-value or market-readiness claims. | Medium | Review soon |
| `TEST-Q007` | What source-level secret scan should be used for app/source changes beyond AI Brain generated-text scanning? | Quality lead; Security owner; Engineering lead | Development rules; security/privacy context | Open | Before security-sensitive app/source changes. | High | Current |
| `TEST-Q008` | Which proposed acceptance-criteria rewrites should Product accept, reject, or supersede? | Product owner; Quality lead | acceptance criteria quality report; Product feature inventory; user stories | Open | Before converting proposed rewrites into tests, Product readiness gates, or implementation scope. | High | Current |
