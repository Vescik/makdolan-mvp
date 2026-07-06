# MVP UI Foundation

Status: Approved for `ui-foundation` implementation
Date: 2026-07-06
Owner role: Design system owner
Source visual direction: `Budget-based food recommendations.zip`, Phase 4-8, adapted from the recommended `Appetite` direction.

This document defines the MVP-safe UI foundation for Makdolan's budget-first Rzeszow product. It adapts the uploaded Appetite direction to the current canonical MVP scope in `docs/product/PRODUCT_DECISIONS.md` and `docs/product/MVP_SCOPE.md`.

## Principles

1. Budget first, always: the amount is the first required input and remains visible in the core flow.
2. One screen, one job: budget, preference choice, results, and details each have one primary action.
3. Honest estimated prices: the MVP shows estimated item prices only and uses cautious copy.
4. Helpful, fast, warm: the UI should feel like a practical local helper, not a finance tool or delivery marketplace.
5. Accessible by default: 44px minimum targets, readable contrast, clear labels, and no color-only meaning.

## MVP-Safe Adaptation

The uploaded handoff includes future-facing delivery, location, provider handoff, sponsored, and all-in delivery-price concepts. Those are not approved for the current MVP. This foundation uses only:

- Budget-first entry.
- Fixed Rzeszow test-market context.
- Optional simple preference chips.
- Ranked seed-data recommendations.
- Estimated item price copy.
- Simple user-safe reason chips and preference tags.
- Recommendation details without internal metadata.

Deferred concepts:

- Delivery fee calculation, all-in delivery totals, provider CTAs, manual location, distance display, sponsored placements, accounts, payments, production data integrations, custom font loading, dark mode, and visual-regression infrastructure.

## Tokens

Implementation source: `src/ui/tokens.ts`.

Color roles:

- `surface`, `surfaceSunk`, `surfaceRaised`, and `hairline` define warm Appetite surfaces.
- `ink` and `inkSoft` define foreground hierarchy.
- `accent`, `accentPress`, and `accentSoft` define brand/action emphasis.
- `fit`, `fitSoft`, `over`, and `overSoft` are reserved for budget semantics only.
- `danger` and `dangerSoft` are reserved for validation and destructive/error states.

Spacing uses a 4pt scale: 4, 8, 12, 16, 24, 32, and 48.

Radii use 6, 10, 16, and pill. Cards and panels default to 16 for the Appetite MVP foundation.

Typography uses platform-safe system fonts for now. Token sizes mirror the handoff's hierarchy without adding custom font dependencies.

## Components

Implementation sources:

- `src/ui/AppShell.tsx`
- `src/ui/Button.tsx`
- `src/ui/ScreenText.tsx`
- `src/ui/Panel.tsx`
- `src/ui/Chip.tsx`
- `src/ui/BudgetInput.tsx`
- `src/ui/RecommendationCard.tsx`

Component rules:

- `AppShell` owns warm page background, centered responsive content, and vertical rhythm.
- `Button` supports primary, secondary, ghost, disabled, pressed, and accessibility states.
- `Panel` frames repeated content and important controls.
- `Chip` supports interactive preferences and static tags/reason labels.
- `BudgetInput` owns the large amount field and quick budget chips.
- `RecommendationCard` renders existing `RecommendationCardView` data only; it must not expose internal recommendation metadata.

## Accessibility And QA

Required validation for UI changes:

- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build:web`
- `git diff --check`
- `bash scripts/diff-gate.sh`

Manual smoke expectations:

- Budget to preferences to results to details works on Web.
- Mobile, tablet, and desktop widths keep text readable and controls inside their containers.
- Interactive chips and buttons have clear labels/states.
- Native iOS/Android smoke should be run when simulator or device tooling is available.
