#!/usr/bin/env node
/* global Buffer, console, process */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const TOOL_STATUS = "ai_brain_integration_status";
const TOOL_VALIDATE = "ai_brain_validate_integrations";

const REQUIRED_FILES = [
  ".ai/brain/integrations/epic6_mcp_gateway.md",
  ".ai/brain/integrations/epic6_external_api_gateway.md",
  ".ai/brain/integrations/epic6_remote_service_policy.md",
  ".ai/brain/integrations/epic6_tool_permission_manifest.md",
  ".ai/brain/integrations/epic6_mcp_authorization_model.md",
  ".ai/brain/integrations/epic6_connector_registry.md",
  ".ai/brain/integrations/epic6_tool_call_audit_log_model.md",
  ".ai/brain/integrations/epic6_remote_result_validation_policy.md",
  ".ai/brain/integrations/mcp/local-ai-brain-mcp-server.mjs",
  ".ai/brain/integrations/db/local-ai-brain-db.mjs",
  ".ai/brain/integrations/db/local-ai-brain-db.json",
  ".ai/brain/integrations/manifests/local-ai-brain-mcp-connector.json",
  ".ai/brain/integrations/manifests/local-ai-brain-db-connector.json",
  ".ai/brain/integrations/manifests/local-ai-brain-tool-permissions.json",
];

const tools = [
  {
    name: TOOL_STATUS,
    description: "Return local AI Brain integration scaffold status. No network, secrets, or remote calls.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {},
    },
  },
  {
    name: TOOL_VALIDATE,
    description: "Validate local AI Brain MCP/API/DB scaffold files. No network, secrets, or remote calls.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {},
    },
  },
];

function toContent(payload) {
  return [{ type: "text", text: JSON.stringify(payload, null, 2) }];
}

async function fileStatus(relativePath) {
  try {
    const info = await stat(path.join(root, relativePath));
    return { path: relativePath, exists: true, bytes: info.size };
  } catch (error) {
    if (error && error.code === "ENOENT") {
      return { path: relativePath, exists: false, bytes: 0 };
    }
    throw error;
  }
}

async function integrationStatus() {
  const files = await Promise.all(REQUIRED_FILES.map((file) => fileStatus(file)));
  return {
    scaffold: "local-ai-brain-mcp",
    live_external_services: false,
    network_required: false,
    secrets_required: false,
    token_passthrough: "forbidden",
    remote_writes: "not_supported",
    missing_files: files.filter((file) => !file.exists).map((file) => file.path),
    files,
  };
}

async function validateIntegrations() {
  const status = await integrationStatus();
  const manifestPaths = [
    ".ai/brain/integrations/manifests/local-ai-brain-mcp-connector.json",
    ".ai/brain/integrations/manifests/local-ai-brain-db-connector.json",
    ".ai/brain/integrations/manifests/local-ai-brain-tool-permissions.json",
    ".ai/brain/integrations/db/local-ai-brain-db.json",
  ];
  const parsed = [];
  for (const manifestPath of manifestPaths) {
    const text = await readFile(path.join(root, manifestPath), "utf8");
    parsed.push({ path: manifestPath, keys: Object.keys(JSON.parse(text)) });
  }
  return {
    result: status.missing_files.length === 0 ? "PASS" : "FAIL",
    missing_files: status.missing_files,
    parsed_manifests: parsed,
    safety: {
      no_network_call_performed: true,
      no_secret_access_performed: true,
      no_remote_service_call_performed: true,
      no_database_write_performed: true,
    },
  };
}

async function handleRequest(message) {
  if (message.method === "initialize") {
    return {
      jsonrpc: "2.0",
      id: message.id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: {
          name: "makdolan-local-ai-brain",
          version: "0.1.0",
        },
      },
    };
  }

  if (message.method === "tools/list") {
    return { jsonrpc: "2.0", id: message.id, result: { tools } };
  }

  if (message.method === "tools/call") {
    const name = message.params?.name;
    if (name === TOOL_STATUS) {
      return { jsonrpc: "2.0", id: message.id, result: { content: toContent(await integrationStatus()) } };
    }
    if (name === TOOL_VALIDATE) {
      return { jsonrpc: "2.0", id: message.id, result: { content: toContent(await validateIntegrations()) } };
    }
    return {
      jsonrpc: "2.0",
      id: message.id,
      error: { code: -32601, message: `Unknown tool: ${name}` },
    };
  }

  if (message.id === undefined) return null;
  return {
    jsonrpc: "2.0",
    id: message.id,
    error: { code: -32601, message: `Unknown method: ${message.method}` },
  };
}

function writeFrame(payload) {
  const body = JSON.stringify(payload);
  process.stdout.write(`Content-Length: ${Buffer.byteLength(body, "utf8")}\r\n\r\n${body}`);
}

async function selfTest() {
  const validation = await validateIntegrations();
  if (validation.result !== "PASS") {
    console.error(JSON.stringify(validation, null, 2));
    process.exit(1);
  }
  console.log("local-ai-brain-mcp-server: PASS");
}

async function main() {
  if (process.argv.includes("--self-test")) {
    await selfTest();
    return;
  }

  let buffer = Buffer.alloc(0);
  process.stdin.on("data", async (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    while (true) {
      const headerEnd = buffer.indexOf("\r\n\r\n");
      if (headerEnd === -1) return;
      const header = buffer.subarray(0, headerEnd).toString("utf8");
      const match = /Content-Length:\s*(\d+)/i.exec(header);
      if (!match) {
        buffer = buffer.subarray(headerEnd + 4);
        continue;
      }
      const length = Number.parseInt(match[1], 10);
      const bodyStart = headerEnd + 4;
      const bodyEnd = bodyStart + length;
      if (buffer.length < bodyEnd) return;
      const body = buffer.subarray(bodyStart, bodyEnd).toString("utf8");
      buffer = buffer.subarray(bodyEnd);
      const response = await handleRequest(JSON.parse(body));
      if (response) writeFrame(response);
    }
  });
}

await main();
