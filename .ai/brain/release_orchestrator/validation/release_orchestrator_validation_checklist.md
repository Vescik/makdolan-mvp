# Release Orchestrator Validation Checklist

Metadata:

| Field | Value |
| --- | --- |
| id | `release-orchestrator-validation-checklist` |
| class | `canonical` |
| owner | AI Brain maintainers |
| status | `draft` |
| authority | Defines local validation checks for Release Orchestrator contract changes. |
| domain | AI Brain release orchestration |
| created | 2026-07-04 |
| last_reviewed | 2026-07-04 |
| review_after | 2026-08-04 |

## Required Checks

- [ ] All required directories exist.
- [ ] Core README and schema docs exist.
- [ ] JSON schemas parse.
- [ ] YAML schema parses.
- [ ] Autonomy levels 0 through 7 are defined.
- [ ] Level 3 is marked as first recommended target.
- [ ] Remote action policy exists.
- [ ] Approval profile policy exists.
- [ ] Gate matrix exists.
- [ ] Autonomous release loop and CI repair loop exist.
- [ ] Emergency stop and rollback policies exist.
- [ ] Remote action log and release candidate packet schemas exist.
- [ ] Merge, GitHub Release, and deploy remain disabled unless profile allows them.
- [ ] No release action was performed.
- [ ] No remote/API/MCP/embedding/vector behavior was introduced.
- [ ] Local validation is not overclaimed.

## Commands

```bash
node -e 'const fs=require("fs"); for (const d of [".ai/brain/release_orchestrator/contracts",".ai/brain/release_orchestrator/evidence"]) for (const f of fs.readdirSync(d).filter(n=>n.endsWith(".schema.json"))) JSON.parse(fs.readFileSync(`${d}/${f}`,"utf8")); console.log("release orchestrator schemas parse")'
node -e 'const fs=require("fs"); const Ajv=require("ajv"); const ajv=new Ajv({allErrors:true}); for (const d of [".ai/brain/release_orchestrator/contracts",".ai/brain/release_orchestrator/evidence"]) for (const f of fs.readdirSync(d).filter(n=>n.endsWith(".schema.json"))) ajv.compile(JSON.parse(fs.readFileSync(`${d}/${f}`,"utf8"))); console.log("release orchestrator schemas compile")'
ruby -e 'require "yaml"; YAML.load_file(".ai/brain/release_orchestrator/RELEASE_ORCHESTRATOR_SCHEMA.yaml")'
npm run brain:health
npm run brain:index
git diff --check
```
