#!/usr/bin/env node
/* global console, process */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

function fail(message) {
  console.error(`check-autonomy-activation-profile: ${message}`);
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

const activationProfile = ".ai/brain/agent_harness/autonomy/epic6_project_wide_autonomy_activation_profile.md";
const laneProfile = ".ai/brain/agent_harness/autonomy/epic6_capability_lane_approval_profile.md";
const agents = "AGENTS.md";
const codexAdapter = ".ai/brain/adapters/codex.md";
const buildPolicy = ".ai/brain/governance/build-loop-subagent-policy.md";
const packageJson = "package.json";

for (const file of [activationProfile, laneProfile, agents, codexAdapter, buildPolicy, packageJson]) {
  if (!(await exists(file))) fail(`missing required file: ${file}`);
}

requireTerms(await readText(activationProfile), activationProfile, [
  "Default Project-Wide Mode",
  "Capability lanes",
  "L6-L7",
  "Rollback And Disable",
  "npm run brain:autonomy:preflight",
]);

requireTerms(await readText(agents), agents, [
  "Project-wide autonomous subagent workflow",
  "Delegation Decision Record",
  "capability lanes",
]);

requireTerms(await readText(codexAdapter), codexAdapter, [
  "Epic 6 D2P Requirement",
  "Capability lanes",
]);

requireTerms(await readText(buildPolicy), buildPolicy, [
  "restricted-capability-lane",
  "Capability lanes used, blocked, or deferred",
]);

const packageData = JSON.parse(await readText(packageJson));
for (const script of [
  "brain:d2p:validate",
  "brain:autonomy:preflight",
  "brain:subagents:check",
  "brain:capabilities:check",
]) {
  if (!packageData.scripts?.[script]) fail(`package.json missing script: ${script}`);
}

console.log("check-autonomy-activation-profile: PASS");
