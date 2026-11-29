# Surfaces

Border radius, optical alignment, shadows, and image outlines. Checked by eval: eval-motion-craft.

## Concentric Border Radius

When nesting rounded elements, the outer radius must equal the inner radius plus the padding between them:

```
outerRadius = innerRadius + padding + borderWidth
```

This rule is most useful when nested surfaces are close together. If padding is larger than `24px`, treat the layers as separate surfaces and choose each radius independently instead of forcing strict concentric math.

### Example

```css
/* Good: concentric radii */
.card {
  border-radius: 20px; /* 12 + 8 */
  padding: 8px;
}
.card-inner {
  border-radius: 12px;
}

/* Bad: same radius on both */
.card {
  border-radius: 12px;
  padding: 8px;
}
.card-inner {
  border-radius: 12px;
}
```

### Tailwind Example

```tsx
// Good: outer radius accounts for padding
<div className="rounded-2xl p-2">       {/* 16px radius, 8px padding */}
  <div className="rounded-lg">          {/* 8px radius = 16 - 8 ✓ */}
    ...
  </div>
</div>

// Bad: same radius on both
<div className="rounded-xl p-2">
  <div className="rounded-xl">          {/* same radius, looks off */}
    ...
  </div>
</div>
```

Mismatched border radii on nested elements is one of the most common things that makes interfaces feel off. Always calculate concentrically.

## Optical Alignment

When geometric centering looks off, align optically instead.

### Buttons with Text + Icon

Use slightly less padding on the icon side to make the button feel balanced. A reliable rule of thumb is:
`icon-side padding = text-side padding - 2px`.

```css
/* Good: less padding on icon side */
.button-with-icon {
  padding-left: 16px;
  padding-right: 14px; /* icon side = text side - 2px */
}

/* Bad: equal padding looks like icon is pushed too far right */
.button-with-icon {
  padding: 0 16px;
}
```

```tsx
// Tailwind
<button className="pl-4 pr-3.5 flex items-center gap-2">
  <span>Continue</span>
  <ArrowRightIcon />
</button>
```

### Play Button Triangles

Play icons are triangular and their geometric center is not their visual center. Shift slightly right:

```css
/* Good: optically centered */
.play-button svg {
  margin-left: 2px; /* shift right to account for triangle shape */
}

/* Bad: geometrically centered but looks off */
.play-button svg {
  /* no adjustment */
}
```

### Asymmetric Icons (Stars, Arrows, Carets)

Some icons have uneven visual weight. The best fix is adjusting the SVG directly so no extra margin/padding is needed in the component code.

```tsx
// Best: fix in the SVG itself
// Adjust the viewBox or path to visually center the icon

// Fallback: adjust with margin
<span className="ml-px">
  <StarIcon />
</span>
```
- Text in a button centres on its cap height and baseline, not its line box. Ink sitting 2px low means the box is balanced and the glyphs are not: trim the box (`text-box: trim-both cap alphabetic`, see the better-typography skill) or balance the padding by hand.
- An icon beside a label centres on the label's cap height. Centred on the line box it sits about 1px low.
- Circles and triangles need roughly 10% more size than a square to read as equal weight, so a round or play shape drawn at the square's size looks small.
- Judge these in the running page at device scale 2 and a zoomed crop. A 1 to 4px miss reads as a mistake, while a 16px indent reads as intent.

### Icon Weight and State
- **Stroke matches the text beside it:** about 1.5px next to regular (400) text, about 2px next to semibold (600). Lucide defaults to 2, so set `strokeWidth` per context. One stroke weight per icon set; never mix icon libraries on one surface.
- **One `currentColor` SVG per icon.** Hover, selected, and disabled come from CSS color and opacity, never from separate assets. Outline is the default; fill marks the active state only.

