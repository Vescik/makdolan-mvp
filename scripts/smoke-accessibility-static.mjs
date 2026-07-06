#!/usr/bin/env node
/* global console, process */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const sourceChecks = [
  {
    file: "src/ui/Button.tsx",
    checks: [
      ["accessibilityRole=\"button\"", "Button exposes button role"],
      ["accessibilityLabel={accessibilityLabel ?? label}", "Button falls back to visible label"],
      ["minHeight: 48", "Button has 48px minimum touch target height"]
    ]
  },
  {
    file: "src/ui/BudgetInput.tsx",
    checks: [
      ["accessibilityLabel=\"Kwota budżetu w złotych\"", "Budget input has accessible name"],
      ["accessibilityLiveRegion=\"polite\"", "Budget error uses polite live region"],
      ["accessibilityState={{ selected: value === quickValue }}", "Quick budget chips expose selected state"],
      ["minHeight: 82", "Budget input has 48px minimum touch target height"]
    ]
  },
  {
    file: "src/screens/HomeBudgetScreen.tsx",
    checks: [
      ["accessibilityLabel=\"Dalej do wyboru preferencji\"", "Primary continue action has explicit accessible name"]
    ]
  },
  {
    file: "src/screens/PreferencesScreen.tsx",
    checks: [
      ["accessibilityLabel={`Preferencja: ${label}`}", "Preference chips have accessible names"],
      ["accessibilityRole=\"checkbox\"", "Preference chips expose checkbox role"],
      ["accessibilityState={{ checked: selected }}", "Preference chips expose checked state"]
    ]
  },
  {
    file: "src/screens/RecommendationResultsScreen.tsx",
    checks: [
      ["accessibilityLabel={`Otwórz szczegóły: ${card.itemName}`}", "Result cards have accessible names"],
      ["Brak pasujących propozycji", "Results screen has no-results state copy"],
      ["Potrzebujemy budżetu", "Results screen has invalid-budget recovery copy"]
    ]
  },
  {
    file: "src/screens/RecommendationDetailsScreen.tsx",
    checks: [
      ["Nie znaleziono propozycji", "Details screen has not-found state copy"],
      ["Dlaczego może pasować?", "Details screen labels reason section"],
      ["Szacowana cena pozycji", "Details screen labels estimated price section"]
    ]
  },
  {
    file: "app/_layout.tsx",
    checks: [
      ["<Stack.Screen name=\"index\" options={{ title: \"Makdolan\" }} />", "Root route has screen title"],
      ["<Stack.Screen name=\"preferences\" options={{ title: \"Preferencje\" }} />", "Preferences route has screen title"],
      ["<Stack.Screen name=\"results\" options={{ title: \"Propozycje\" }} />", "Results route has screen title"],
      ["<Stack.Screen name=\"recommendations/[id]\" options={{ title: \"Szczegóły\" }} />", "Details route has screen title"]
    ]
  }
];

const contrastChecks = [
  ["#ffffff", "#B5451F", "primary button label on primary background"],
  ["#1C1815", "#FFFFFF", "secondary button label on secondary background"],
  ["#1C1815", "#FFFFFF", "primary dark text on white panels"],
  ["#6B6155", "#FBF8F3", "subtitle text on app background"],
  ["#1C1815", "#FFFFFF", "body text on white panels"],
  ["#B23B3B", "#FFFFFF", "error text on white background"],
  ["#1C1815", "#E6EFE7", "reason chip text on reason chip background"],
  ["#1C1815", "#FFFFFF", "tag chip text on tag chip background"],
  ["#B5451F", "#FBEFE8", "accent text on accent soft background"]
];

function fail(message) {
  console.error(`[a11y-static-smoke] FAIL: ${message}`);
  process.exitCode = 1;
}

function pass(message) {
  console.log(`[a11y-static-smoke] PASS: ${message}`);
}

function readRequired(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath)) {
    fail(`missing ${relativePath}`);
    return "";
  }
  return fs.readFileSync(absolutePath, "utf8");
}

function channelToLinear(value) {
  const normalized = value / 255;
  return normalized <= 0.03928
    ? normalized / 12.92
    : Math.pow((normalized + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex) {
  const values = hex
    .replace("#", "")
    .match(/[0-9a-f]{2}/gi)
    ?.map((part) => channelToLinear(Number.parseInt(part, 16)));

  if (!values || values.length !== 3) {
    throw new Error(`Invalid hex color: ${hex}`);
  }

  return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
}

function contrastRatio(foreground, background) {
  const fg = relativeLuminance(foreground);
  const bg = relativeLuminance(background);
  const lighter = Math.max(fg, bg);
  const darker = Math.min(fg, bg);
  return (lighter + 0.05) / (darker + 0.05);
}

for (const { file, checks } of sourceChecks) {
  const source = readRequired(file);
  for (const [needle, label] of checks) {
    if (source.includes(needle)) {
      pass(`${file}: ${label}`);
    } else {
      fail(`${file}: missing ${label}`);
    }
  }
}

for (const [foreground, background, label] of contrastChecks) {
  const ratio = contrastRatio(foreground, background);
  if (ratio >= 4.5) {
    pass(`${label} contrast ${ratio.toFixed(2)}:1`);
  } else {
    fail(`${label} contrast ${ratio.toFixed(2)}:1 is below 4.5:1`);
  }
}

if (process.exitCode) {
  console.error("[a11y-static-smoke] RESULT: FAIL");
  process.exit(process.exitCode);
}

console.log("[a11y-static-smoke] RESULT: PASS");
