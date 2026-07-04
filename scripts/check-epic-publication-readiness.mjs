#!/usr/bin/env node
/* global console, process */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

function usage() {
  console.log(`Usage:
  node scripts/check-epic-publication-readiness.mjs --epic-id <id> --phase <N|NN|N-S|NN-S|phase-NN|phase-NN-S> [options]

Options:
  --branch <branch>             Epic branch to check. Defaults to current branch.
  --require-remote-branch       Require origin/<branch> to exist before PR/release work.
  --require-openai-env          Require OPENAI_API_KEY to be present in this process.
  --help                        Show this help.

This script does not push, open PRs, merge, create releases, or bypass branch protection.`);
}

function fail(message) {
  console.error(`check-epic-publication-readiness: ${message}`);
  process.exit(1);
}

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    cwd: root,
    encoding: "utf8",
    shell: false,
    ...options,
  });
}

function requireSuccess(command, args, message) {
  const result = run(command, args);
  if (result.status !== 0) {
    const detail = [result.stderr, result.stdout].filter(Boolean).join("\n").trim();
    fail(`${message}${detail ? `\n${detail}` : ""}`);
  }
  return result.stdout.trim();
}

function parseArgs(argv) {
  const parsed = {
    epicId: "",
    phase: "",
    branch: "",
    requireRemoteBranch: false,
    requireOpenAiEnv: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = () => {
      index += 1;
      if (index >= argv.length || argv[index].startsWith("--")) {
        fail(`${arg} requires a value.`);
      }
      return argv[index];
    };

    if (arg === "--help" || arg === "-h") {
      usage();
      process.exit(0);
    } else if (arg === "--epic-id") {
      parsed.epicId = next();
    } else if (arg === "--phase") {
      parsed.phase = next();
    } else if (arg === "--branch") {
      parsed.branch = next();
    } else if (arg === "--require-remote-branch") {
      parsed.requireRemoteBranch = true;
    } else if (arg === "--require-openai-env") {
      parsed.requireOpenAiEnv = true;
    } else {
      fail(`unknown argument: ${arg}`);
    }
  }

  return parsed;
}

const args = parseArgs(process.argv.slice(2));

if (!args.epicId || !/^[a-z0-9][a-z0-9-]*$/.test(args.epicId)) {
  fail("--epic-id is required and must use lowercase letters, numbers, and hyphens.");
}

if (!args.phase) {
  fail("--phase is required.");
}

const currentBranch = requireSuccess("git", ["branch", "--show-current"], "Unable to read current branch.");
const branch = args.branch || currentBranch;

if (!branch) {
  fail("current branch is detached; pass --branch explicitly if this is intentional.");
}

if (!branch.startsWith("epic/")) {
  fail(`publication preflight requires an epic/* branch. Found ${branch}.`);
}

if (branch !== currentBranch) {
  fail(`checked branch must be current branch. Current=${currentBranch || "detached"} requested=${branch}.`);
}

requireSuccess(
  "bash",
  ["scripts/check-phase-certificate.sh", args.epicId, args.phase],
  "Local phase certificate check failed.",
);

if (args.requireRemoteBranch) {
  const remote = run("git", ["ls-remote", "--exit-code", "--heads", "origin", branch]);
  if (remote.status !== 0) {
    fail(
      `origin/${branch} does not exist. Publish the certified branch before opening or updating the PR.\n` +
        `Recommended command after certificate PASS: git push -u origin ${branch}`,
    );
  }
}

if (args.requireOpenAiEnv && !process.env.OPENAI_API_KEY) {
  fail("OPENAI_API_KEY is required for Codex-backed PR or final certification gates.");
}

console.log("check-epic-publication-readiness: PASS");
console.log(`epic_id=${args.epicId}`);
console.log(`phase=${args.phase}`);
console.log(`branch=${branch}`);
console.log(`remote_branch_required=${args.requireRemoteBranch}`);
console.log(`openai_env_required=${args.requireOpenAiEnv}`);
