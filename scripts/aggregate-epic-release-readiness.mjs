#!/usr/bin/env node
/* global console, process */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const phasePattern = /^phase-[0-9][0-9](?:-[0-9]+)?$/;
const phaseCertificatePattern = /^phase-[0-9][0-9](?:-[0-9]+)?-certificate\.json$/;

function usage() {
  console.log(`Usage:
  node scripts/aggregate-epic-release-readiness.mjs --epic-id <id> [options]

Options:
  --report <path>                   Markdown report path. Defaults to docs/epics/<id>/certificates/release-readiness-aggregation-report.md.
  --json                            Print machine-readable JSON summary to stdout.
  --no-write-report                 Do not write a Markdown report.
  --allow-final-release-certificate Do not block when final-release-certificate.json already exists.
  --help                            Show this help.

This script only reads local files and optionally writes a local evidence report. It does not push, open PRs, merge, deploy, create final release certificates, create tags, or create GitHub Releases.`);
}

function fail(message) {
  console.error(`aggregate-epic-release-readiness: ${message}`);
  process.exit(1);
}

function run(command, args) {
  return spawnSync(command, args, {
    cwd: root,
    encoding: "utf8",
    shell: false,
  });
}

function git(args) {
  const result = run("git", args);
  if (result.status !== 0) return "";
  return result.stdout.trim();
}

function parseArgs(argv) {
  const parsed = {
    epicId: "",
    report: "",
    json: false,
    writeReport: true,
    allowFinalReleaseCertificate: false,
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
    } else if (arg === "--report") {
      parsed.report = next();
    } else if (arg === "--json") {
      parsed.json = true;
    } else if (arg === "--no-write-report") {
      parsed.writeReport = false;
    } else if (arg === "--allow-final-release-certificate") {
      parsed.allowFinalReleaseCertificate = true;
    } else {
      fail(`unknown argument: ${arg}`);
    }
  }

  return parsed;
}

function readText(filePath, blockers, label = filePath) {
  if (!fs.existsSync(filePath)) {
    blockers.push(`${label} is missing: ${filePath}`);
    return "";
  }

  const content = fs.readFileSync(filePath, "utf8");
  if (!content.trim()) {
    blockers.push(`${label} is empty: ${filePath}`);
  }
  return content;
}

function readJson(filePath, blockers) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    blockers.push(`${filePath} is not valid JSON: ${error.message}`);
    return null;
  }
}

function discoverExpectedPhases(phasesText) {
  return [
    ...new Set(
      [...phasesText.matchAll(/^\| `(phase-[0-9][0-9](?:-[0-9]+)?)` \|/gm)].map(
        (match) => match[1],
      ),
    ),
  ];
}

function isPhaseCertificatePath(epicId, filePath) {
  const prefix = `docs/epics/${epicId}/certificates/`;
  if (!filePath.startsWith(prefix)) return false;
  return phaseCertificatePattern.test(filePath.slice(prefix.length));
}

function isCertificateOnlyHead(epicId, head) {
  const parent = git(["rev-parse", `${head}^`]);
  if (!parent) return false;

  const diffOutput = git(["diff", "--name-only", `${parent}..${head}`]);
  const changedFiles = diffOutput ? diffOutput.split(/\r?\n/).filter(Boolean) : [];
  return changedFiles.length > 0 && changedFiles.every((filePath) => isPhaseCertificatePath(epicId, filePath));
}

