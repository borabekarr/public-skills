---
name: better-layout
description: "Layout-structure reference (grouping, alignment, reading order, progressive disclosure, breakpoints, RTL/logical properties). Triggers: layout, spacing, alignment, grouping, negative space, whitespace, RTL."
---
# Layout that communicates structure

Layout communicates before a single word is read: position, spacing, and alignment carry hierarchy on their own, and generous space beats decoration. A good layout also survives stress: resize it, translate it, mirror it for RTL, and it should still hold together. Apply these principles when building or reviewing UI code, and express every change in the project's existing styling system (Tailwind, plain CSS, CSS-in-JS); avoid introducing a second styling approach -- mixing systems is what makes a codebase hard to maintain.

Hit-area sizing and focus behavior are covered by `better-accessibility`; color and contrast by `better-colors`; line length and text spacing by `better-typography`.

Treat the numeric values below as starting points for interfaces without an established density or spacing system. Preserve deliberate platform chrome, compact professional tools, and project tokens when they remain usable under hit-area, zoom, localization, and viewport stress tests.

Deeper material: read `references/ui-micro-tips.md` when implementing the CSS/HTML detail behind a layout choice (scroll pinning, overlays, shadow borders, scrollbars). Load `references/progressive-blur-rule.md` when a scrollable container's content hard-clips against its own edge.

## Core Principles

### 1. Group with Space, Not Lines

Negative space is the primary grouping tool; background shapes second; separator lines last, only where space alone can't carry the structure. The gap between groups should be at least roughly 2x the gap within a group (`8px` intra-group to `16px`+ inter-group); narrower than that and the grouping starts to read as noise.

### 2. Keep Controls Distinct from Content

Interactive elements must look interactive: a background shape, a border, or a consistent placement zone. Avoid styling a control identically to adjacent static text -- users can't tell it's interactive.

### 3. Align to Shared Edges

Pick alignment edges and stick to them; every stray edge reads as noise. Use one project spacing step for each level of subordination (`16px` is a useful default). Use logical properties (`padding-inline-start`, `margin-inline-end`) for direction-dependent layout; reserve physical left/right for actual physical geometry.

Repeated siblings sit at one gap: rows at 8, 8 and 12px read as a mistake, and a deliberate group break is at least twice the gap. Every padding, gap and margin is a step on the project's scale, so 6px on a 4px scale is off.
### 4. Order by Importance

The most important content sits near the top and the leading edge; reading order flows top-to-bottom, leading-to-trailing. Think in leading/trailing, not left/right.

### 5. Hint at Hidden Content

Progressive disclosure needs a visible affordance. Use the project's established cue; without one, let the next item peek `16-32px` past the scroll edge or show a disclosure control. Content hidden with zero cue may as well not exist.

### 6. Breathing Room Between Targets

Without an established density system, start with `12px` between adjacent bordered or filled controls and `24px` of clearance around borderless text- and icon-only controls. Compact layouts may use less when `better-accessibility` hit areas do not overlap and the controls remain visually distinct.

### 7. Inset Buttons from the Edges

In content layouts, keep full-width buttons inside the layout margins (start near `16px` inline on mobile) with a visible radius. Edge-to-edge actions are acceptable when they intentionally follow established platform or application chrome, account for safe areas, and remain distinguishable from system UI.

### 8. Content Bleeds, Controls Float

Backgrounds and media extend to the viewport edges; controls and text stay inside the layout margins and safe areas (`env(safe-area-inset-*)`). Sticky chrome floats above the content layer, it doesn't dam it.

### 9. Hold Structure Until It Breaks

Breakpoints come from the content, not device presets. Keep the expanded layout as long as it actually fits and collapse late; prefer container queries for component-level adaptation over viewport breakpoints. Test the smallest and largest sizes first, before the sizes in between.

### 10. Plan for Growth and Clipping

Plan for substantial and language-dependent string growth rather than relying on a universal percentage: no fixed widths or heights on text containers, and let rows wrap. Never park critical actions where resizing or scrolling clips them; keep them reachable in the normal flow or stable chrome appropriate to the product.
### 11. Pick the Container by Item Count and Text Length

Grid, list, and collection are not interchangeable defaults:

- **Grid** wastes vertical space when there are only a few items, and breaks when text length varies: long labels either wrap unevenly or get clipped.
- **List** is denser, scans faster, and tolerates variable text length gracefully. Default to it for structured content with any meaningful text.
- **Collection** (an image grid) is for many images at once, with consistent spacing and minimal overlaid text, designed to be scrolled on and off screen rather than fully read.
### 12. Squint at the Screen

To check whether visual hierarchy matches intent, squint at the screen (or blur it) and note where the eye lands first. That is the de facto anchor, regardless of what was intended to be most important. If the wrong element wins, raise the intended anchor's size or contrast rather than shrinking everything around it.
### 13. Resizing Must Not Permanently Alter Layout

Adapting to a width change (rotation, window resize, a floating/split-view width) is temporary by nature: a sidebar collapsed at a narrow width must re-expand once width returns, rather than staying collapsed. Treat every responsive collapse as reversible state, not a one-way layout change.
### 14. Choose Sidebar vs. Compact Nav by Content Depth

