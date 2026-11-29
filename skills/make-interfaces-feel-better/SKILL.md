---
name: make-interfaces-feel-better
description: "POST-BUILD surface polish for React + Tailwind UIs. Use when finishing a component and something feels off -- concentric border radius, optical alignment, shadow-as-border, image outlines, hit areas, scale-on-press, icon animations."
---

# Details that make interfaces feel better

POST-BUILD phase. Great interfaces rarely come from a single thing -- it's a collection of small details that compound into a great experience. Apply these principles after the component is functionally complete.

Typography (text wrapping, font smoothing, tabular numbers, spacing, truncation) is covered by the `better-typography` skill -- use that for anything text-related.


## Quick Reference

| Category | When to Use |
| --- | --- |
| [Surfaces](surfaces.md) | Border radius, optical alignment, shadows, image outlines, hit areas |
| [Animations](animations.md) | Interruptible animations, enter/exit transitions, icon animations, scale on press |
| [Performance](performance.md) | Transition specificity, `will-change` usage |

## Core Principles

### 1. Concentric Border Radius

Outer radius = inner radius + padding. Mismatched radii on nested elements is the most common thing that makes interfaces feel off.

**Verification: the blur check.** After applying the formula, blur the nested element (squint at it, or apply an actual `filter: blur()` in devtools) and confirm the resulting soft mass reads concentric with its container, evenly inset on every side. If the blurred shape sits off-center or closer to one edge, the radius or padding is still wrong even if the formula matched numerically; adjust until the blurred mass centers cleanly.

### 2. Optical Over Geometric Alignment

When geometric centering looks off, align optically. Buttons with icons, play triangles, and asymmetric icons all need manual adjustment. For edges across a whole page or panel (sidebar icon column, label line, toolbar centre, trailing counts), measure instead of judging by eye: `gridlines` draws each container's dominant lines and lists every miss in pixels.

### 3. Shadows Over Borders

Layer multiple transparent `box-shadow` values for natural depth. Shadows adapt to any background; solid borders don't.

### 4. Interruptible Animations

Use CSS transitions for interactive state changes -- they can be interrupted mid-animation. Reserve keyframes for staged sequences that run once.

### 5. Contextual Icon Animations

Animate icons with `opacity`, `scale`, and `blur` instead of toggling visibility. If no motion library is installed, keep both icons in the DOM (one absolute-positioned) and cross-fade with CSS transitions -- this gives both enter and exit animations without any dependency. Numeric values (scale/opacity/blur range, spring bounce) checked by eval: eval-motion-craft.

### 6. Image Outlines

Add a subtle `1px` outline with low opacity to images for consistent depth. The color must be pure black in light mode (`oklch(0 0 0 / 0.1)`) and pure white in dark mode (`oklch(1 0 0 / 0.1)`) -- never a near-black like slate, zinc, or any tinted neutral. A tinted outline picks up the surface color underneath it and reads as dirt on the image edge.

### 7. Scale on Press

A subtle `scale(0.96)` on click gives buttons tactile feedback. Add a `static` prop to disable it when motion would be distracting. Exact value checked by eval: eval-motion-craft.

### 8. Skip Animation on Page Load

Use `initial={false}` on `AnimatePresence` to prevent enter animations on first render. Verify it doesn't break intentional entrance animations.

### 9. Never Use `transition: all`

Always specify exact properties: `transition-property: scale, opacity`. Tailwind's `transition-transform` covers `transform, translate, scale, rotate`.

### 10. Use `will-change` Sparingly

Only for `transform`, `opacity`, `filter` -- properties the GPU can composite. Never use `will-change: all`. Only add when you notice first-frame stutter. For comprehensive `will-change` and blur performance rules, see `/fixing-motion-performance`.

### 11. Minimum Hit Area

Interactive elements need a 44x44px hit area for touch or mobile contexts. In desktop interfaces, use at least 40x40px. Extend with a pseudo-element if the visible element is smaller. Never let hit areas of two elements overlap.

### 12. Enter/Exit Animation Split

