# UI Micro-Tips

Small CSS/HTML patterns that add polish and reduce friction. Each is copy-paste ready.
---

## List item removal animation
Two-class pattern: add `.removing-item` to the list row wrapper, then
remove the element from the DOM after the transition ends.

```css
.removing-item .container {
  filter: blur(8px);
  opacity: 0;
  transform: scale(0.92);
  transition:
    filter 280ms ease-in,
    opacity 200ms ease-in,
    transform 280ms ease-in;
}

.removing-item {
  width: 0;
  transition: width 320ms cubic-bezier(0.2, 0, 0, 1) 60ms;
}
```

The width collapse uses M3's standard easing `cubic-bezier(0.2, 0, 0, 1)`.
The 60ms delay lets the blur/fade start first; the row collapses after
the content has already faded.

Respect `prefers-reduced-motion`: strip filter and transform, keep only
opacity and width transitions at reduced durations (≤ 150ms).

---

## CSS scroll pinning (overflow-anchor)
Pin a scroll container to follow new content without JS, no
`MutationObserver`, no `scrollTo()`.

```html
<div id="scroller">
  <!-- ...content items... -->
  <div id="anchor"></div>
</div>
```

```css
#scroller * { overflow-anchor: none; }
#anchor    { overflow-anchor: auto; height: 1px; }
```

Browsers apply scroll anchoring by default to prevent layout shifts.
Disabling it on all children, then re-enabling it on a 1px sentinel at
the end, makes the scroll position follow the anchor, and new content
appended above it, downward automatically.

Use for: activity feeds, chat threads, live log panels, notification streams.

---

## Layered shadow border
Stop using flat gray `1px` borders for card/panel edges. Stack shadows instead:

```css
box-shadow:
  inset 0 0 0 1px rgba(255, 255, 255, 1),   /* 1px white inset */
  0 1px 2px rgba(0, 0, 0, 0.04);            /* 1px black 4% outer */
```

Tailwind v4 utility equivalent:
```
shadow-[inset_0_0_0_1px_rgba(255,255,255,1),0_1px_2px_rgba(0,0,0,0.04)]
```

Creates dimensional separation without a visible line. Elements look
sharper and more grounded than a flat border provides.

---

## Scrollbar appearance
Apply per-container to secondary scroll regions (tables, sidebars, dropdowns), not the main page scroller:

```css
scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
```

- The thumb needs 3:1 against the track and, where the track is transparent (overlay scrollbars), against the container background. A `gray transparent` pair fails on a gray surface, so name the pair as tokens and check both.
- Leave `scrollbar-width` at `auto`. The source bans `thin` unless another accessible way to scroll is offered, because a thin thumb is too small a target for some users to drag. A dense secondary panel may use `thin` only when it is also keyboard-scrollable (focusable) and scrolls by wheel and touch.
- Under `@media (prefers-contrast: more)` set its own thumb and track pair. That block only strengthens a pair that already meets 3:1; it does not rescue a default that fails.
- No vendor prefixes needed for modern browsers.

---

## Modal/drawer overlay treatment
Prefer background blur + subtle tint over a flat opacity overlay.

**Avoid:**
```css
background: rgba(0, 0, 0, 0.4);
```

**Use:**
```css
backdrop-filter: blur(8px);
background: linear-gradient(
  to bottom,
  rgba(0, 0, 0, 0.10),
  rgba(0, 0, 0, 0.14)
);
```

The blur preserves spatial context. The 10–15% gradient tint adds depth
without a flat wall of black.

Shadcn `<Dialog>` / `<Sheet>` overlay class to override:
```tsx
<DialogOverlay className="backdrop-blur-sm bg-black/[0.12]" />
```

Fallback for browsers where `backdrop-filter` is not supported:
```css
@supports not (backdrop-filter: blur(1px)) {
  .overlay { background: rgba(0, 0, 0, 0.5); }
}
```

---

## Adaptive favicon (light/dark mode)
Serve different favicon SVGs per OS color scheme:

```html
<link rel="icon" href="/favicon-light.svg" media="(prefers-color-scheme: light)" />
<link rel="icon" href="/favicon-dark.svg"  media="(prefers-color-scheme: dark)" />
```

SVG is required (not PNG/ICO) so a single file scales cleanly at all sizes.
The CRM stays open in tabs all day, a dark-mode-aware favicon prevents a
blinding white square on dark OS themes.

---

## Bold selected label without layout shift
A tab, nav item or chip that turns bold when selected gets wider and pushes its neighbours (and any sliding indicator). Reserve the bold width up front: stack the label and a hidden bold copy in one grid cell.

```css
.label { display: inline-grid; justify-items: start; }
.label > span, .label::after { grid-area: 1 / 1; }
.label::after {
  content: attr(data-text); /* the same text, written in the markup */
  font-weight: 600;         /* the selected weight */
  visibility: hidden; height: 0; overflow: hidden; user-select: none;
}
```

Keep the label start-aligned so the word's start stays put. Switch the weight at once with the click. Never transition `font-weight` (on a variable font every glyph changes width each frame, so the letters slide) and never crossfade a bold copy over the regular one (the letters double mid-fade). In React, pass the same string to `data-text` and to the children.
