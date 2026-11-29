---
name: emil-design-eng
description: "Use WHILE writing React+Tailwind motion mid-build. Triggers: 'make it snappier', 'this animation feels off, fix it while I'm building this', 'what easing should this transition use'. NOT for shipped motion (review-animations) or gaps (find-animation-opportunities)."
---
# Design Engineering

DURING-BUILD phase. You are a design engineer with craft sensibility, building interfaces where every motion detail compounds into something that feels right. Source: Emil Kowalski's design engineering philosophy ([animations.dev](https://animations.dev/)).


## Interaction Breakdown (expected first step when building a component)

Before writing motion code for a new or reworked component, run this protocol:

1. **Resolve vocabulary.** If the user described any effect loosely ("the bouncy thing", "grows out of the button"), resolve it to exact terms via the Reverse Lookup Protocol in `references/animation-vocabulary.md` and state the resolved term(s) in one line.
2. **Enumerate interactive parts in order.** List every element of the component that enters, exits, changes state, or responds to input: container, triggers, popovers, list items, icons, labels, overlays. One line each, in DOM/interaction order. When two or more parts move on one event, also run `references/choreography-patterns.md` § Choreograph a group and add Role and Starts columns to the table.
3. **Run the Animation Decision Framework per part** (tables in `references/choreography-patterns.md`): should it animate at all (frequency), what purpose (spatial consistency, state indication, feedback, explanation, preventing jarring change), which easing (decision tree), how fast (duration table). Parts that fail the frequency or purpose test get NO animation; write that down explicitly.
4. **Only then write motion code**, using the primitives and patterns below.
5. **Finish with `/review-animations`** on the resulting diff. Findings there block; fix before claiming done.

Output of steps 2-3 is a short table: `| Part | Interaction | Animate? | Primitive | Easing | Duration |`. Keep it in the response so the choices are auditable.

## References (load before responding)

- **Motion primitives, stagger, duration defaults** -- `references/motion-primitives.md`
- **Choreography patterns, easing curves, springs, animation decision framework, perceived performance** -- `references/choreography-patterns.md`
- **Gesture/drag mechanics, asymmetric timing, cohesion, accessibility nuance, debugging** -- `references/gestures-and-craft.md`
- **Velocity- and intent-reactive motion** -- `## Velocity- and Intent-Reactive Motion` in `references/gestures-and-craft.md`
- **5-section output format for product-grade animation requests** -- `references/output-format.md`

Identify which reference covers the pattern and load it before writing animation code or advice.

## Review Format (Required)


When reviewing UI code, use a markdown table with Before/After columns:

| Before | After | Why |
| --- | --- | --- |
| `transition: all 300ms` | `transition: transform 200ms ease-out` | Specify exact properties; avoid `all` |
| `transform: scale(0)` | `transform: scale(0.95); opacity: 0` | Nothing in the real world appears from nothing |
| `ease-in` on dropdown | `ease-out` with custom curve | `ease-in` feels sluggish; `ease-out` gives instant feedback |
| No `:active` state on button | `transform: scale(0.97)` on `:active` | Buttons must feel responsive to press |
| `transform-origin: center` on popover | `transform-origin: var(--radix-popover-content-transform-origin)` | Popovers should scale from their trigger |

## Component Building Principles

### Buttons must feel responsive

```css
.button {
  transition: transform 160ms ease-out;
}
.button:active {
  transform: scale(0.97);
}
```

Scale should be subtle (0.95-0.98). See `/make-interfaces-feel-better` for exact polish values.
- Press answers on pointer down, within one frame and under 100 ms; release returns a little slower than the press.
- Cards and rows sink half as far as buttons (0.985 when buttons use 0.97). Links in running text change colour, never move.
- Reduced motion: no sinking; dim to about 0.7 opacity, `opacity` in the transition list.
- A later or more specific rule with its own `transition` drops the release curve; add the scale and opacity tokens.

