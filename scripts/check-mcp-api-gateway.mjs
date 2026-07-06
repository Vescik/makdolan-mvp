#!/usr/bin/env node
/* global console, process */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const REQUIRED_FILES = [
  ".ai/brain/integrations/epic6_mcp_gateway.md",
  ".ai/brain/integrations/epic6_external_api_gateway.md",
  ".ai/brain/integrations/epic6_remote_service_policy.md",
  ".ai/brain/integrations/epic6_tool_permission_manifest.md",
  ".ai/brain/integrations/epic6_mcp_authorization_model.md",
  ".ai/brain/integrations/epic6_connector_registry.md",
  ".ai/brain/integrations/epic6_tool_call_audit_log_model.md",
  ".ai/brain/integrations/epic6_remote_result_validation_policy.md",
  ".ai/brain/integrations/epic6_local_mcp_db_scaffold.md",
  ".ai/brain/integrations/connector.schema.json",
  ".ai/brain/integrations/mcp_server.schema.json",
  ".ai/brain/integrations/tool_permission.schema.json",
  ".ai/brain/integrations/tool_call_audit.schema.json",
  ".ai/brain/integrations/mcp/local-ai-brain-mcp-server.mjs",
  ".ai/brain/integrations/db/local-ai-brain-db.mjs",
  ".ai/brain/integrations/db/local-ai-brain-db.json",
  ".ai/brain/integrations/manifests/local-ai-brain-mcp-connector.json",
  ".ai/brain/integrations/manifests/local-ai-brain-db-connector.json",
  ".ai/brain/integrations/manifests/local-ai-brain-tool-permissions.json",
];

const REQUIRED_TERMS = {
  ".ai/brain/integrations/epic6_mcp_gateway.md": [
    "MCP Server Registry Model",
    "MCP Client Policy",
    "Raw token passthrough is forbidden",
    "Child agents do not inherit MCP permissions automatically",
    "Dangerous tool calls require explicit approval",
  ],
  ".ai/brain/integrations/epic6_external_api_gateway.md": [
    "External API Connector Policy",
    "Token Handling",
    "Dangerous API Categories",
    "Remote Response Trust Boundary",
  ],
  ".ai/brain/integrations/epic6_remote_service_policy.md": [
    "Remote Service Capability Map",
    "Remote Retrieval Gateway Policy",
    "Confused-Deputy Safeguards",
  ],
  ".ai/brain/integrations/epic6_tool_permission_manifest.md": [
    "Per-Agent Permission Binding",
    "Default: no inheritance",
    "Dangerous Tool Categories",
  ],
  ".ai/brain/integrations/epic6_mcp_authorization_model.md": [
    "No-Token-Passthrough Rule",
    "Token Isolation Policy",
    "Tool-Call Approval Rules",
  ],
  ".ai/brain/integrations/epic6_connector_registry.md": [
    "Connector Fields",
    "Connector Types",
    "Placeholder Registry Entries",
    "Registry entries are not approvals",
  ],
  ".ai/brain/integrations/epic6_tool_call_audit_log_model.md": [
    "Audit Event Fields",
    "Dangerous Tool Call Audit",
    "Audit logs must not include raw tokens",
  ],
  ".ai/brain/integrations/epic6_remote_result_validation_policy.md": [
    "Remote outputs are untrusted",
    "Tool Output Sanitization",
    "Governance Precedence",
  ],
  ".ai/brain/integrations/epic6_local_mcp_db_scaffold.md": [
    "MCP Scaffold",
    "DB Scaffold",
    "Enabled by default | `false`",
    "Write behavior | Not supported by scaffold CLI.",
  ],
};

function fail(message) {
  console.error(`check-mcp-api-gateway: ${message}`);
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

for (const file of REQUIRED_FILES) {
  if (!(await exists(file))) fail(`missing required file: ${file}`);
}

for (const [file, terms] of Object.entries(REQUIRED_TERMS)) {
  const text = await readText(file);
  for (const term of terms) {
    if (!text.includes(term)) fail(`${file} missing required term: ${term}`);
  }
}

for (const schemaFile of REQUIRED_FILES.filter((file) => file.endsWith(".schema.json"))) {
  const schema = JSON.parse(await readText(schemaFile));
  if (!schema.required || !Array.isArray(schema.required)) fail(`${schemaFile} missing required array.`);
  if (!schema.description?.includes("does not authorize")) {
    fail(`${schemaFile} must state that the schema does not authorize live use.`);
  }
}

const connectorSchema = JSON.parse(await readText(".ai/brain/integrations/connector.schema.json"));
for (const connectorType of [
  "mcp-server",
  "external-api",
  "remote-service",
  "remote-retrieval",
  "database",
  "multi-repo",
  "pr-update",
  "deployment-release",
]) {
  if (!connectorSchema.properties.connector_type.enum.includes(connectorType)) {
    fail(`connector.schema.json missing connector type: ${connectorType}`);
  }
}

const mcpManifest = JSON.parse(await readText(".ai/brain/integrations/manifests/local-ai-brain-mcp-connector.json"));
if (mcpManifest.connector_id !== "connector-mcp-local-ai-brain") {
  fail("local MCP connector manifest has unexpected connector_id.");
}
if (mcpManifest.credential_class !== "none" || mcpManifest.network_posture !== "disabled") {
  fail("local MCP connector must require no credentials and disabled network posture.");
}

const dbManifest = JSON.parse(await readText(".ai/brain/integrations/manifests/local-ai-brain-db-connector.json"));
if (dbManifest.connector_id !== "connector-db-local-ai-brain") {
  fail("local DB connector manifest has unexpected connector_id.");
}
if (dbManifest.credential_class !== "none" || dbManifest.network_posture !== "disabled") {
  fail("local DB connector must require no credentials and disabled network posture.");
}

const toolManifest = JSON.parse(await readText(".ai/brain/integrations/manifests/local-ai-brain-tool-permissions.json"));
if (!Array.isArray(toolManifest.permissions) || toolManifest.permissions.length < 2) {
  fail("local tool permission manifest must contain MCP scaffold permissions.");
}

const dbScaffold = JSON.parse(await readText(".ai/brain/integrations/db/local-ai-brain-db.json"));
if (dbScaffold.network_required !== false || dbScaffold.secrets_required !== false) {
  fail("local DB scaffold must not require network or secrets.");
}

const codexConfig = await readText(".codex/config.toml");
if (!codexConfig.includes("[mcp_servers.local_ai_brain]") || !codexConfig.includes("enabled = false")) {
  fail(".codex/config.toml must include disabled local_ai_brain MCP scaffold.");
}

console.log("check-mcp-api-gateway: PASS");
