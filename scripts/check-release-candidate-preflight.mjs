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
const lifecycleStage = "local_release_prep";

function usage() {
  console.log(`Usage:
  node scripts/check-release-candidate-preflight.mjs --epic <id> [options]

Options:
  --epic <id>      Epic workspace ID, for example epic-4.
  --epic-id <id>   Alias for --epic.
  --json           Print the full machine-readable report.
  --out <path>     Write the JSON report to a local path.
  --help           Show this help.

This script is local-only. It does not push, open PRs, merge, run workflows,
access secrets, deploy, create final release certificates, create tags, or
create GitHub Releases.`);
}

function fail(message) {
  console.error(`check-release-candidate-preflight: ${message}`);
  process.exit(2);
}

function parseArgs(argv) {
  const parsed = {
    epicId: "",
    json: false,
    out: "",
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
    } else if (arg === "--epic" || arg === "--epic-id") {
      parsed.epicId = next();
    } else if (arg === "--json") {
      parsed.json = true;
    } else if (arg === "--out") {
      parsed.out = next();
    } else {
      fail(`unknown argument: ${arg}`);
    }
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

function readIfPresent(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf8");
}

function readJson(filePath) {
  try {
    return { value: JSON.parse(fs.readFileSync(filePath, "utf8")), error: "" };
  } catch (error) {
    return { value: null, error: error.message };
  }
}

function rel(filePath) {
  return path.relative(root, filePath);
}

function extractTableValue(markdown, label) {
  for (const line of markdown.split(/\r?\n/)) {
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim().replace(/^`|`$/g, ""));
    if (cells.length >= 2 && cells[0] === label) {
      return cells[1];
    }
  }
  return "";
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

function findReleaseOverclaims(text) {
  const overclaims = [];
  const blockedActionPattern =
    /\b(push|pr|pull request|merge|final certification|github release|release readiness|deployment|production|native|public)\b/;
  const highRiskActionPattern =
    /\b(merge|final certification|github release|release readiness|deployment|production|native|public)\b/;
  const localEvidencePattern = /(local|preflight|certificate|certification|validation|checks|evidence)/;
  const strongClaimPattern = /(authorizes|approves|proves|certifies|confirms|is ready for|ready for)/;
  const allowsClaimPattern = /\ballows\b/;
  const negationPattern = /(does not|do not|must not|cannot|not |no |never|is not|are not|doesn't)/;

  text.split(/\r?\n/).forEach((line, index) => {
    const lower = line.toLowerCase();
    if (
      localEvidencePattern.test(lower) &&
      !negationPattern.test(lower) &&
      ((strongClaimPattern.test(lower) && blockedActionPattern.test(lower)) ||
        (allowsClaimPattern.test(lower) && highRiskActionPattern.test(lower)))
    ) {
      overclaims.push({ line: index + 1, text: line.trim() });
    }
  });

  return overclaims;
}

function requiredDocStatus(epicDir, docName, blockers, metadataMissing) {
  const filePath = path.join(epicDir, docName);
  const relativePath = rel(filePath);

  if (!fs.existsSync(filePath)) {
    blockers.push(`${relativePath} is missing.`);
    return { path: relativePath, status: "missing", notes: ["Required epic document is missing."] };
  }

  const content = fs.readFileSync(filePath, "utf8");
  if (!content.trim()) {
    blockers.push(`${relativePath} is empty.`);
    return { path: relativePath, status: "empty", notes: ["Required epic document is empty."] };
  }

  if (content.includes("<FILL_ME>")) {
    blockers.push(`${relativePath} still contains template placeholders.`);
    return { path: relativePath, status: "placeholder", notes: ["Template placeholders remain."] };
  }

  if (docName === "EPIC.md") {
    for (const label of ["Epic ID", "Target release version", "Target branch", "Epic branch name"]) {
      if (!extractTableValue(content, label)) {
        metadataMissing.push(`${relativePath}: missing ${label}`);
      }
    }
  }

  return { path: relativePath, status: "present", notes: ["Present, non-empty, and no template placeholders detected."] };
}

function validateCertificate({ certPath, cert, expectedPhase, epicId, blockers }) {
  const notes = [];
  const relativePath = rel(certPath);

  if (!cert) {
    return {
      phase: expectedPhase,
      certificate_path: relativePath,
      status: "blocked",
      verdict: null,
      push_allowed: null,
      head_sha: null,
      notes: ["Certificate JSON could not be parsed."],
    };
  }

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
      blockers.push(`${relativePath}: required field '${field}' is missing.`);
      notes.push(`Missing required field ${field}.`);
    }
  }

  if (cert.certificate_type !== "local_phase_certificate") {
    blockers.push(`${relativePath}: certificate_type must be local_phase_certificate.`);
    notes.push("Invalid certificate_type.");
  }

  if (cert.epic_id !== epicId) {
    blockers.push(`${relativePath}: epic_id ${cert.epic_id} does not match ${epicId}.`);
    notes.push("Epic ID mismatch.");
  }

  if (cert.phase !== expectedPhase) {
    blockers.push(`${relativePath}: phase ${cert.phase} does not match expected ${expectedPhase}.`);
    notes.push("Phase mismatch.");
  }

  if (!phasePattern.test(String(cert.phase))) {
    blockers.push(`${relativePath}: phase ${cert.phase} is not a supported phase id.`);
    notes.push("Unsupported phase format.");
  }

  if (cert.verdict !== "PASS") {
    blockers.push(`${relativePath}: verdict must be PASS.`);
    notes.push("Certificate verdict is not PASS.");
  }

  if (cert.push_allowed !== true) {
    blockers.push(`${relativePath}: push_allowed must be true for release candidate local evidence.`);
    notes.push("push_allowed is not true.");
  }

  if (!Array.isArray(cert.blocking_findings) || cert.blocking_findings.length !== 0) {
    blockers.push(`${relativePath}: blocking_findings must be an empty array.`);
    notes.push("Certificate has blocking findings or invalid blocking_findings.");
  }

  if (!Array.isArray(cert.tests_run) || cert.tests_run.length === 0) {
    blockers.push(`${relativePath}: tests_run must include validation evidence.`);
    notes.push("Validation evidence is missing.");
  }

  if (!Array.isArray(cert.files_reviewed) || cert.files_reviewed.length === 0) {
    blockers.push(`${relativePath}: files_reviewed must include reviewed files.`);
    notes.push("Reviewed-file evidence is missing.");
  }

  if (!Array.isArray(cert.non_blocking_notes)) {
    blockers.push(`${relativePath}: non_blocking_notes must be an array.`);
    notes.push("non_blocking_notes is invalid.");
  }

  if (cert.base_branch !== "main") {
    blockers.push(`${relativePath}: base_branch must be main.`);
    notes.push("base_branch is not main.");
  }

  if (typeof cert.head_sha !== "string" || !/^[0-9a-f]{40}$/i.test(cert.head_sha)) {
    blockers.push(`${relativePath}: head_sha must be a 40-character commit SHA.`);
    notes.push("head_sha is not a 40-character SHA.");
  }

  return {
    phase: expectedPhase,
    certificate_path: relativePath,
    status: notes.length === 0 ? "pass" : "blocked",
    verdict: typeof cert.verdict === "string" ? cert.verdict : null,
    push_allowed: typeof cert.push_allowed === "boolean" ? cert.push_allowed : null,
    head_sha: typeof cert.head_sha === "string" ? cert.head_sha : null,
    notes: notes.length === 0 ? ["Local phase certificate evidence is coherent."] : notes,
  };
}