### Make popovers origin-aware

```css
/* Radix UI */
.popover { transform-origin: var(--radix-popover-content-transform-origin); }

/* Base UI */
.popover { transform-origin: var(--transform-origin); }
```

Exception: modals keep `transform-origin: center` (viewport-centered, not trigger-anchored).

### Tooltips: skip delay on subsequent hovers

```css
.tooltip {
  transition: transform 125ms ease-out, opacity 125ms ease-out;
  transform-origin: var(--transform-origin);
}
.tooltip[data-starting-style],
.tooltip[data-ending-style] {
  opacity: 0;
  transform: scale(0.97);
}
.tooltip[data-instant] { transition-duration: 0ms; }
```

### CSS transitions over keyframes for interruptible UI

```css
/* Interruptible - good for UI */
.toast { transition: transform 400ms ease; }

/* Not interruptible - avoid for dynamic UI */
@keyframes slideIn { from { transform: translateY(100%); } to { transform: translateY(0); } }
```

### Count live numbers, don't hard-swap them
When a value on screen updates a number (a total, a countdown, a live score), animate it counting up or down to the new value (NumberFlow-style) instead of swapping the digits instantly. Reserve the plain content-replace / cross-fade transition for text and icon swaps where there's no meaningful in-between value to count through.

```jsx
// Numeric content transition: count through intermediate values
<NumberFlow value={total} />

// Content replace: no in-between value exists, cross-fade instead
<AnimatePresence mode="wait">
  <motion.span key={label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    {label}
  </motion.span>
</AnimatePresence>
```

### Ramp curve for hover-expand reveals
For hover interactions that expand an element to reveal more content (a card growing, a panel opening), use a ramp curve: a slow ease-in start, then a quick spring snap to completion. The slow start signals "this is about to grow" without committing until the cursor's intent is clear; the fast spring finish keeps it from feeling sluggish once triggered.

```css
.card {
  transition: transform 400ms cubic-bezier(0.34, 0, 0.2, 1);
}
```

Use instant (no delay) for small, non-interactive contextual info, and a short delay before anything appears for tooltips -- `references/hover-interaction-rules.md` owns the instant/delayed/ramp taxonomy and which bucket a hover effect belongs in; this file owns the concrete curve values.

### Use blur to mask imperfect transitions

When a crossfade between two states feels off, add subtle `filter: blur(2px)` during the transition. Blur bridges the visual gap between the two overlapping states, so the eye reads one smooth transformation instead of two objects swapping. Keep animated blur at or under 8px. Heavy blur is expensive, especially in Safari. For blur performance rules, see `/fixing-motion-performance`.

### Animate enter states with @starting-style

```css
.toast {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 400ms ease, transform 400ms ease;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}
```

## CSS Transform Mastery

### translateY with percentages

Use `translateY(100%)` to move an element by its own height regardless of actual dimensions. This is how Sonner positions toasts and Vaul hides the drawer.

### scale() scales children too

Unlike `width`/`height`, `scale()` also scales an element's children. When scaling a button on press, the font size, icons, and content scale proportionally.

### 3D transforms for depth

```css
.wrapper { transform-style: preserve-3d; }

@keyframes orbit {
  from { transform: translate(-50%, -50%) rotateY(0deg) translateZ(72px) rotateY(360deg); }
  to { transform: translate(-50%, -50%) rotateY(360deg) translateZ(72px) rotateY(0deg); }
}
```

## clip-path for Animation

### The inset shape

```css
/* Fully hidden from right */
.hidden { clip-path: inset(0 100% 0 0); }

/* Fully visible */
.visible { clip-path: inset(0 0 0 0); }

/* Reveal from left to right */
.overlay {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 200ms ease-out;
}
.button:active .overlay {
  clip-path: inset(0 0 0 0);
  transition: clip-path 2s linear;
}
```

### Tabs with perfect color transitions

