# Knowledge Domain Registry

Metadata:

| Field | Value |
| --- | --- |
| id | `ai-brain-domain-registry` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `active` |
| authority | Registers AI Brain Layer 2 Knowledge Domains, owners, scope, dependencies, and validation status. |
| domain | Knowledge domains |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

| Domain | Owner role | Owns | Does not own | Primary dependencies | Status |
| --- | --- | --- | --- | --- | --- |
| Product | Product owner | Product scope, user problem, MVP boundaries, backlog intake rules. | UI implementation, architecture, revenue commitments. | UX, Business, Development, Testing. | `active` |
| UX | UX researcher | User flows, research plans, usability evidence, accessibility observations. | Product scope approval, visual design system, code ownership. | Product, Design, Testing, Development. | `active` |
| Design | Design system owner | Visual principles, UI primitive guidance, accessibility/design gaps. | Product decisions, app routing, business model. | UX, Product, Development, Testing. | `needs-review` |
| Architecture | Architecture review board | Stack, ADRs, current-vs-future architecture, technical constraints. | Sprint product priorities, visual design, business metrics. | Product, Development, Operations, Testing. | `active` |
| Development | Engineering lead | Code map, module ownership, implementation workflow, local tooling. | Product approvals, release decisions, research conclusions. | Architecture, Product, Testing, Operations. | `active` |
| Testing | Quality lead | Validation commands, test strategy, smoke checks, evidence expectations. | Product acceptance decisions, production release approval. | Product, UX, Development, Operations. | `active` |
| Operations | Operations owner | CI, release gates, automation policy, security preflight, runbooks. | Feature implementation, business strategy, design decisions. | Testing, Development, Architecture, Business. | `active` |
| Business | Business owner | Monetization stance, market assumptions, success metrics, commercial unknowns. | MVP feature scope without product approval, implementation details. | Product, Operations, UX, Architecture. | `needs-review` |

## Registry Rules

- Every domain must keep source maps, validation rules, freshness rules, dependencies, and open questions current.
- A domain can summarize another domain but cannot override it.
- Cross-domain changes must inspect `CROSS_DOMAIN_DEPENDENCIES.md` and the affected domain `dependencies.md` files.