function buildReadinessBoundaries({ localStatus, finalCertificateStatus }) {
  return {
    local_readiness: {
      status: localStatus,
      authority: "Local Release Orchestrator preflight only.",
      notes: [
        "This bucket covers local docs, expected phase discovery, and local phase certificate evidence only.",
      ],
    },
    pr_readiness: {
      status: "not_ready",
      authority: "docs/epic-branch-policy.md and PR gate policy.",
      notes: [
        "Requires explicit approval, applicable RAL profile, local publication preflight, branch publication, and remote PR gates.",
        "This script does not push or open/update PRs.",
      ],
    },
    merge_readiness: {
      status: "not_assessed",
      authority: "GitHub branch protection, required checks, remote Codex review, and required human review.",
      notes: ["Local preflight cannot approve merge."],
    },
    final_certification_readiness: {
      status: finalCertificateStatus.status === "present_requires_authoritative_main_validation" ? "not_assessed" : "not_ready",
      authority: ".github/workflows/final-epic-certification.yml after merge to main.",
      notes: ["The final certification gate is separate from local preflight and is not run here."],
    },
    github_release_readiness: {
      status: "not_ready",
      authority: ".github/workflows/create-github-release.yml and final certificate on main.",
      notes: ["GitHub Release creation is not allowed by this local preflight."],
    },
    deployment_readiness: {
      status: "not_ready",
      authority: "Deployment contract, environment approvals, smoke checks, rollback path, and explicit release/deployment authorization.",
      notes: ["Deployment and native release are out of scope for this script."],
    },
  };
}

