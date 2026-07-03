# Search Evolution Backlog

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-search-evolution-backlog` |
| class | `advisory` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Tracks future local search improvement work after Epic 3. |
| domain | AI Brain search evolution |
| created | 2026-07-03 |
| last_reviewed | 2026-07-03 |
| review_after | 2026-08-03 |

## Backlog

| ID | Epic | Item | Rationale | Status |
| --- | --- | --- | --- | --- |
| `SE-001` | Epic 4 | Teach Agent Harness prompts to request `brain:search --json`, `brain:context --json`, and `brain:impact --json` explicitly. | Agents need deterministic local context inputs. | planned |
| `SE-002` | Epic 4 | Add opt-in search feedback logging flag after approval. | Preserve current side-effect-free behavior while enabling local feedback capture. | deferred |
| `SE-003` | Epic 6 | Review search feedback logs and promote accepted synonyms after source inspection. | Avoid adding unverified synonym drift. | deferred |
| `SE-004` | Epic 6 | Add deterministic query rewrite suggestions from `synonym_map.yaml`. | Improve recall without embeddings or remote services. | deferred |
| `SE-005` | Epic 7 | Evaluate vector search only after explicit approval. | Scale work is out of Epic 3 scope. | deferred |
| `SE-006` | Epic 7 | Evaluate MCP or remote retrieval only after explicit approval. | Infrastructure integrations are out of Epic 3 scope. | deferred |
| `SE-007` | Epic 7 | Add enterprise workflow retrieval only after governance approval. | Enterprise workflows require separate risk review. | deferred |

## Current Phase 06 Closure

Phase 06 creates the local artifact structure and records representative signals. It does not change the search runtime, create a feedback daemon, add automations, or implement autonomous SDLC behavior.