Don't animate a single container. Break content into semantic chunks and stagger each by role (30-80ms steps in product UI, 100-150ms only for a one-time hero). Use a small fixed `translateY` for exits instead of full height -- exits should be softer than enters. (Full choreography rules in `/emil-design-eng`.)

## Common Mistakes

| Mistake | Fix |
| --- | --- |
| Same border radius on parent and child | Calculate `outerRadius = innerRadius + padding` |
| Icons look off-center | Adjust optically with padding or fix SVG directly |
| Hard borders between sections | Use layered `box-shadow` with transparency |
| Jarring enter/exit animations | Split, stagger, and keep exits subtle |
| Keyframes on hover/press states | CSS transitions so the animation stays interruptible |
| Animation plays on page load | Add `initial={false}` to `AnimatePresence` |
| `transition: all` on elements | Specify exact properties |
| First-frame animation stutter | Add `will-change: transform` (sparingly) |
| Tiny hit areas on small controls | Extend with a pseudo-element to 44x44px for touch/mobile, or at least 40x40px in desktop UI |
| Hairline icon beside bold text | Match stroke width to the text weight (surfaces.md, Icon Weight and State) |
| Separate icon assets per state | One `currentColor` SVG, states via CSS; fill only for the active state |

## Review Output Format
Base shape matches `better-accessibility` (Findings table, then Verification and Verdict), with three additions. When an orchestrating skill supplies its own format, feed findings to it instead.

Severity for polish findings (HIGH is a broken interaction such as a hover state stuck on touch, MEDIUM is scroll chaining or a visible surface or icon inconsistency): `references/review-severity.md`.

1. **Mode and coverage.** `quick` (primary path, HIGH and MEDIUM only, max 5 findings) or `full` (default, every Quick Reference category, max 15). Open with a coverage table: category | evidence inspected | Clear, finding count, or Not reviewed (with reason).
2. **Findings.** One markdown table per principle with **Severity**, **Location** (`file:line`), **Before**, **After**, **Why**. Include every change; never write findings as loose "Before:" / "After:" lines. Merge a repeated issue into one row. Never pad to the cap.
3. **Considered but rejected.** 1-3 real candidates (quick) or 2-5 (full), each with the reason it was not a finding.
4. **Verification and Verdict.** List checks run and what they showed (replay motion at 10% speed); label unrun checks Not verified. Verdict: `Block` (any HIGH), `Needs changes` (only MEDIUM or LOW), `Approve` (no actionable findings).

### Example

#### Concentric border radius
| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| MEDIUM | `src/card.tsx:14` | `rounded-xl` on card + `rounded-xl` on inner button (`p-2`) | `rounded-2xl` on card (`12 + 8`), `rounded-lg` on inner button | Equal radii look pinched at the corners |

#### Scale on press
| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| LOW | `src/button.tsx:8` | `<button className="...">` | Added `active:scale-[0.96] transition-transform` | Press gives no tactile feedback |
| LOW | `src/icon-button.tsx:5` | `scale(0.9)` on press | `scale(0.96)` | Below `0.95` feels exaggerated |

## Review Checklist

- [ ] Nested rounded elements use concentric border radius
- [ ] Icons are optically centered, not just geometrically
- [ ] Shadows used instead of borders where appropriate
- [ ] Interactive state changes use transitions, not keyframes
- [ ] Enter animations are split and staggered
- [ ] Exit animations are subtle
- [ ] Images have subtle outlines
- [ ] Buttons use scale on press where appropriate
- [ ] AnimatePresence uses `initial={false}` for default-state elements
- [ ] No `transition: all`, only specific properties
- [ ] `will-change` only on transform/opacity/filter, never `all`
- [ ] Interactive elements have 44x44px hit areas for touch/mobile, or at least 40x40px in desktop UI
- [ ] Icon stroke matches the adjacent text weight; one currentColor SVG per icon
- [ ] Polish drift classified before fixing: missing token, one-off value, conceptual mismatch, or local defect
- [ ] Triage order: tokens first, then one-offs, then local defects; walk the whole user path, not one screen
- [ ] Polish is refinement, never a concealed redesign
