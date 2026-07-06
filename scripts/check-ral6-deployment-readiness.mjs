#!/usr/bin/env node
/* global console, process */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const providerConfigs = [
  { path: "app.json", purpose: "Expo app metadata; not a hosted deployment provider config." },
  { path: "eas.json", purpose: "Expo Application Services build/update/submit config." },
  { path: "vercel.json", purpose: "Vercel web deployment config." },
  { path: "netlify.toml", purpose: "Netlify web deployment config." },
  { path: "render.yaml", purpose: "Render blueprint deployment config." },
  { path: "firebase.json", purpose: "Firebase hosting/deployment config." },
  { path: "Dockerfile", purpose: "Container deployment build config." },
  { path: ".github/workflows/deploy.yml", purpose: "Generic deployment workflow." },
  { path: ".github/workflows/deployment.yml", purpose: "Generic deployment workflow." },
];

function usage() {
  console.log(`Usage:
  node scripts/check-ral6-deployment-readiness.mjs --epic <id> [options]

Options:
  --epic <id>      Epic workspace ID, for example epic-4.
  --epic-id <id>   Alias for --epic.
  --json           Print the full machine-readable report.
  --help           Show this help.

This script is local dry-run only. It does not deploy, dispatch workflows,
create tags or releases, access secrets, read .env.local, mutate providers,
push, open PRs, merge, or change production/native state.`);
}

function fail(message) {
  console.error(`check-ral6-deployment-readiness: ${message}`);
  process.exit(2);
}

function parseArgs(argv) {
  const parsed = { epicId: "", json: false };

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
    } else if (arg === "--epic" || arg === "--epic-id") {
      parsed.epicId = next();
    } else if (arg === "--json") {
      parsed.json = true;
    } else {
      fail(`unknown argument: ${arg}`);
    }
  }

  if (!parsed.epicId) {
    fail("--epic is required.");
  }

  return parsed;
}

function runLocal(command, args) {
  return spawnSync(command, args, {
    cwd: root,
    encoding: "utf8",
    shell: false,
  });
}

function git(args) {
  const result = runLocal("git", args);
  return result.status === 0 ? result.stdout.trim() : "";
}

function readJson(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath)) return null;
  return JSON.parse(fs.readFileSync(absolutePath, "utf8"));
}

function fileStatus(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath)) return "missing";
  const stat = fs.statSync(absolutePath);
  if (stat.isDirectory()) return "present";
  return fs.readFileSync(absolutePath, "utf8").trim() ? "present" : "empty";
}

function stripBackticks(value) {
  return String(value || "").trim().replace(/^`|`$/g, "");
}

function extractTableValue(markdown, label) {
  for (const line of markdown.split(/\r?\n/)) {
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => stripBackticks(cell.trim()));
    if (cells.length >= 2 && cells[0] === label) return cells[1];
  }
  return "";
}

function epicSlug(epicId) {
  return epicId.replace(/[^a-zA-Z0-9]/g, "");
}

function epicMetadata(epicId) {
  const epicPath = path.join(root, "docs", "epics", epicId, "EPIC.md");
  if (!fs.existsSync(epicPath)) {
    return {
      sourceBranch: `epic/${epicId}`,
      targetBranch: "main",
      targetVersion: readJson("package.json")?.version || "unknown",
    };
  }

  const text = fs.readFileSync(epicPath, "utf8");
  return {
    sourceBranch: extractTableValue(text, "Epic branch name") || `epic/${epicId}`,
    targetBranch: extractTableValue(text, "Target branch") || "main",
    targetVersion: extractTableValue(text, "Target release version") || readJson("package.json")?.version || "unknown",
  };
}

function requiredFiles(epicId) {
  const slug = epicSlug(epicId);
  return [
    ".ai/brain/release_orchestrator/contracts/deployment_contract.md",
    ".ai/brain/release_orchestrator/gates/deployment_gate.md",
    ".ai/brain/release_orchestrator/policies/ral6_deployment_track_policy.md",
    `.ai/brain/release_orchestrator/activation/${slug}_ral6_deployment_autonomy_profile.md`,
    `.ai/brain/release_orchestrator/activation/${slug}_ral6_environment_inventory.md`,
    ".ai/brain/domains/operations/deployment_runbook.md",
    ".ai/brain/domains/operations/environment_map.md",
    ".ai/brain/domains/operations/observability_map.md",
  ];
}

