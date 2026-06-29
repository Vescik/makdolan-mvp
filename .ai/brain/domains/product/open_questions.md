# Product Open Questions

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-product-open-questions` |
| class | `canonical` |
| owner | Product owner |
| status | `active` |
| authority | Tracks unresolved Product facts, missing requirements, and unsupported product claims. |
| domain | Product |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| ID | Question or missing requirement | Why it matters | Owner role | Source | Status | Review timing |
| --- | --- | --- | --- | --- | --- | --- |
| `PQ-001` | What were the first controlled user-test results? | Recommendation usefulness, preference-label comprehension, reason-chip trust, empty-state recovery, and Sprint 3 backlog promotion cannot be claimed. | Product owner | `docs/testing/USER_TESTING_PLAN.md`, `.ai/brain/domains/knowledge_gap_report.md` | `TBD` | After controlled user-test summary exists. |
| `PQ-002` | Which Sprint 3 backlog candidates become committed scope? | Candidate backlog must not be implemented as approved scope without evidence. | Product owner | `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | `TBD` | After first controlled testing review. |
| `PQ-003` | What numeric product success thresholds gate public MVP expansion? | PRD success metrics are target signals but lack pass/fail thresholds. | Product owner | `docs/product/PRD.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | `TBD` | Before public testing. |
| `PQ-004` | Should in-app feedback be implemented, and which feedback labels are approved? | Feedback story exists, but current MVP has no shipped in-app feedback capture. | Product owner, UX researcher | `docs/product/USER_STORIES.md`, `docs/product/PRODUCT_CHECKPOINT_3.md` | `TBD` | After manual feedback patterns are known. |
| `PQ-005` | Is local persistence for last budget/preferences valuable enough to promote? | Persistence is a candidate only and could expand scope before evidence. | Product owner | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/product/SPRINT_3_BACKLOG_CANDIDATES.md` | `TBD` | After controlled user feedback. |
| `PQ-006` | Are native iOS/Android smoke outcomes sufficient for broader testing? | Product readiness across first-class platforms lacks recorded native smoke evidence. | Product owner, Quality lead, Operations owner | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/testing/MANUAL_SMOKE_CHECKLIST.md` | `TBD` | Before mobile or broader testing. |
| `PQ-007` | What data reliability stance is required before public testing? | Mock data is enough for controlled flow testing but not real-market validation. | Product owner, Operations owner, Business owner | `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/data/DATA_STRATEGY.md` | `TBD` | Before public testing. |
| `PQ-008` | Should Product Checkpoint 2/3 advisory recommendations be promoted into approved product decisions? | Advisory recommendations can conflict with scope if treated as approved. | Product owner | `docs/product/PRODUCT_CHECKPOINT_2.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `docs/product/PRODUCT_DECISIONS.md` | `TBD` | During next product decision review. |
| `PQ-009` | Should manual location be removed, disabled, copy-only, or implemented with explicit Rzeszow constraints? | Product sources allow manual/default location, but shipped behavior remains fixed to controlled Rzeszow data. | Product owner, UX researcher, Architecture owner | `docs/product/MVP_SCOPE.md`, `docs/product/PRD.md`, `docs/product/USER_STORIES.md`, `src/screens/HomeBudgetScreen.tsx`, `.ai/brain/domains/product/decisions.md` | `TBD` | Before claiming or implementing manual location behavior. |
| `PQ-010` | Should safe reason chips be added to Product Decision Board v1's approved result-card surface? | Reason chips are shipped and checkpoint-supported, but the strict Product Decision Board v1 card-surface list does not explicitly include them. | Product owner, UX researcher | `docs/product/PRODUCT_DECISIONS.md`, `docs/product/PRODUCT_CHECKPOINT_2.md`, `docs/product/PRODUCT_CHECKPOINT_3.md`, `src/screens/RecommendationResultsScreen.tsx`, `.ai/brain/domains/product/decisions.md` | `TBD` | Before expanding or redesigning recommendation card explanations. |

## Open Question Rule

Future agents must treat every `TBD` here as unresolved. Do not answer these questions by inference from roadmap, checkpoint, backlog, generated summary, or memory files.