function validateCertificate({
  cert,
  certPath,
  expectedPhase,
  epicId,
  currentBranch,
  currentHead,
  currentHeadIsCertificateOnly,
  blockers,
  warnings,
}) {
  if (!cert) return;

  const requiredFields = [
    "certificate_type",
    "verdict",
    "epic_id",
    "phase",
    "branch",
    "head_sha",
    "base_branch",
    "base_sha",
    "created_at",
    "summary",
    "tests_run",
    "files_reviewed",
    "blocking_findings",
    "non_blocking_notes",
    "push_allowed",
  ];

  for (const field of requiredFields) {
    if (cert[field] === undefined || cert[field] === null || cert[field] === "") {
      blockers.push(`${certPath}: required field '${field}' is missing.`);
    }
  }

  if (cert.certificate_type !== "local_phase_certificate") {
    blockers.push(`${certPath}: certificate_type must be local_phase_certificate.`);
  }

  if (cert.epic_id !== epicId) {
    blockers.push(`${certPath}: epic_id ${cert.epic_id} does not match ${epicId}.`);
  }

  if (cert.phase !== expectedPhase) {
    blockers.push(`${certPath}: phase ${cert.phase} does not match expected ${expectedPhase}.`);
  }

  if (!phasePattern.test(String(cert.phase))) {
    blockers.push(`${certPath}: phase ${cert.phase} is not a supported phase id.`);
  }

  if (cert.verdict !== "PASS") {
    blockers.push(`${certPath}: verdict must be PASS.`);
  }

  if (cert.push_allowed !== true) {
    blockers.push(`${certPath}: push_allowed must be true for local publication readiness evidence.`);
  }

  if (!Array.isArray(cert.blocking_findings) || cert.blocking_findings.length !== 0) {
    blockers.push(`${certPath}: blocking_findings must be an empty array.`);
  }

  if (!Array.isArray(cert.tests_run) || cert.tests_run.length === 0) {
    blockers.push(`${certPath}: tests_run must include validation evidence.`);
  }

  if (!Array.isArray(cert.files_reviewed) || cert.files_reviewed.length === 0) {
    blockers.push(`${certPath}: files_reviewed must include reviewed files.`);
  }

  if (!Array.isArray(cert.non_blocking_notes)) {
    blockers.push(`${certPath}: non_blocking_notes must be an array.`);
  }

  if (cert.base_branch !== "main") {
    blockers.push(`${certPath}: base_branch must be main.`);
  }

  if (typeof cert.head_sha !== "string" || !/^[0-9a-f]{40}$/i.test(cert.head_sha)) {
    blockers.push(`${certPath}: head_sha must be a 40-character commit SHA.`);
  } else {
    const catFile = run("git", ["cat-file", "-e", `${cert.head_sha}^{commit}`]);
    if (catFile.status !== 0) {
      blockers.push(`${certPath}: head_sha ${cert.head_sha} is not present in local git history.`);
    }
  }

  if (currentBranch.startsWith("epic/")) {
    if (cert.branch !== currentBranch) {
      blockers.push(`${certPath}: branch ${cert.branch} does not match current branch ${currentBranch}.`);
    }

    const currentOrCertificateParent =
      cert.head_sha === currentHead ||
      (currentHeadIsCertificateOnly && cert.head_sha === git(["rev-parse", `${currentHead}^`]));

    if (!currentOrCertificateParent) {
      blockers.push(
        `${certPath}: head_sha ${cert.head_sha} does not match current HEAD ${currentHead} or certificate-only parent.`,
      );
    }
  } else if (cert.branch && cert.branch !== currentBranch) {
    warnings.push(
      `${certPath}: certificate branch is ${cert.branch}; current branch is ${currentBranch || "detached"}. Branch equality is not enforced outside local epic branches.`,
    );
  }
}

function markdownList(items) {
  if (items.length === 0) return "- None.";
  return items.map((item) => `- ${item}`).join("\n");
}

function buildReport(summary) {
  const phaseRows = summary.phases
    .map(
      (phase) =>
        `| \`${phase.phase}\` | \`${phase.status}\` | \`${phase.certificatePath || "missing"}\` | ${phase.notes} |`,
    )
    .join("\n");

  return `# Release Readiness Aggregation Report

| Field | Value |
| --- | --- |
| artifact_class | generated |
| lifecycle_status | active |
| owner_role | AI Brain maintainers |
| epic_id | ${summary.epicId} |
| generated_at | ${summary.generatedAt} |
| current_branch | ${summary.currentBranch || "detached"} |
| current_head | ${summary.currentHead || "unknown"} |
| report_scope | Local pre-release evidence aggregation only |

## Summary

| Item | Result |
| --- | --- |
| Expected phases discovered | ${summary.expectedPhaseCount} |
| Certificates mapped | ${summary.mappedCertificateCount} |
| Fractional phases discovered | ${summary.fractionalPhases.length === 0 ? "none" : summary.fractionalPhases.map((phase) => `\`${phase}\``).join(", ")} |
| Blockers | ${summary.blockers.length} |
| Warnings | ${summary.warnings.length} |
| Local release-readiness packet status | \`${summary.readyForReleasePrep ? "READY_FOR_RELEASE_PREP" : "BLOCKED"}\` |

## Phase Certificate Aggregation

| Phase | Status | Certificate | Notes |
| --- | --- | --- | --- |
${phaseRows}

## Blockers

${markdownList(summary.blockers)}

## Warnings

${markdownList(summary.warnings)}

## Release Boundary

- This report does not perform release execution.
- This report does not push, open PRs, merge, deploy, create final release certificates, create tags, or create GitHub Releases.
- Local phase certificate evidence is not production, native, public, merge, final certification, or GitHub Release readiness.
- Required future gates remain: remote PR checks, branch protection, remote Codex review, required human review, merge to \`main\`, final release certification on \`main\`, final certificate storage on \`main\`, and GitHub Release workflow execution.

## Command

\`\`\`bash
node scripts/aggregate-epic-release-readiness.mjs --epic-id ${summary.epicId}
\`\`\`
`;
}

const args = parseArgs(process.argv.slice(2));