function releaseArtifactClassifications({ epicId, finalCertificateExists }) {
  const finalCertificatePath = `docs/epics/${epicId}/certificates/final-release-certificate.json`;
  return [
    {
      artifact: "final_certification_artifact",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Produced by post-merge final certification; not required for local release prep."],
    },
    {
      artifact: "certification_run_id",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created by the final certification workflow run; not required for local release prep."],
    },
    {
      artifact: "final-release-certificate.json",
      lifecycle_stage: lifecycleStage,
      classification: finalCertificateExists ? "POST_MERGE_GATE_ARTIFACT" : "EXPECTED_FUTURE_ARTIFACT",
      current_status: finalCertificateExists ? "present_locally_requires_main_validation" : "absent_expected",
      is_blocker: false,
      required_at_stage: "github_release",
      notes: [`${finalCertificatePath} is required on main for GitHub Release, not for local release prep.`],
    },
    {
      artifact: "codex/<epic>-final-certificate remote branch",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created only by the approved certificate storage path when final certification evidence exists."],
    },
    {
      artifact: "certificate-only PR",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "final_certificate_storage",
      notes: ["Created only by the approved certificate storage path when final certification evidence exists."],
    },
    {
      artifact: "epic merged to origin/main",
      lifecycle_stage: lifecycleStage,
      classification: "POST_MERGE_GATE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "post_merge_final_certification",
      notes: ["Required after PR/merge gates, not during local release prep."],
    },
    {
      artifact: "GitHub Release tag",
      lifecycle_stage: lifecycleStage,
      classification: "EXPECTED_FUTURE_ARTIFACT",
      current_status: "not_assessed_local_only",
      is_blocker: false,
      required_at_stage: "github_release",
      notes: ["Created only by the GitHub Release workflow after final certificate storage."],
    },
    {
      artifact: "deployment evidence",
      lifecycle_stage: lifecycleStage,
      classification: "NOT_APPLICABLE",
      current_status: "not_assessed",
      is_blocker: false,
      required_at_stage: "deployment",
      notes: ["Deployment is outside local release prep."],
    },
  ];
}