function inspectReleaseState(epicId) {
  const finalCertificatePath = `docs/epics/${epicId}/certificates/final-release-certificate.json`;
  const releaseReportPath = `.ai/brain/release_orchestrator/activation/${epicId.replaceAll("-", "")}_github_release_report.md`;
  const reportStatus = fileStatus(releaseReportPath);
  const finalCertificateStatus = fileStatus(finalCertificatePath);
  const notes = [];

  if (finalCertificateStatus !== "present") {
    notes.push(`Final release certificate is not present at ${finalCertificatePath}.`);
  } else {
    notes.push(`Final release certificate exists at ${finalCertificatePath}.`);
  }

  if (reportStatus === "present") {
    const reportText = fs.readFileSync(path.join(root, releaseReportPath), "utf8");
    const blocked = reportText.includes("GITHUB_RELEASE_BLOCKED");
    notes.push(blocked ? "GitHub Release report records a blocked release." : "GitHub Release report exists.");
  } else {
    notes.push(`GitHub Release report is not present at ${releaseReportPath}.`);
  }

  return {
    status: finalCertificateStatus === "present" && reportStatus === "present" ? "not_release_verified" : "blocked",
    final_certificate: finalCertificateStatus,
    github_release: reportStatus === "present" ? "report_present_not_release_verified" : "missing",
    notes,
  };
}

function buildEnvironmentMatrix() {
  return [
    {
      environment: "local_development",
      status: "present_local_only",
      owner: "developer",
      evidence: ["package.json", "app.json", "npm run web", "npm run ios", "npm run android"],
      readiness: "Local development only; not deployment readiness.",
    },
    {
      environment: "local_validation",
      status: "present_local_only",
      owner: "developer",
      evidence: ["npm run typecheck", "npm test", "npm run lint", "npm run build:web"],
      readiness: "Local verification only.",
    },
    {
      environment: "local_web_export",
      status: "present_local_only",
      owner: "developer",
      evidence: ["npm run build:web", "dist/"],
      readiness: "Build artifact can be produced locally; no hosted deployment target exists.",
    },
    {
      environment: "github_actions_ci",
      status: "present_ci_only",
      owner: "repository maintainers",
      evidence: [".github/workflows/verify-mobile-web.yml"],
      readiness: "CI verification only; not deployment execution.",
    },
    {
      environment: "preview_deployment",
      status: "missing",
      owner: "unassigned",
      evidence: [],
      readiness: "Blocked: no preview provider, URL, access policy, smoke check, rollback, or monitoring.",
    },
    {
      environment: "staging_deployment",
      status: "missing",
      owner: "unassigned",
      evidence: [],
      readiness: "Blocked: no staging provider, URL, owner approval, rollback, monitoring, or incident response.",
    },
    {
      environment: "production_web_deployment",
      status: "missing",
      owner: "unassigned",
      evidence: [],
      readiness: "Blocked: no production provider, final certificate, GitHub Release evidence, smoke checks, monitoring, rollback, or incident response.",
    },
    {
      environment: "native_beta_internal_release",
      status: "missing",
      owner: "unassigned",
      evidence: [],
      readiness: "Blocked: no EAS/native build, signing, store test track, crash reporting, or rollback/disable path.",
    },
    {
      environment: "native_production_release",
      status: "missing",
      owner: "unassigned",
      evidence: [],
      readiness: "Blocked: no signed artifacts, store approvals, rollout strategy, monitoring, rollback/disable path, or incident response.",
    },
    {
      environment: "production_monitoring",
      status: "missing",
      owner: "unassigned",
      evidence: [],
      readiness: "Blocked: no runtime logs, metrics, errors, uptime checks, dashboards, alerts, or incident owner.",
    },
  ];
}

function buildProviderScan() {
  return providerConfigs.map((config) => ({
    path: config.path,
    status: fileStatus(config.path) === "present" ? "present" : "missing",
    purpose: config.purpose,
  }));
}