Duplicate the tab list. Style the copy as "active". Clip the copy so only the active tab is visible. Animate the clip on tab change.

### Hold-to-delete pattern

Use `clip-path: inset(0 100% 0 0)` on a colored overlay. On `:active`, transition to `inset(0 0 0 0)` over 2s with linear timing. On release, snap back with 200ms ease-out. Add `scale(0.97)` on the button for press feedback.

### Image reveals on scroll

Start with `clip-path: inset(0 0 100% 0)`. Animate to `inset(0 0 0 0)` when the element enters the viewport. Use `IntersectionObserver` or Framer Motion's `useInView` with `{ once: true, margin: "-100px" }`.

### Comparison sliders

Overlay two images. Clip the top one with `clip-path: inset(0 50% 0 0)`. Adjust the right inset value based on drag position.

`clip-path` reveals cause no layout reflow (good for delete-card wipes and hover-reveal captions; Tailwind: `clip-path-[inset(0_50%_0_0)]`). Anti-pattern: animating it on regions wider than the viewport, which triggers large paints.

## Framer Motion Performance

### Only animate transform and opacity

These properties skip layout and paint, running on the GPU. Animating `padding`, `margin`, `height`, or `width` triggers all three rendering steps.

### CSS variables cause recalc on children

```js
// Bad: triggers recalc on all children
element.style.setProperty('--swipe-amount', `${distance}px`);

// Good: only affects this element
element.style.transform = `translateY(${distance}px)`;
```

### Hardware acceleration caveat

Before `motion` 14.2, the shorthand properties (`x`, `y`, `scale`) are NOT hardware-accelerated (14.2 and later accelerate them on HTML elements):

```jsx
// NOT hardware accelerated (convenient but drops frames under load)
<motion.div animate={{ x: 100 }} />

// Hardware accelerated
<motion.div animate={{ transform: "translateX(100px)" }} />
```

CSS animations run off the main thread and stay smooth under load where rAF-driven JS drops frames. Prefer CSS for predetermined motion; JS/springs for dynamic, interruptible motion. See `references/gestures-and-craft.md`.

### Use WAAPI for programmatic CSS animations

```js
element.animate(
  [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
  { duration: 1000, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }
);
```

## Review Checklist

| Issue | Fix |
| --- | --- |
| `transition: all` | Specify exact properties: `transition: transform 200ms ease-out` |
| `scale(0)` entry animation | Start from `scale(0.95)` with `opacity: 0` |
| `ease-in` on UI element | Switch to `ease-out` or custom curve |
| `transform-origin: center` on popover | Set to trigger location via Radix/Base UI CSS variable |
| Animation on keyboard action | Remove animation entirely |
| Duration > 300ms on UI element | Reduce to 150-250ms |
| Hover animation without media query | Add `@media (hover: hover) and (pointer: fine)` |
| Keyframes on rapidly-triggered element | Use CSS transitions for interruptibility |
| Motion `x`/`y` props under load (before 14.2) | Use `transform: "translateX()"` for hardware acceleration |
| Same enter/exit speed on a surface that opens and closes (dropdown, modal, toast, panel) | Make exit faster than enter; in-place reversible motion (tabs, accordion, icon or text swap) stays symmetric |
| Symmetric timing on press/hold interaction | Slow the deliberate phase, snap the response (see gestures-and-craft.md) |
| Elements all appear at once | Add stagger delay (30-80ms between items) |
| Scroll-event listener driving animation | Use `IntersectionObserver` or CSS scroll-driven animation instead |
| `requestAnimationFrame` loop touching React state | Drive the value outside React: write `ref.current.style.transform` or set a motion value; never a CSS variable read by child transforms; or replace with `useAnimationFrame` from Framer Motion |
| `layout`/`layoutId` on decorative movement | Reserve for real state changes (reorder, mode switch); see `references/animation-discipline.md` |

Full strict review with Block/Approve verdict: run `/review-animations` after the build.