function buildReport(args) {
  const blockers = [];
  const warnings = [];
  const metadataMissing = [];

  const epicDir = path.join(root, "docs", "epics", args.epicId);
  const certDir = path.join(epicDir, "certificates");

  if (!fs.existsSync(epicDir)) {
    blockers.push(`Epic workspace is missing: ${rel(epicDir)}.`);
  }

  if (!fs.existsSync(certDir)) {
    blockers.push(`Certificate directory is missing: ${rel(certDir)}.`);
  }

  const requiredDocs = ["EPIC.md", "PHASES.md", "ACCEPTANCE.md", "RELEASE_NOTES.md", "ROLLBACK.md", "RISK_REGISTER.md"];
  const docsStatus = requiredDocs.map((docName) =>
    requiredDocStatus(epicDir, docName, blockers, metadataMissing),
  );

  const epicText = readIfPresent(path.join(epicDir, "EPIC.md")) || "";
  const phasesText = readIfPresent(path.join(epicDir, "PHASES.md")) || "";
  for (const docName of requiredDocs) {
    const docPath = path.join(epicDir, docName);
    const content = readIfPresent(docPath);
    if (!content) continue;
    for (const finding of findReleaseOverclaims(content)) {
      blockers.push(
        `${rel(docPath)}:${finding.line} appears to overclaim release authority from local evidence: ${finding.text}`,
      );
    }
  }

  const expectedPhases = discoverExpectedPhases(phasesText);
  if (expectedPhases.length === 0) {
    blockers.push(`No expected phases discovered in ${rel(path.join(epicDir, "PHASES.md"))}.`);
  }

  const targetBranch = extractTableValue(epicText, "Target branch") || "main";
  const targetVersion = extractTableValue(epicText, "Target release version") || "unknown";
  const expectedEpicBranch = extractTableValue(epicText, "Epic branch name");
  const currentBranch = git(["branch", "--show-current"]) || null;
  const currentHead = git(["rev-parse", "HEAD"]) || null;
  const dirtyStatus = git(["status", "--porcelain", "--untracked-files=all"]);

  if (expectedEpicBranch && currentBranch && expectedEpicBranch !== currentBranch) {
    warnings.push(`Current branch ${currentBranch} differs from EPIC.md epic branch ${expectedEpicBranch}.`);
  }

  if (dirtyStatus) {
    warnings.push("Working tree has uncommitted changes. This is allowed for dry-run reporting but must be resolved before publication or PR lifecycle actions.");
  }

  const discoveredCertificateNames = fs.existsSync(certDir)
    ? fs.readdirSync(certDir).filter((name) => phaseCertificatePattern.test(name)).sort()
    : [];
  const expectedPhaseSet = new Set(expectedPhases);
  for (const certificateName of discoveredCertificateNames) {
    const phase = certificateName.replace(/-certificate\.json$/, "");
    if (!expectedPhaseSet.has(phase)) {
      blockers.push(`${rel(path.join(certDir, certificateName))} exists but ${phase} is not listed in PHASES.md.`);
    }
  }

  const certificateMatrix = expectedPhases.map((phase) => {
    const certPath = path.join(certDir, `${phase}-certificate.json`);
    if (!fs.existsSync(certPath)) {
      blockers.push(`${rel(certPath)} is missing for expected phase ${phase}.`);
      return {
        phase,
        certificate_path: null,
        status: "missing",
        verdict: null,
        push_allowed: null,
        head_sha: null,
        notes: ["Expected local phase certificate is missing."],
      };
    }

    const parsed = readJson(certPath);
    if (parsed.error) {
      blockers.push(`${rel(certPath)} is not valid JSON: ${parsed.error}`);
    }

    return validateCertificate({
      certPath,
      cert: parsed.value,
      expectedPhase: phase,
      epicId: args.epicId,
      blockers,
    });
  });

  const finalCertificatePath = path.join(certDir, "final-release-certificate.json");
  const finalCertificateExists = fs.existsSync(finalCertificatePath);
  const finalCertificateStatus = {
    path: rel(finalCertificatePath),
    status: finalCertificateExists
      ? "present_requires_authoritative_main_validation"
      : "not_created_expected_post_merge_final_gate",
    is_blocker: false,
    notes: finalCertificateExists
      ? [
          "Final release certificate exists locally; authoritative release readiness still depends on policy and validation against main.",
        ]
      : [
          "Final release certificate is absent as expected before post-merge final certification and storage.",
          "Absence is not a local preflight blocker and this script must not create or infer it.",
        ],
  };

  if (!finalCertificateExists) {
    warnings.push("final-release-certificate.json is not created yet; this is expected before the post-merge final certification/storage gate.");
  }

  const fractionalPhases = expectedPhases.filter((phase) => /-[0-9]+$/.test(phase.slice("phase-".length)));
  const localChecks = [
    {
      name: "required_docs",
      status: docsStatus.every((doc) => doc.status === "present") ? "pass" : "blocked",
      evidence: `${docsStatus.filter((doc) => doc.status === "present").length}/${docsStatus.length} required docs present.`,
    },
    {
      name: "expected_phase_discovery",
      status: expectedPhases.length > 0 ? "pass" : "blocked",
      evidence: `${expectedPhases.length} expected phases discovered from PHASES.md.`,
    },
    {
      name: "fractional_phase_support",
      status: fractionalPhases.length > 0 ? "pass" : "warning",
      evidence: `Fractional phases: ${fractionalPhases.join(", ") || "none discovered"}.`,
    },
    {
      name: "certificate_matrix",
      status: certificateMatrix.every((entry) => entry.status === "pass") ? "pass" : "blocked",
      evidence: `${certificateMatrix.filter((entry) => entry.status === "pass").length}/${certificateMatrix.length} expected certificates passed local evidence checks.`,
    },
    {
      name: "final_certificate_classification",
      status: "pass",
      evidence: `${finalCertificateStatus.path}: ${finalCertificateStatus.status}.`,
    },
    {
      name: "remote_action_boundary",
      status: "pass",
      evidence: "No remote actions are implemented or executed by this script.",
    },
  ];

  const localStatus = blockers.length === 0 ? (warnings.length === 0 ? "ready" : "ready_with_warnings") : "blocked";

  return {
    report_id: `release-candidate-preflight-${args.epicId}-${new Date().toISOString().replace(/[:.]/g, "-")}`,
    generated_at: new Date().toISOString(),
    epic_id: args.epicId,
    lifecycle_stage: lifecycleStage,
    branch: currentBranch,
    target_branch: targetBranch,
    target_version: targetVersion,
    ral: "RAL-1",
    expected_phases: expectedPhases.length > 0 ? expectedPhases : ["phase-00"],
    certificate_matrix: certificateMatrix.length > 0 ? certificateMatrix : [
      {
        phase: "phase-00",
        certificate_path: null,
        status: "missing",
        verdict: null,
        push_allowed: null,
        head_sha: null,
        notes: ["Placeholder entry because no expected phases were discovered."],
      },
    ],
    docs_status: docsStatus,
    local_validation_status: {
      status: blockers.length === 0 ? (warnings.length === 0 ? "pass" : "pass_with_warnings") : "blocked",
      checks: localChecks,
      notes: [
        "Preflight is local-only and report-only.",
        currentHead ? `Current local HEAD observed: ${currentHead}.` : "Current local HEAD could not be read.",
      ],
    },
    readiness_boundaries: buildReadinessBoundaries({ localStatus, finalCertificateStatus }),
    blockers,
    warnings,
    artifact_classifications: releaseArtifactClassifications({ epicId: args.epicId, finalCertificateExists }),
    final_certificate_status: finalCertificateStatus,
    workflow_authority_notes: [
      "epic-pr-review.yml is the authoritative remote PR gate after branch publication.",
      "final-epic-certification.yml may emit final certification evidence but does not store a certificate on main or create a GitHub Release by itself.",
      "store-final-release-certificate.yml is the separate final certificate storage PR path.",
      "create-github-release.yml is the separate GitHub Release path and requires final certificate evidence on main.",
      "This local preflight does not run any GitHub workflow.",
    ],
    remote_actions_performed: false,
    suggested_next_actions: blockers.length === 0
      ? [
          "Review warnings before publication planning.",
          "Run MIP-RELEASE-ORCHESTRATOR-PHASE-02-CHECKER.",
          "Do not push or open/update a PR until applicable local phase certificate and publication gates pass.",
        ]
      : [
          "Resolve blockers in required docs or certificate evidence.",
          "Rerun local release candidate preflight.",
          "Run MIP-RELEASE-ORCHESTRATOR-PHASE-02-CHECKER only after blockers are resolved.",
        ],
    metadata_missing: metadataMissing,
  };
}

const args = parseArgs(process.argv.slice(2));

if (!args.epicId || !/^[a-z0-9][a-z0-9-]*$/.test(args.epicId)) {
  fail("--epic is required and must use lowercase letters, numbers, and hyphens.");
}

const report = buildReport(args);

if (args.out) {
  const outPath = path.resolve(root, args.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`);
}

if (args.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log("check-release-candidate-preflight: completed");
  console.log(`epic_id=${report.epic_id}`);
  console.log(`local_readiness=${report.readiness_boundaries.local_readiness.status}`);
  console.log(`expected_phases=${report.expected_phases.length}`);
  console.log(`certificates=${report.certificate_matrix.length}`);
  console.log(`blockers=${report.blockers.length}`);
  console.log(`warnings=${report.warnings.length}`);
  console.log("remote_actions_performed=false");
}

process.exit(report.blockers.length === 0 ? 0 : 1);
