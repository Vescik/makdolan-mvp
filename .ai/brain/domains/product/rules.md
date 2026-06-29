# Product Rules

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-rules` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Defines product-domain rules and stop conditions for agents. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Rule | Source | Confidence | Freshness |
| --- | --- | --- | --- |
| Do not expand MVP beyond budget-first recommendations without approved product decision. | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/MVP_SCOPE.md` | High | Current |
| Do not expose internal scoring, source URLs, confidence, or freshness metadata on MVP result cards. | `docs/product/MVP_SCOPE.md`, `docs/data/SCORING_MODEL.md` | High | Current |
| Treat `SPRINT_3_BACKLOG_CANDIDATES.md` as candidate intake, not committed scope. | `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | Medium | Review soon |
| Mark unknown product facts as `TBD`. | `.ai/brain/domains/DOMAIN_SCHEMA.md` | High | Current |

## Stop Conditions

Stop before adding checkout, payments, full auth, delivery, production scraping, subscriptions, restaurant owner tools, or AI chat as the main UI.
