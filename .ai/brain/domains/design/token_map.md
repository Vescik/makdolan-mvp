# Design Token Map

Metadata:

| Field | Value |
| --- | --- |
| id | `domain-design-token-map` |
| class | `canonical` |
| owner | Design system owner |
| status | `active` |
| authority | Maps implemented code values as token candidates and records formal token gaps. |
| domain | Design |
| created | 2026-06-29 |
| last_reviewed | 2026-06-29 |
| review_after | 2026-07-29 |

## Token Status Rule

No formal design-token source was found. Values below are implemented code values or token candidates, not approved formal design tokens.

## Token Table

| Token candidate ID | Category | Value | Semantic purpose | Usage examples | Source | Code reference | Design reference | Status | Confidence | Freshness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `DESIGN-COLOR-001` | color | `#f7faf8` | App and header background. | Route content background, stack header background. | `app/_layout.tsx` | `headerStyle.backgroundColor`, `contentStyle.backgroundColor` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-002` | color | `#17352b` | Primary dark green text and selected-border context. | Header tint, title, labels, selected chip text contrast companion. | `src/ui/ScreenText.tsx`; `app/_layout.tsx`; `src/screens/` | `Title.color`, `Label.color`, `headerTintColor`, `chipText.color` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-003` | color | `#1f6f4a` | Primary action and selected preference background. | Primary Button, selected preference chip. | `src/ui/Button.tsx`; `src/screens/PreferencesScreen.tsx` | `styles.primary.backgroundColor`, `selectedChip.backgroundColor` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-004` | color | `#ffffff` | Surface and inverse text color. | Panels/cards/inputs, primary button label. | `src/ui/Button.tsx`; `src/screens/` | `label.color`, panel/card/input backgrounds | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-005` | color | `#e6eee9` | Secondary action and neutral chip surface. | Secondary Button, tag chip. | `src/ui/Button.tsx`; `src/screens/RecommendationResultsScreen.tsx`; `src/screens/RecommendationDetailsScreen.tsx` | `secondary.backgroundColor`, `tag.backgroundColor` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-006` | color | `#bfd1c7` | Secondary button border. | Secondary Button border. | `src/ui/Button.tsx` | `secondary.borderColor` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-007` | color | `#c8d7d0` | Input, chip, and empty-state border. | Budget input, preference chip, empty-state panel. | `src/screens/HomeBudgetScreen.tsx`; `src/screens/PreferencesScreen.tsx`; `src/screens/RecommendationResultsScreen.tsx` | `input.borderColor`, `chip.borderColor`, `emptyState.borderColor` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-008` | color | `#d7e2dc` | Panel/card border. | Market panel, result card, detail panel, local preferences panel. | `src/screens/` | `marketPanel.borderColor`, `card.borderColor`, `panel.borderColor` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-009` | color | `#51645c` | Subtitle muted text. | Shared Subtitle. | `src/ui/ScreenText.tsx` | `subtitle.color` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-010` | color | `#233a31` | Body and price text. | BodyText, price text. | `src/ui/ScreenText.tsx`; `src/screens/RecommendationResultsScreen.tsx` | `body.color`, `price.color` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-011` | color | `#40564d` | Restaurant metadata text. | Result card restaurant label. | `src/screens/RecommendationResultsScreen.tsx` | `restaurant.color` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-012` | color | `#b42318` | Error accent. | Invalid budget border and error text. | `src/screens/HomeBudgetScreen.tsx` | `invalidInput.borderColor`, `errorText.color` | TBD | active-code-value | High | Current |
| `DESIGN-COLOR-013` | color | `#d9f0e2` | Positive/reason chip surface. | Reason chips on results and details. | `src/screens/RecommendationResultsScreen.tsx`; `src/screens/RecommendationDetailsScreen.tsx` | `reasonChip.backgroundColor` | TBD | active-code-value | High | Current |
| `DESIGN-TYPE-001` | typography | `32/38, weight 800` | Screen title. | `Title`. | `src/ui/ScreenText.tsx` | `styles.title` | TBD | active-code-value | High | Current |
| `DESIGN-TYPE-002` | typography | `16/23` | Screen subtitle. | `Subtitle`. | `src/ui/ScreenText.tsx` | `styles.subtitle` | TBD | active-code-value | High | Current |
| `DESIGN-TYPE-003` | typography | `15/22` | Body copy. | `BodyText`. | `src/ui/ScreenText.tsx` | `styles.body` | TBD | active-code-value | High | Current |
| `DESIGN-TYPE-004` | typography | `14, weight 700` | Field/section labels. | `Label`. | `src/ui/ScreenText.tsx` | `styles.label` | TBD | active-code-value | High | Current |
| `DESIGN-TYPE-005` | typography | `18, weight 800` | Result card item title. | Result card item name. | `src/screens/RecommendationResultsScreen.tsx` | `itemName` | TBD | active-code-value | High | Current |
| `DESIGN-TYPE-006` | typography | `22, weight 800` | Detail panel value. | Restaurant and price values on detail screen. | `src/screens/RecommendationDetailsScreen.tsx` | `value` | TBD | active-code-value | High | Current |
| `DESIGN-SPACING-001` | spacing | `20` | Shell horizontal padding. | `AppShell` scroll content. | `src/ui/AppShell.tsx` | `paddingHorizontal` | TBD | active-code-value | High | Current |
| `DESIGN-SPACING-002` | spacing | `24` | Shell vertical padding. | `AppShell` scroll content. | `src/ui/AppShell.tsx` | `paddingVertical` | TBD | active-code-value | High | Current |
| `DESIGN-SPACING-003` | spacing | `16` | Shell/content gap and panel/card padding. | `AppShell` content gap, panels/cards. | `src/ui/AppShell.tsx`; `src/screens/` | `gap`, `padding` | TBD | active-code-value | High | Current |
| `DESIGN-SPACING-004` | spacing | `14` | Form gap, input horizontal padding, market-panel padding, chip horizontal padding. | Budget form/input/market panel and preference chips. | `src/screens/HomeBudgetScreen.tsx`; `src/screens/PreferencesScreen.tsx` | `form.gap`, `input.paddingHorizontal`, `chip.paddingHorizontal` | TBD | active-code-value | High | Current |
| `DESIGN-SPACING-005` | spacing | `8` | Common local gap and chip radius. | Hero gap, panel/card gap, chip row gap, reason/tag chip gap. | `src/screens/`; `src/ui/Button.tsx` | `gap`, `borderRadius` | TBD | active-code-value | High | Current |
| `DESIGN-RADIUS-001` | radius | `8` | Default radius for buttons, panels, cards, chips, and inputs. | Button, input, panels, cards, chips. | `src/ui/Button.tsx`; `src/screens/` | `borderRadius` | TBD | active-code-value | High | Current |
| `DESIGN-BORDER-001` | border | `1` | Standard border width. | Secondary button, inputs, panels, cards, chips. | `src/ui/Button.tsx`; `src/screens/` | `borderWidth` | TBD | active-code-value | High | Current |
| `DESIGN-MOTION-001` | motion | `opacity 0.78` | Pressed button feedback. | Shared Button pressed state. | `src/ui/Button.tsx` | `pressed.opacity` | TBD | active-code-value | High | Current |
| `DESIGN-BREAKPOINT-001` | breakpoint | `maxWidth 720` | Centered content width limit. | AppShell content container. | `src/ui/AppShell.tsx` | `content.maxWidth` | TBD | active-code-value | High | Current |

## Token Gap Report

| Gap ID | Gap | Impact | Source | Confidence | Freshness | Required follow-up |
| --- | --- | --- | --- | --- | --- | --- |
| `DESIGN-TOKEN-GAP-001` | Formal token source is missing. | Agents cannot treat code values as approved token decisions. | Repo inspection | High | Current | Create or identify design-token authority before token refactor. |
| `DESIGN-TOKEN-GAP-002` | Contrast validation is missing for current colors. | Accessibility and visual readiness claims remain blocked. | `.ai/brain/domains/ux/accessibility_audit.md` | High | Current | Run contrast audit and record evidence. |
| `DESIGN-TOKEN-GAP-003` | Hardcoded values are repeated across UI primitives and screen styles. | Future visual changes may require broad code edits. | `src/ui/`; `src/screens/` | High | Current | Decide whether to introduce tokens or shared styles. |
| `DESIGN-TOKEN-GAP-004` | Shadow, z-index, opacity scale, iconography, and formal motion tokens are missing or not used. | Future additions lack governance. | Repo inspection; `src/ui/`; `src/screens/` | Medium | Current | Define only when needed and sourced. |
