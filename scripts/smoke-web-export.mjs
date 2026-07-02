#!/usr/bin/env node
/* global console, process */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

const requiredRoutes = [
  ["app/index.tsx", "HomeBudgetScreen"],
  ["app/preferences.tsx", "PreferencesScreen"],
  ["app/results.tsx", "RecommendationResultsScreen"],
  ["app/recommendations/[id].tsx", "RecommendationDetailsScreen"],
  ["app/profile/preferences.tsx", "ProfilePreferencesScreen"],
];

function fail(message) {
  console.error(`[web-export-smoke] FAIL: ${message}`);
  process.exitCode = 1;
}

function pass(message) {
  console.log(`[web-export-smoke] PASS: ${message}`);
}

function readRequired(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath)) {
    fail(`missing ${relativePath}`);
    return "";
  }

  const stat = fs.statSync(absolutePath);
  if (!stat.isFile() || stat.size === 0) {
    fail(`${relativePath} is empty or not a file`);
    return "";
  }

  return fs.readFileSync(absolutePath, "utf8");
}

function checkDistFile(relativePath, label) {
  const absolutePath = path.join(dist, relativePath);
  if (!fs.existsSync(absolutePath)) {
    fail(`missing exported ${label}: dist/${relativePath}`);
    return;
  }

  const stat = fs.statSync(absolutePath);
  if (!stat.isFile() || stat.size === 0) {
    fail(`exported ${label} is empty or not a file: dist/${relativePath}`);
    return;
  }

  pass(`exported ${label} exists: dist/${relativePath}`);
}

if (!fs.existsSync(dist)) {
  fail("dist/ is missing; run npm run build:web first");
} else {
  pass("dist/ exists");
}

const indexHtml = readRequired("dist/index.html");

if (!indexHtml.includes("<title>Makdolan</title>")) {
  fail("dist/index.html does not contain the Makdolan title");
} else {
  pass("index.html contains Makdolan title");
}

if (!indexHtml.includes('<div id="root"></div>')) {
  fail("dist/index.html does not contain the Expo root element");
} else {
  pass("index.html contains Expo root element");
}

const assetPaths = new Set();
for (const pattern of [/src="([^"]+)"/g, /href="([^"]+)"/g]) {
  for (const match of indexHtml.matchAll(pattern)) {
    const asset = match[1];
    if (asset.startsWith("/") && !asset.startsWith("//")) {
      assetPaths.add(asset.slice(1));
    }
  }
}

if (!assetPaths.has("favicon.ico")) {
  fail("index.html does not reference /favicon.ico");
}

for (const asset of assetPaths) {
  checkDistFile(asset, `referenced asset ${asset}`);
}

const metadata = JSON.parse(readRequired("dist/metadata.json"));
if (metadata.bundler !== "metro") {
  fail(`metadata bundler is ${JSON.stringify(metadata.bundler)}, expected "metro"`);
} else {
  pass("metadata records Metro bundler");
}

for (const [routePath, expectedExport] of requiredRoutes) {
  const routeSource = readRequired(routePath);
  if (!routeSource.includes(expectedExport)) {
    fail(`${routePath} does not reference ${expectedExport}`);
  } else {
    pass(`${routePath} references ${expectedExport}`);
  }
}

if (process.exitCode) {
  console.error("[web-export-smoke] RESULT: FAIL");
  process.exit(process.exitCode);
}

console.log("[web-export-smoke] RESULT: PASS");
