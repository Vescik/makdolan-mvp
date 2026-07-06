# Epic 6 Risk Register

Track active Epic 6 autonomy risks here. Keep resolved risks for traceability.

## Risk Matrix

| ID | Risk | Severity | Impact | Mitigation | Status |
| --- | --- | --- | --- | --- | --- |
| `E6-RISK-001` | Aggressive autonomy expands into unbounded autonomy. | `Critical` | Unauthorized execution, unsafe writes, or uncontrolled agent behavior. | Authority levels, max depth/count limits, stop conditions, Checker gates, and human approval for high-risk actions. | `open` |
| `E6-RISK-002` | Recursive subagent creation exceeds intended bounds. | `Critical` | Accountability loss, budget overrun, hidden scope expansion. | Max depth `2`, max total agents `12`, parent permission inheritance, audit chain, and stop on missing approval. | `open` |
| `E6-RISK-003` | Developer or Creator agents mutate files before approval. | `Critical` | Source corruption, unreviewed design/assets/docs, missing tests. | Proposal-first default; local writes require `L4` approval, exact file scope, rollback, and Checker review. | `open` |
| `E6-RISK-004` | MCP/API/remote service connector leaks data or uses unapproved network. | `Critical` | Sensitive data exposure, external dependency risk, cost/rate failures. | Connector policy, data exposure review, network approval, audit, timeout, budget, and expiration. | `open` |
| `E6-RISK-005` | Embeddings/vector DB index secrets, private data, or stale source authority. | `Critical` | Secret exposure, privacy violation, misleading retrieval output. | Indexing allowlist/denylist, data classification, retention/deletion policy, freshness model, and secret scan. | `open` |
| `E6-RISK-006` | Secret broker exposes raw secret values. | `Critical` | Credential compromise. | Broker-only access, redaction, least privilege, no raw logging, audit, revocation, and incident path. | `open` |
| `E6-RISK-007` | Knowledge update loop records weak, stale, or sensitive memory. | `High` | Future agents rely on inaccurate or sensitive context. | Memory integrity model, source evidence, review, supersession, no raw transcripts, no secrets/private data. | `open` |
| `E6-RISK-008` | Multi-repo orchestration writes outside the approved repository set. | `High` | Cross-repo corruption or policy bypass. | Repository allowlist, per-repo owner, write-scope approval, audit trail, and no unapproved remote writes. | `open` |
| `E6-RISK-009` | Enterprise workflow infrastructure changes CI/CD without release-sensitive approval. | `Critical` | Broken branch protection or unsafe automation. | Workflow governance approval, review, rollback, and release-sensitive validation before edits. | `open` |
| `E6-RISK-010` | Autonomous SDLC loop self-authorizes higher authority. | `Critical` | Bypasses human approval and review gates. | Loop cannot increase authority; must stop and request approval for higher level. | `open` |
| `E6-RISK-011` | Deployment readiness is confused with deployment/release execution. | `Critical` | Premature release, protected-branch merge, or GitHub Release creation. | Release execution remains `L7`; requires final certification and explicit release approval. | `open` |
| `E6-RISK-012` | Audit logs include secrets or unnecessary raw transcripts. | `High` | Sensitive data exposure and noisy artifacts. | Audit schema excludes raw secrets/transcripts; generated text health scan required. | `open` |
| `E6-RISK-013` | Existing Epic 5 stop conditions are weakened instead of converted into gates. | `High` | Guardrails regress during aggressive implementation. | Reuse Epic 5 stop conditions as Epic 6 authority gates and denial checks. | `open` |
| `E6-RISK-014` | Publication occurs without Phase 01 certificate. | `High` | Violates epic branch policy. | Create local phase certificate and run checker before push/PR. | `open` |

## Risk Status Values

| Status | Meaning |
| --- | --- |
| `open` | Risk is active and needs monitoring. |
| `mitigated` | Mitigation is in place, but the risk remains worth tracking. |
| `accepted` | Risk is understood and accepted by the owner. |
| `resolved` | Risk no longer applies. |
| `transferred` | Risk is tracked elsewhere with an owner. |

## Review Cadence

| Field | Value |
| --- | --- |
| Review cadence | `Every phase certification and Checker gate` |
| Last reviewed | `2026-07-06` |
| Next review | `2026-08-06` |
| Owner | `AI Brain Maintainers` |

## Notes

- Epic 6 intentionally promotes high-risk autonomy capabilities into scope, so risk handling must be explicit rather than defer-only.
- Any production/native release execution, protected-branch merge, destructive action, or unrestricted secret access remains approval-gated.
- Update this register before local phase certification.
