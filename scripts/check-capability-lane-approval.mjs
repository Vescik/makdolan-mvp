#!/usr/bin/env node
/* global console, process */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const LANES = [
  "MCP connector",
  "External API",
  "Database",
  "Retrieval/embeddings/vector DB",
  "Secrets broker",
  "Multi-repo",
  "PR/update",
  "Deployment/release",
];

function fail(message) {
  console.error(`check-capability-lane-approval: ${message}`);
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

const laneProfile = ".ai/brain/agent_harness/autonomy/epic6_capability_lane_approval_profile.md";
const stopMatrix = ".ai/brain/agent_harness/autonomy/epic6_capability_stop_condition_matrix.md";
const auditPackets = ".ai/brain/agent_harness/autonomy/epic6_capability_audit_packets.md";
const schemaPath = ".ai/brain/agent_harness/autonomy/delegation_decision_record.schema.json";

for (const file of [laneProfile, stopMatrix, auditPackets, schemaPath]) {
  if (!(await exists(file))) fail(`missing required file: ${file}`);
}

const laneText = await readText(laneProfile);
for (const lane of LANES) requireTerms(laneText, laneProfile, [lane]);
requireTerms(laneText, laneProfile, [
  "Connector availability is not permission",
  "Read access never implies write access",
  "Capability Lane Approval Record",
]);

const stopText = await readText(stopMatrix);
for (const term of [
  "Missing Delegation Decision Record capability-lane entry",
  "Write, migration, destructive query, or broad dump",
  "Secret value appears in logs",
  "Final release certificate or release-owner approval is missing",
]) {
  requireTerms(stopText, stopMatrix, [term]);
}

const auditText = await readText(auditPackets);
requireTerms(auditText, auditPackets, [
  "Connector Audit Packet",
  "Database Access Audit Packet",
  "Secret Broker Access Record",
  "Release Autonomy Profile Packet",
]);

const schema = JSON.parse(await readText(schemaPath));
const laneEnum = schema.$defs?.capability_lane_record?.properties?.lane?.enum || [];
for (const lane of [
  "mcp-connector",
  "external-api",
  "database",
  "retrieval-embeddings-vector-db",
  "secrets-broker",
  "multi-repo",
  "pr-update",
  "deployment-release",
]) {
  if (!laneEnum.includes(lane)) fail(`${schemaPath} lane enum missing ${lane}`);
}

console.log("check-capability-lane-approval: PASS");