### Rendered stroke and icon grids
- Stroke widths are rendered pixels. A 24px-grid icon drawn at 16px scales its stroke by 16/24, so `strokeWidth={2}` paints about 1.33px. Use `absoluteStrokeWidth` (Lucide) or `vector-effect: non-scaling-stroke` on the shapes. Table: 1.5px beside regular text at 14 to 16px, 2px beside 500 to 600, 2.5px beside 700 or an emphasized standalone icon.
- Where a set ships 16, 20 and 24 grids use the grid that matches the render size: a 24px drawing scaled to 16px lands off the pixel grid and renders soft. Test each icon at the smallest size it renders, size inline icons 1em to 1.25em of the adjacent font size.
- Cross-fade an outline to fill swap only for infrequent changes (bookmark, like). An active tab swaps instantly.

### Shadow ring and forced-colors

`box-shadow` is removed in forced-colors mode (Windows High Contrast). Keep `border: 1px solid transparent` under a shadow ring so the mode still paints an edge, the transparent border keeps the box the size of the border it replaced. Real borders stay on form inputs, whose boundary needs 3:1 non-text contrast.

## Shadows Instead of Borders

For **buttons, cards, and containers** that use a border for depth or elevation, prefer replacing it with a subtle `box-shadow`. Shadows adapt to any background since they use transparency; solid borders don't. This also helps when using images or multiple colors as backgrounds, solid border colors don't work well on backgrounds other than the ones they were designed for.

**Do not apply this to dividers** (`border-b`, `border-t`, side borders) or any border whose purpose is layout separation rather than element depth. Those should stay as borders.

### Shadow as Border (Light Mode)

The shadow is comprised of three layers. The first acts as a 1px border ring, the second adds subtle lift, and the third provides ambient depth:

```css
:root {
  --shadow-border:
    0px 0px 0px 1px oklch(0 0 0 / 0.06),
    0px 1px 2px -1px oklch(0 0 0 / 0.06),
    0px 2px 4px 0px oklch(0 0 0 / 0.04);
  --shadow-border-hover:
    0px 0px 0px 1px oklch(0 0 0 / 0.08),
    0px 1px 2px -1px oklch(0 0 0 / 0.08),
    0px 2px 4px 0px oklch(0 0 0 / 0.06);
}
```

### Shadow as Border (Dark Mode)

In dark mode, simplify to a single white ring, layered depth shadows aren't visible on dark backgrounds:

```css
/* Dark mode: adapt to whatever setup the project uses
   (prefers-color-scheme, class, data attribute, etc.) */
--shadow-border: 0 0 0 1px oklch(1 0 0 / 0.08);
--shadow-border-hover: 0 0 0 1px oklch(1 0 0 / 0.13);
```

### Usage with Hover Transition

Apply the variable and add `transition-[box-shadow]` for a smooth hover:

```css
.card {
  box-shadow: var(--shadow-border);
  transition-property: box-shadow;
  transition-duration: 150ms;
  transition-timing-function: ease-out;
}

.card:hover {
  box-shadow: var(--shadow-border-hover);
}
```

### When to Use Shadows vs. Borders

| Use shadows | Use borders |
| --- | --- |
| Cards, containers with depth | Dividers between list items |
| Buttons with bordered styles | Table cell boundaries |
| Elevated elements (dropdowns, modals) | Form input outlines (for accessibility) |
| Elements on varied backgrounds | Hairline separators in dense UI |
| Hover/focus states for lift effect | |

### Grounded Shadow on Lift
When an element lifts away from the surface (`translateY`), the shadow doesn't have to travel with it. Keep the shadow grounded on a stationary layer and fade/shrink it as lift distance grows, that reads as real depth. Treat this as an emphasis technique for hero moments (a featured card, a drag-and-drop pickup), not a default for every hover.
Render the shadow on a stationary wrapper's `::after` (or a sibling element) and animate only that layer's `opacity` and `transform: scaleX()`. Never transition `box-shadow` itself, it repaints every frame, while `opacity`/`transform` stay on the compositor (see the fixing-motion-performance skill).

