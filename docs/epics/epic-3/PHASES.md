# Epic Phases

Use this file to track phase planning, local certification status, and GitHub PR status.

## Phase Index

| Phase number | Phase name | Goal | Expected files/components | Acceptance criteria | Required tests | Local certificate status | GitHub PR status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `phase-01` | `intelligence-layer-contracts` | Create local source-aware Intelligence Layer contracts without runtime implementation. | `.ai/brain/intelligence/`, AI Brain index, memory, epic workspace | Required contract files exist; schemas preserve source-aware metadata and checker-required context/impact fields; no runtime code is added. | `jq empty`, schema field coverage check, `npm run brain:health`, `npm run brain:index`, `git diff --check`, `bash scripts/diff-gate.sh` | `certified` | `not-opened` |

## Phase Template

### phase-01-intelligence-layer

| Field | Value |
| --- | --- |
| Phase number | `phase-01` |
| Phase name | `intelligence-layer-contracts` |
| Goal | Create stable local contracts for retrieval, ranking policy, context packets, impact reports, validation, and Epic 4 handoff. |
| Owner | `AI Brain maintainers` |
| Status | `implemented-pending-certification` |
| Local certificate path | `certificates/phase-01-certificate.json` |
| GitHub PR URL | `not-opened` |

#### Expected Files Or Components

| Path or component | Expected change | Notes |
| --- | --- | --- |
| `.ai/brain/intelligence/` | Add Phase 01 contracts, schemas, policy docs, examples, validation checklist, and Epic 4 handoff placeholder. | Contract-only; no runtime feature code. |
| `.ai/brain/index/` | Refresh generated index so Intelligence Layer files are discoverable. | Generated artifact. |
| `.ai/brain/memory/implementation-history.md` | Record durable memory for Phase 01. | Memory does not override canonical docs. |
| `docs/epics/epic-3/` | Create and populate active Epic 3 workspace. | Local source of truth for epic state. |

#### Acceptance Criteria

- [x] `.ai/brain/intelligence/README.md` exists.
- [x] `INTELLIGENCE_SCHEMA.md` and `INTELLIGENCE_SCHEMA.yaml` exist.
- [x] Retrieval, context, and impact schemas live under their capability folders.
- [x] Context schema includes objective, intent, relevant domains, source evidence, ranking placeholder, dependencies, contradictions, gaps, open questions, validation requirements, and stop conditions.
- [x] Impact schema includes change target, affected domains, direct and indirect impacts, dependency paths, risks, blockers, gaps, contradictions, validation requirements, and confidence.
- [x] Ranking and dependency reasoning are documented as future policy only.
- [x] Search, packet, and impact examples preserve metadata shape.
- [x] Validation checklist and Epic 4 handoff placeholder exist.
- [x] Phase 02, Phase 03, Phase 04, and Phase 05 future boundaries are stated.
- [x] No retrieval engine, ranking engine, context generator, impact traversal, remote service, embedding, vector DB, MCP, external API, or runtime feature code is implemented.

#### Required Tests

| Command or check | Required? | Expected result | Evidence |
| --- | --- | --- | --- |
| `jq empty .ai/brain/intelligence/retrieval/retrieval_record.schema.json .ai/brain/intelligence/context/context_packet.schema.json .ai/brain/intelligence/impact/impact_report.schema.json` | yes | `PASS` | Required before certificate. |
| Schema field coverage check | yes | `PASS` | Verifies checker-required retrieval/context/impact fields. |
| `npm run brain:health` | yes | `PASS` | Required before certificate. |
| `npm run brain:index` | yes | `PASS` | Required before certificate. |
| `git diff --check` | yes | `PASS` | Required before certificate. |
| `bash scripts/diff-gate.sh` | yes | `PASS` | Required before certificate. |

#### Local Certificate Status

| Field | Value |
| --- | --- |
| Status | `not-certified` |
| Certificate path | `certificates/phase-01-certificate.json` |
| Certified HEAD SHA | `none` |
| Verdict | `not-certified` |
| Certified at | `none` |

#### GitHub PR Status

| Field | Value |
| --- | --- |
| PR URL | `not-opened` |
| CI status | `not-run` |
| Remote Codex review | `not-run` |
| Merge status | `not-ready` |

#### Phase Notes

- Phase 01 was initially drafted before the branch correction; it is now on `epic/epic-3-intelligence-layer`.
- Do not push or open an Epic 3 PR until the local Phase 01 certificate passes for the current HEAD.
