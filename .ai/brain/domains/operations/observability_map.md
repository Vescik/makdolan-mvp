# Operations Observability Map

Metadata:

| Field | Value |
| --- | --- |
| id | `operations-observability-map` |
| class | `canonical` |
| owner | Operations owner |
| status | `active` |
| authority | Maps logging, monitoring, alerting, health-check, and observability gaps. |
| domain | Operations |
| created | 2026-07-01 |
| last_reviewed | 2026-07-01 |
| review_after | 2026-08-01 |

Machine-readable map: `.ai/brain/domains/operations/observability_map.json`.

| Capability | Status | Evidence | Owner | Source | Confidence | Freshness | Testing implication |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CI logs | Present | GitHub Actions workflows provide job logs for CI, PR review, final certification, release creation, and nightly discovery. | Operations owner | `.github/workflows/*.yml` | High | Current | CI failures are visible but do not replace runtime monitoring. |
| AI Brain generated text secret scan | Present | `npm run brain:health` scans generated text for common secret patterns without reading `.env.local`. | AI Brain maintainers | `package.json`, `.ai/brain/governance/security-preflight.md` | High | Current | Run for generated AI Brain domain artifacts. |
| Application runtime logging policy | Missing/TBD | No runtime logging policy or log aggregation config found. | TBD | Repository inspection | High | Current | Runtime diagnostic readiness cannot be validated. |
| Production monitoring | Missing/TBD | No monitoring provider, uptime check, health endpoint, metrics config, or monitoring workflow found. | TBD | Repository inspection | High | Current | Release readiness must flag monitoring as missing before production. |
| Alerting | Missing/TBD | No alert destination, thresholds, escalation policy, or alert owner found. | TBD | Repository inspection | High | Current | Incident-response drills and alert tests cannot be defined yet. |
| Production health checks | Missing/TBD | No application health endpoint or hosting health check configuration found. | TBD | Repository inspection | High | Current | Smoke and health-check validation remain TBD for production. |

## Observability Gap Rules

- Do not claim production monitoring readiness until a monitoring source exists.
- Do not claim alerting readiness until alert owner, destination, thresholds, and escalation path exist.
- Do not claim production health-check readiness until health endpoint and hosting/provider checks exist.
- CI logs are build/review evidence, not runtime observability.
