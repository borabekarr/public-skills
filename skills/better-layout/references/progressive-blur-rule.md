# Progressive Blur on Scrollable Containers

## Rule

Every scrollable element (any element with `overflow:auto`, `overflow-y:auto`, `overflow-y:scroll`, or `overflow:scroll`) must carry a progressive blur at the scroll edges. Content that hard-clips against a container boundary looks unpolished and hides the affordance that more content exists. A fade out signals depth and continuity.

## Canonical CSS approach

### Option A -- mask-image fade (preferred)

Apply directly to the scroll container. The mask clips the container's own paint; no extra DOM node needed.

```css
.my-scroll-container {
  overflow-y: auto;

  /* top + bottom soft fade */
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black 48px,
    black calc(100% - 48px),
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black 48px,
    black calc(100% - 48px),
    transparent 100%
  );
}
```

Adjust the `48px` stops to taste (24px for compact containers, 64px for tall panels). Apply the top fade when the container can actually scroll up (track scroll position or always include it for simplicity).

Without JavaScript, a scroll-driven animation can track it for you: register two `<length>` custom properties (`--fade-start`, `--fade-end`, initial `0px`), animate them with `animation-timeline: scroll(self)` (start 0 to 24px in the first 10% of scroll, end 24px to 0 in the last 10%) and use them as the gradient stops, so each fade shows only once there is content that way. Wrap it in `@supports (animation-timeline: scroll())` and keep the always-on fade above as the fallback.
### Option B -- layered backdrop-filter overlay

Use when the scroll container cannot carry a mask (e.g., it is a flex child that must paint outside its bounds). Add pseudo-elements or sibling divs as blur curtains:

```css
.scroll-wrapper {
  position: relative;
}

.scroll-wrapper::after {
  content: '';
  position: sticky;
  bottom: 0;
  display: block;
  height: 48px;
  background: linear-gradient(to bottom, transparent, var(--card-bg));
  pointer-events: none;
}
```

## Applied examples

All three use Option A (mask-image on the scroll container), from a consumer
project's design-system component library:

1. **popover rate-list scroll container** -- fades top and bottom.
2. **search-results scroll column** -- fades at both edges.
3. **dropdown pop scroll** -- fades at bottom edge.
## Truncated content (teaser, note preview)

For content cut at the source (a note excerpt, a paywalled paragraph) the same mask fade applies, with three rules:

- Size the fade in lines (`mask-image: linear-gradient(to top, transparent, black 3lh)`), not a percentage: a percentage grows with the excerpt.
- No links or controls in the faded zone: they stay focusable while unreadable. Put the call to action after the masked element, not inside it.
- A mask only changes painting: the text stays in the DOM, find-in-page and copy. A CSS cut-off uses `max-block-size` with `overflow: clip` so the teaser is not a scroll container.