if (!args.epicId || !/^[a-z0-9][a-z0-9-]*$/.test(args.epicId)) {
  fail("--epic-id is required and must use lowercase letters, numbers, and hyphens.");
}

const epicDir = path.join(root, "docs", "epics", args.epicId);
const certDir = path.join(epicDir, "certificates");
const reportPath = path.resolve(
  root,
  args.report || path.join("docs", "epics", args.epicId, "certificates", "release-readiness-aggregation-report.md"),
);
const blockers = [];
const warnings = [];

const phasesText = readText(path.join(epicDir, "PHASES.md"), blockers, "PHASES.md");
readText(path.join(epicDir, "ACCEPTANCE.md"), blockers, "ACCEPTANCE.md");
readText(path.join(epicDir, "RELEASE_NOTES.md"), blockers, "RELEASE_NOTES.md");
readText(path.join(epicDir, "ROLLBACK.md"), blockers, "ROLLBACK.md");

if (!fs.existsSync(certDir)) {
  blockers.push(`Certificate directory is missing: ${certDir}`);
}

const expectedPhases = discoverExpectedPhases(phasesText);
if (expectedPhases.length === 0) {
  blockers.push(`No expected phases discovered in ${path.join("docs", "epics", args.epicId, "PHASES.md")}.`);
}

const finalReleaseCertificatePath = path.join(certDir, "final-release-certificate.json");
if (!args.allowFinalReleaseCertificate && fs.existsSync(finalReleaseCertificatePath)) {
  blockers.push(
    `${path.relative(root, finalReleaseCertificatePath)} exists. This pre-release aggregation must not invent or require the final release certificate.`,
  );
}

const currentBranch = git(["branch", "--show-current"]);
const currentHead = git(["rev-parse", "HEAD"]);
const currentHeadIsCertificateOnly = currentHead ? isCertificateOnlyHead(args.epicId, currentHead) : false;
const discoveredCertificateNames = fs.existsSync(certDir)
  ? fs.readdirSync(certDir).filter((name) => phaseCertificatePattern.test(name)).sort()
  : [];
const discoveredCertificatePhases = discoveredCertificateNames.map((name) =>
  name.replace(/-certificate\.json$/, ""),
);
const expectedPhaseSet = new Set(expectedPhases);
const extraCertificatePhases = discoveredCertificatePhases.filter((phase) => !expectedPhaseSet.has(phase));
for (const phase of extraCertificatePhases) {
  warnings.push(`Certificate exists for phase not listed in PHASES.md: ${phase}.`);
}

const phases = expectedPhases.map((phase) => {
  const certPath = path.join(certDir, `${phase}-certificate.json`);
  const relativeCertPath = path.relative(root, certPath);
  const phaseBlockerStart = blockers.length;

  if (!fs.existsSync(certPath)) {
    blockers.push(`${relativeCertPath} is missing for expected phase ${phase}.`);
    return {
      phase,
      status: "BLOCKED",
      certificatePath: "",
      notes: "Certificate missing.",
    };
  }

  const cert = readJson(certPath, blockers);
  validateCertificate({
    cert,
    certPath: relativeCertPath,
    expectedPhase: phase,
    epicId: args.epicId,
    currentBranch,
    currentHead,
    currentHeadIsCertificateOnly,
    blockers,
    warnings,
  });

  return {
    phase,
    status: blockers.length === phaseBlockerStart ? "PASS" : "BLOCKED",
    certificatePath: relativeCertPath,
    notes: cert ? `verdict=${cert.verdict}; blockers=${Array.isArray(cert.blocking_findings) ? cert.blocking_findings.length : "invalid"}` : "Invalid JSON.",
  };
});

const summary = {
  epicId: args.epicId,
  generatedAt: new Date().toISOString().slice(0, 10),
  currentBranch,
  currentHead,
  expectedPhaseCount: expectedPhases.length,
  mappedCertificateCount: phases.filter((phase) => phase.certificatePath).length,
  fractionalPhases: expectedPhases.filter((phase) => /-[0-9]+$/.test(phase.slice("phase-".length))),
  phases,
  blockers,
  warnings,
  readyForReleasePrep: blockers.length === 0,
  reportPath: path.relative(root, reportPath),
};

if (args.writeReport) {
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, buildReport(summary));
}

if (args.json) {
  console.log(JSON.stringify(summary, null, 2));
} else if (summary.readyForReleasePrep) {
  console.log("aggregate-epic-release-readiness: PASS");
  console.log(`report=${summary.reportPath}`);
  console.log(`expected_phases=${summary.expectedPhaseCount}`);
  console.log(`mapped_certificates=${summary.mappedCertificateCount}`);
} else {
  console.error("aggregate-epic-release-readiness: FAIL");
  for (const blocker of blockers) {
    console.error(`- ${blocker}`);
  }
  process.exit(1);
}
