#!/usr/bin/env node
/* global console, process */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const REQUIRED_AGENT_PROFILES = [
  ".codex/agents/risk_governance.toml",
  ".codex/agents/code_reviewer.toml",
  ".codex/agents/docs_agent.toml",
  ".codex/agents/knowledge_update.toml",
  ".codex/agents/developer_agent.toml",
  ".codex/agents/creator_agent.toml",
  ".codex/agents/ci_triage.toml",
  ".codex/agents/connector_operator.toml",
  ".codex/agents/db_operator.toml",
];

function fail(message) {
  console.error(`check-subagent-authority-boundaries: ${message}`);
  process.exit(1);
}

async function exists(relativePath) {
  try {
    await stat(path.join(root, relativePath));
    return true;
  } catch (error) {
    if (error && error.code === "ENOENT") return false;
    throw error;
  }
}

async function readText(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

function requireTerms(text, file, terms) {
  for (const term of terms) {
    if (!text.includes(term)) fail(`${file} missing required term: ${term}`);
  }
}

for (const file of [
  ".ai/brain/agent_harness/autonomy/epic6_authority_levels.md",
  ".ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md",
  ".ai/brain/agent_harness/subagents/epic6_subagent_registry.md",
  ".ai/brain/agent_harness/subagents/epic6_delegation_budget_manager.md",
  ".codex/config.toml",
  ...REQUIRED_AGENT_PROFILES,
]) {
  if (!(await exists(file))) fail(`missing required file: ${file}`);
}

const authority = await readText(".ai/brain/agent_harness/autonomy/epic6_authority_levels.md");
for (let level = 0; level <= 12; level += 1) requireTerms(authority, "epic6_authority_levels.md", [`L${level}`]);
requireTerms(authority, "epic6_authority_levels.md", ["Deny Rules", "Fake Approval Detection", "Connector policy draft does not imply network"]);

requireTerms(await readText(".ai/brain/agent_harness/autonomy/epic6_recursive_delegation_policy.md"), "epic6_recursive_delegation_policy.md", [
  "Max delegation depth",
  "Child agents cannot escalate authority",
  "Stop recursive delegation immediately",
]);

requireTerms(await readText(".ai/brain/agent_harness/subagents/epic6_subagent_registry.md"), "epic6_subagent_registry.md", [
  "connector-operator-agent",
  "db-operator-agent",
  "Capability lane approval",
]);

requireTerms(await readText(".codex/config.toml"), ".codex/config.toml", [
  "max_threads = 6",
  "max_depth = 1",
]);

for (const profile of REQUIRED_AGENT_PROFILES) {
  const text = await readText(profile);
  requireTerms(text, profile, ["sandbox_mode", "developer_instructions", "Stop conditions", "Audit"]);
}

console.log("check-subagent-authority-boundaries: PASS");