Use a sidebar for deeply nested content with many sub-destinations; use a compact nav (tab bar or equivalent) otherwise. When unsure which to build, design the compact form first: it scales up into a sidebar cleanly as content grows, while the reverse (shrinking a sidebar down) tends to lose information along the way.
### 15. Size Regions to the Current Moment, Not the Maximum Case

Collapse a region once it stops being relevant (a play-by-play section during halftime) and expand it again when it returns, instead of permanently reserving space sized for the largest possible state. A layout that always reserves worst-case space wastes room during every moment that isn't the worst case.
### 16. Cap Overlay Height Instead of Letting It Scroll

An overlay (popover, snippet, compact card) that requires scrolling introduces friction the user didn't ask for when they opened something meant to be quick. Cap overlay height (~340px is a reasonable starting ceiling) and link out to the full view for anything that doesn't fit, rather than making the overlay itself scrollable.

## Common Mistakes

| Mistake | Fix |
| --- | --- |
| Separator line where spacing would do | Remove the line, double the gap between groups |
| `margin-left` / `padding-right` in a localizable layout | `margin-inline-start` / `padding-inline-end` |
| Content-layout button accidentally touches the viewport | Inset within the project margins; preserve intentional platform chrome |
| Carousel/scroller that looks complete | Let the next item peek `16-32px` past the edge |
| Adjacent controls merge or expanded hit areas overlap | Increase the gap using the project scale; use `12px`/`24px` as starting points |
| Breakpoints at 768/1024 because they're the defaults | Break where the content actually stops fitting; prefer container queries |
| Fixed-width text container sized to one language | `max-width` + wrapping; test pseudo-localization and representative locales |
| Primary action at the clip-prone bottom of a pane | Sticky positioning or stable chrome with safe-area padding |
| Fixed bottom bar hides the last field of a scrolling page | Give the content a foot padding of the bar's height plus the safe-area inset (the bar-height variable from `grouping-and-alignment.md`, phone bullet) so the last item scrolls clear of the bar |
| Grid track or flex child holding long text or a wide table, overflowing | `minmax(0, 1fr)` on the track, `min-width: 0` on the flex child |
| `width: 100vw` | `width: 100%`, `100vw` includes the scrollbar |
| `height: 100vh` on a full-height mobile pane | `100dvh`, and keep the bottom action in stable chrome: the keyboard resizes only the visual viewport |
| Fixed `height:` on a box holding text | `min-height`, or `max-height` with `overflow-y: auto` |
| `@media (max-width: ...)` inside a reusable component | `@container` on the component's parent |
| `container-type: inline-size` on a flex item, inline-block or absolute box with no width | Give it a definite width, size containment collapses a shrink-to-fit box to zero |
| `env(safe-area-inset-*)` with no `viewport-fit=cover` in the viewport meta | Add it, or the insets resolve to `0` |
| `*-inline-*` utilities mixed with `safe-area-inset-left` or `-right` | Physical `left` or `right` plus the matching inset, and a `[dir="rtl"]` override |
| `float: left`, `translateX` or `background-position: left` in mirrored UI | `float: inline-start`, and a `[dir="rtl"]` override where there is no logical form |
| Sticky header with no `scroll-padding-block-start` | Set it to the header height so anchors and focus never land under it |
| `order`, `row-reverse` or grid placement that moves content out of source sequence | Make DOM order match visual order |
Recipes (logical-property mapping, mirrored progression, end-aligned numbers, hairline separators, one primary action with over 3 secondary actions in a menu, a keyboard-reachable route to a truncated value): `grouping-and-alignment.md` in this folder.

## Review Output Format

Use this format only when the user asks for a standalone layout review. When an orchestrating skill provides its own output format, let that take precedence and supply domain findings to it instead.

Severity ladder and verdict guard (never `Approve` coverage you did not inspect): `references/review-severity.md`.

Present the review in two parts.

### Findings

Group confirmed findings by principle. Use a markdown table with **Severity**, **Location**, **Before**, **After**, and **Why** columns. Never use separate "Before:" / "After:" lines.

- **Severity**: `HIGH` blocks content or an action at a supported viewport; `MEDIUM` harms hierarchy, reading order, or adaptability; `LOW` is isolated alignment or spacing polish.
- **Location**: cite `path/to/file:line`. If the artifact has no source files, cite the exact screen and component instead.
- **Before / After**: show the current layout and an actionable replacement.
- **Why**: name the violated principle and its effect on comprehension or adaptability.

Consolidate a repeated systemic issue into one row and list every affected location. Omit principles with no findings.

Example row:

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `src/Nav.css:19` | `margin-left: 16px` | `margin-inline-start: 16px` | Physical properties break direction-aware layouts |

### Verification and Verdict

1. **Verification**: list the exact checks run and their observed results across the relevant viewport widths, reading order, zoom, and RTL state. If a check was not run, state what still needs verification.
2. **Verdict**: `Block` if any `HIGH` finding remains, `Needs changes` if only `MEDIUM`/`LOW` findings remain, `Approve` only when no actionable findings remain.

When there are no findings, state "No actionable layout findings", report verification, and end with `Approve`.