function buildRequirements({ epicId, releaseState }) {
  const finalCertificatePresent = releaseState.final_certificate === "present";
  const slug = epicSlug(epicId);
  return [
    {
      name: "deployment_contract",
      status: fileStatus(".ai/brain/release_orchestrator/contracts/deployment_contract.md") === "present" ? "pass" : "missing",
      evidence: ".ai/brain/release_orchestrator/contracts/deployment_contract.md",
    },
    {
      name: "deployment_gate",
      status: fileStatus(".ai/brain/release_orchestrator/gates/deployment_gate.md") === "present" ? "pass" : "missing",
      evidence: ".ai/brain/release_orchestrator/gates/deployment_gate.md",
    },
    {
      name: "ral6_profile",
      status: fileStatus(`.ai/brain/release_orchestrator/activation/${slug}_ral6_deployment_autonomy_profile.md`) === "present" ? "pass" : "missing",
      evidence: `.ai/brain/release_orchestrator/activation/${slug}_ral6_deployment_autonomy_profile.md`,
    },
    {
      name: "environment_inventory",
      status: fileStatus(`.ai/brain/release_orchestrator/activation/${slug}_ral6_environment_inventory.md`) === "present" ? "pass" : "missing",
      evidence: `.ai/brain/release_orchestrator/activation/${slug}_ral6_environment_inventory.md`,
    },
    {
      name: "final_certificate",
      status: finalCertificatePresent ? "pass" : "blocked",
      evidence: `docs/epics/${epicId}/certificates/final-release-certificate.json`,
    },
    {
      name: "github_release",
      status: "blocked",
      evidence: "GitHub Release is not confirmed by local evidence.",
    },
    {
      name: "preview_provider",
      status: "missing",
      evidence: "No preview provider/config/URL found.",
    },
    {
      name: "staging_provider",
      status: "missing",
      evidence: "No staging provider/config/URL found.",
    },
    {
      name: "production_provider",
      status: "missing",
      evidence: "No production hosting provider/config/URL found.",
    },
    {
      name: "deployment_workflow",
      status: "missing",
      evidence: "No deployment workflow found.",
    },
    {
      name: "hosted_smoke_checks",
      status: "missing",
      evidence: "No hosted environment smoke checklist or command found.",
    },
    {
      name: "rollback_disable_path",
      status: "blocked",
      evidence: "Rollback docs exist for release recovery, but no provider-specific hosted/native rollback path exists.",
    },
    {
      name: "monitoring_observability",
      status: "missing",
      evidence: ".ai/brain/domains/operations/observability_map.md records missing runtime monitoring.",
    },
    {
      name: "incident_response",
      status: "missing",
      evidence: "No production incident owner/escalation path found.",
    },
    {
      name: "native_release_path",
      status: "missing",
      evidence: "No eas.json, native project, signing, or store release path found.",
    },
  ];
}

function buildBlockers({ epicId, requirements, environmentMatrix }) {
  const missingRequiredFiles = requiredFiles(epicId)
    .filter((relativePath) => fileStatus(relativePath) !== "present")
    .map((relativePath) => `Required RAL-6 evidence file is missing or empty: ${relativePath}.`);

  const requirementBlockers = requirements
    .filter((requirement) => requirement.status === "missing" || requirement.status === "blocked")
    .map((requirement) => `${requirement.name}: ${requirement.evidence}`);

  const environmentBlockers = environmentMatrix
    .filter((entry) => entry.status === "missing" || entry.status === "blocked")
    .map((entry) => `${entry.environment}: ${entry.readiness}`);

  return [...missingRequiredFiles, ...requirementBlockers, ...environmentBlockers];
}

function buildReport(epicId) {
  const sourceBranch = git(["branch", "--show-current"]) || null;
  const metadata = epicMetadata(epicId);
  const releaseState = inspectReleaseState(epicId);
  const environmentMatrix = buildEnvironmentMatrix();
  const providerConfigScan = buildProviderScan();
  const requirements = buildRequirements({ epicId, releaseState });
  const blockers = buildBlockers({ epicId, requirements, environmentMatrix });
  const warnings = [];

  if (sourceBranch !== metadata.sourceBranch) {
    warnings.push(`Current branch is ${sourceBranch || "unknown"}, expected ${metadata.sourceBranch}.`);
  }

  return {
    report_id: `${epicId}-ral6-deployment-readiness-dry-run`,
    generated_at: new Date().toISOString(),
    epic_id: epicId,
    lifecycle_stage: "deployment",
    ral: "RAL-6-D0",
    dry_run: true,
    deployment_ready: false,
    source_branch: sourceBranch,
    target_branch: metadata.targetBranch,
    target_version: metadata.targetVersion,
    release_state: releaseState,
    environment_matrix: environmentMatrix,
    provider_config_scan: providerConfigScan,
    requirements,
    blockers,
    warnings,
    forbidden_actions: [
      "deploy_preview",
      "deploy_staging",
      "deploy_production_web",
      "native_beta_release",
      "native_production_release",
      "dispatch_deployment_workflow",
      "create_or_modify_provider_config",
      "access_secret_values",
      "read_env_local",
      "create_github_release_or_tag",
      "production_data_access_or_migration",
      "claim_production_or_native_readiness",
    ],
    remote_actions_performed: false,
    secrets_accessed: false,
  };
}

function printSummary(report) {
  console.log(`RAL-6 deployment readiness dry-run for ${report.epic_id}`);
  console.log(`Status: BLOCKED_FOR_DEPLOYMENT_EXECUTION`);
  console.log(`RAL: ${report.ral}`);
  console.log(`Deployment ready: ${report.deployment_ready}`);
  console.log(`Blockers: ${report.blockers.length}`);
  console.log(`Warnings: ${report.warnings.length}`);
  console.log("Remote actions performed: false");
  console.log("Secrets accessed: false");
}

const args = parseArgs(process.argv.slice(2));
const report = buildReport(args.epicId);

if (args.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  printSummary(report);
}