```css
/* BAD: box-shadow transitions on the lifting element, repaints every frame */
.card-lift {
  transition: transform 200ms ease-out, box-shadow 200ms ease-out;
}
.card-lift:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 24px rgba(0, 0, 0, 0.2);
}

/* GOOD: shadow stays grounded, only opacity/scaleX animate */
.card-wrap::after {
  content: "";
  position: absolute;
  inset: auto 8% -4px 8%;
  height: 8px;
  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.35), transparent);
  opacity: 0.5;
  transform: scaleX(1);
  transition: opacity 200ms ease-out, transform 200ms ease-out;
}
.card-lift {
  transition: transform 200ms ease-out;
}
.card-lift:hover {
  transform: translateY(-8px);
}
.card-wrap:has(.card-lift:hover)::after {
  opacity: 0;
  transform: scaleX(0.35);
}
```

## Image Outlines

Add a subtle `1px` outline with low opacity to images. This creates consistent depth, especially in design systems where other elements use borders or shadows.

### Color rules (non-negotiable)

- **Light mode**: pure black: `rgba(0, 0, 0, 0.1)`. Exact values: R=0, G=0, B=0.
- **Dark mode**: pure white: `rgba(255, 255, 255, 0.1)`. Exact values: R=255, G=255, B=255.
- Never use a near-black or near-white from the project palette (e.g. slate-900, zinc-900, `#0a0a0a`, `#111827`, `#f5f5f7`). Tinted outlines pick up the surrounding surface color and read as dirt on the image edge.
- Never match the outline to the project's accent or ink color. The outline is a neutral separator, not a themed element.

### Light Mode

```css
img {
  outline: 1px solid rgba(0, 0, 0, 0.1);
  outline-offset: -1px; /* inset so it doesn't add to layout */
}
```

### Dark Mode

```css
img {
  outline: 1px solid rgba(255, 255, 255, 0.1);
  outline-offset: -1px;
}
```

### Tailwind with Dark Mode

```tsx
<img
  className="outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
  src={src}
  alt={alt}
/>
```

Use `outline-black/10` and `outline-white/10` specifically, not `outline-slate-*`, `outline-zinc-*`, `outline-neutral-*`, or any tinted scale.

**Why outline instead of border?** `outline` doesn't affect layout (no added width/height), and `outline-offset: -1px` keeps it inset so images stay their intended size.

## Minimum Hit Area

Interactive elements should have a minimum hit area of 44×44px (WCAG) or at least 40×40px. If the visible element is smaller (e.g., a 20×20 checkbox), extend the hit area with a pseudo-element.

### CSS Example

```css
/* Small checkbox with expanded hit area */
.checkbox {
  position: relative;
  width: 20px;
  height: 20px;
}

.checkbox::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
}
```

### Tailwind Example

```tsx
<button className="relative size-5 after:absolute after:top-1/2 after:left-1/2 after:size-10 after:-translate-1/2">
  <CheckIcon />
</button>
```

### Collision Rule

If the extended hit area overlaps another interactive element, shrink the pseudo-element, but make it as large as possible without colliding. Two interactive elements should never have overlapping hit areas.

## Elevation rules that survive any palette
- A drop is always darker than the surface under it: shadow ink on light, black on dark. A lighter shadow reads as a glow; never use a text colour as a blurred dark-mode shadow.
- On a solid dark surface, elevation is a lighter fill plus one solid thin outline, the same colour all round. No lit top edge and no second line under the edge: together they read as a gradient. Translucent glass is the exception, where a bright top edge is deliberate (`apple-design` materials).
- A white control or badge on a white parent takes its edge from a ring and a drop, never from a grey fill change; a grey fill reads as disabled.
- Fill, edge and drop come from the parent surface, not fixed values, so a control reads equally raised on a panel, card, row or sheet. A CSS variable built from another variable resolves where it is declared: redeclare it on each surface class or the edge keeps the root value.
- Disabled in dark: a faded near-white primary still glows like a live button; use a solid low-contrast fill at full opacity with no outline or drop.
