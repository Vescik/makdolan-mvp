#!/usr/bin/env node
/* global console, process */
import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dbPath = ".ai/brain/integrations/db/local-ai-brain-db.json";
const allowedTables = new Set([
  "connector_approvals",
  "tool_permission_bindings",
  "tool_call_audits",
  "remote_result_validations",
]);

function usage() {
  console.log(`Usage:
  node .ai/brain/integrations/db/local-ai-brain-db.mjs validate
  node .ai/brain/integrations/db/local-ai-brain-db.mjs status
  node .ai/brain/integrations/db/local-ai-brain-db.mjs list <table>

This local DB scaffold is read-only. It performs no network calls, reads no secrets, and writes no records.`);
}

function fail(message) {
  console.error(`local-ai-brain-db: ${message}`);
  process.exit(1);
}

async function loadDb() {
  return JSON.parse(await readFile(path.join(root, dbPath), "utf8"));
}

function validateDb(db) {
  if (db.database_id !== "local-ai-brain-db") fail("database_id must be local-ai-brain-db.");
  if (db.network_required !== false) fail("network_required must be false.");
  if (db.secrets_required !== false) fail("secrets_required must be false.");
  if (db.token_passthrough !== "forbidden") fail("token_passthrough must be forbidden.");
  if (!db.tables || typeof db.tables !== "object") fail("tables object is required.");
  for (const table of allowedTables) {
    if (!Array.isArray(db.tables[table])) fail(`missing table array: ${table}`);
  }
}

const [command, table] = process.argv.slice(2);

if (!command || command === "--help" || command === "-h") {
  usage();
  process.exit(command ? 0 : 1);
}

const db = await loadDb();
validateDb(db);

if (command === "validate") {
  console.log("local-ai-brain-db: PASS");
} else if (command === "status") {
  console.log(JSON.stringify({
    database_id: db.database_id,
    status: db.status,
    network_required: db.network_required,
    secrets_required: db.secrets_required,
    token_passthrough: db.token_passthrough,
    tables: Object.fromEntries(Object.entries(db.tables).map(([name, rows]) => [name, rows.length])),
  }, null, 2));
} else if (command === "list") {
  if (!allowedTables.has(table)) fail(`unknown table: ${table}`);
  console.log(JSON.stringify(db.tables[table], null, 2));
} else {
  fail(`unknown command: ${command}`);
}
