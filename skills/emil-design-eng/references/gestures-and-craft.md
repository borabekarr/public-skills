# Gestures, Timing Asymmetry, and Craft

Material ported from the 2026-07 upstream refresh: gesture/drag mechanics, asymmetric timing, cohesion, accessibility nuance, debugging method, and component-building principles.

## Gesture and Drag Interactions

### Momentum-based dismissal

Don't require dragging past a threshold. Calculate velocity: `Math.abs(dragDistance) / elapsedTime`. If velocity exceeds ~0.11, dismiss regardless of distance. A quick flick should be enough.

```js
const timeTaken = new Date().getTime() - dragStartTime.current.getTime();
const velocity = Math.abs(swipeAmount) / timeTaken;

if (Math.abs(swipeAmount) >= SWIPE_THRESHOLD || velocity > 0.11) {
  dismiss();
}
```

### Damping at boundaries

When a user drags past the natural boundary (e.g., dragging a drawer up when already at top), apply damping. The more they drag, the less the element moves. Things in real life don't suddenly stop; they slow down first. Prefer friction over hard stops: allowing over-drag with increasing resistance feels more natural than hitting an invisible wall.

In practice: dampen the raw offset, e.g. `offset = delta * 0.5`, or apply a logarithmic dampen for stronger resistance the further past the boundary the user drags. For scroll containers, CSS `overscroll-behavior: contain` stops scroll chaining but is a containment tool, not a feel tool; keep it separate from the resistance curve above. With Framer Motion, `dragConstraints` sets the boundary and `dragElastic` (typically 0.2-0.5, lower is stiffer) controls how far the element can travel past it. Add snap points for discrete rest positions and let a spring drive the release so momentum reads as weight rather than an abrupt stop. Use a two-zone system for the snap itself: a tight pull-in zone that catches the value as it nears, and a larger release zone the user has to deliberately overshoot to break free, once snapped, escaping should take intent, not a stray pixel. When it catches, pulse the label briefly for a micro flash of feedback (free haptics on the web, where there's no real haptic engine).

### Pointer capture for drag

Once dragging starts, set the element to capture all pointer events. This ensures dragging continues even if the pointer leaves the element bounds.

### Multi-touch protection

Ignore additional touch points after the initial drag begins. Without this, switching fingers mid-drag causes the element to jump to the new position.

```js
function onPress() {
  if (isDragging) return;
  // Start drag...
}
```

### Sheet drag from anywhere
A sheet or drawer that drags by any part of its surface (handle, title, rows, buttons). Tune the numbers on a device.

- **Slop.** A press on the handle is a drag at once. Anywhere else it becomes a drag only after the pointer moves more than 4px; until then it is a tap on the row or button under it, and a tap stays a tap.
- **Swallow the click that ends a drag**, so the row or button the press began on does not fire.
- **Cancel only on the sheet's own pointer-capture loss.** On touch the browser captures a press to the row or button it lands on; when the drag takes the pointer to the sheet, that element's `lostpointercapture` bubbles up. Ignore it unless its `target` is the sheet.
- **Scroll first.** A body that scrolls keeps its scroll; it drags the sheet only when it is at its top and pulled down.
- **Close threshold scales with the sheet.** Close past `min(64px, 15% of the sheet's height)` or on a downward flick over `0.11` px/ms measured over the last 100ms; otherwise spring back. A half-height rule makes tall sheets tiring and short ones close by accident.
- **Drag with the CSS `translate` property**, so it stacks on the enter/exit `transform` and neither interrupts the other. Dragging up gives with resistance, `offset = (1 - 1 / (d * 0.55 / 32 + 1)) * 32`, tiring out at 32px.
- Phone only, and never while the sheet cannot close (saving, paying). Reduced motion: a release snaps back, or the sheet fades out from where it is.

## Asymmetric Enter/Exit Timing

Pressing should be slow when it needs to be deliberate (hold-to-delete: 2s linear), but release should always be snappy (200ms ease-out). This pattern applies broadly: **slow where the user is deciding, fast where the system is responding.**

```css
/* Release: fast */
.overlay {
  transition: clip-path 200ms ease-out;
}

/* Press: slow and deliberate */
.button:active .overlay {
  transition: clip-path 2s linear;
}
```

## CSS Animations Beat JS Under Load

CSS animations run off the main thread. When the browser is busy loading a new page, Framer Motion animations (using `requestAnimationFrame`) drop frames while CSS animations remain smooth. At Vercel, the dashboard tab animation used Shared Layout Animations and dropped frames during page loads; switching to CSS animations fixed it.

Rule: **CSS for predetermined animations; JS/springs for dynamic, interruptible, gesture-driven ones.**

## Accessibility Nuance

### prefers-reduced-motion is gentler, not zero

Reduced motion means fewer and gentler animations, not none. Keep opacity and color transitions that aid comprehension. Remove movement and position animations.

```css
@media (prefers-reduced-motion: reduce) {
  .element {
    animation: fade 0.2s ease;
    /* No transform-based motion */
  }
}
```

```jsx
const shouldReduceMotion = useReducedMotion();
const closedX = shouldReduceMotion ? 0 : '-100%';
```

### Touch device hover states

Touch devices trigger hover on tap, causing false positives. Gate hover animations:

```css
@media (hover: hover) and (pointer: fine) {
  .element:hover {
    transform: scale(1.05);
  }
}
```
## Cohesion

Motion should match the component's personality and the rest of the product. Sonner's animation feels satisfying partly because the whole experience is cohesive: slightly slower than typical UI, `ease` rather than `ease-out`, matching the toast design and the library's vibe. A playful component can be bouncier; a professional dashboard stays crisp and fast. Match the motion to the mood. When motion feels wrong and no tuning fixes it, the strongest move is often to delete it.

### The opacity + height combination

When items enter and exit a list, the opacity change should work well with the height animation. This is often trial and error. There is no formula; adjust until it feels right.

The reliable technique for animating `height: 0` to `height: auto`: wrap the child in a grid container and transition `grid-template-rows` from `0fr` to `1fr`, with `min-height: 0` plus `overflow: hidden` on the child so it collapses correctly. Never animate `height` directly to `auto`; browsers cannot interpolate to an intrinsic value.

When a panel or sidebar collapses, its content keeps its open width (a fixed width, not `w-full`) and the container clips it, so nothing reflows while the container shrinks.
## Velocity- and Intent-Reactive Motion

Some interactions benefit from motion that reacts to how fast or how close the user is, not just where they are.

**Velocity-based deformation.** Feed drag velocity into a visual stretch: `useVelocity(x)` piped through `useTransform` into `scaleX`, stretching the element in the direction of travel, e.g. map `[-1200, 0, 1200]` to `[1.8, 1, 1.8]`. Optionally add 0-3px of blur at the extremes to sell the speed.

**Cursor-velocity reactions.** Pointer velocity can drive a transient `rotate` or stretch, decaying back to rest via a ~250ms ease-out transition once the pointer slows or stops. This is distinct from the magnetic-hover pattern (which pulls the element toward the cursor via `useMotionValue`/`useTransform`, never `useState`); see that reference for magnetic hover, this section covers velocity- and intent-driven reactions only.

**Input anticipation.** Surface an affordance (focus ring, button glow) before the user commits, driven by cursor proximity: a `pointermove` listener computes distance to the target's bounding rect, `intent = clamp(1 - distance / 180, 0, 1) ** 2`, and writes that value to a CSS variable the affordance reads from.

Use these sparingly. Velocity- and intent-reactive motion are emphasis moments for a handful of signature interactions, not defaults to reach for everywhere.

Add blur only to motion the eye cannot follow: a thrown card, a dismissed sheet, a spinner. The eye already smears what it tracks, so blur on scrolling, a carousel page, a list sliding into place or text being read turns text into grey bars. Keep animated blur at or under 8px (our cap) and drop it under `prefers-reduced-motion`.

## Component-Building Principles (from Sonner, 13M+ weekly downloads)

1. **Developer experience is key.** No hooks, no context, no complex setup. The less friction to adopt, the more people use it.
2. **Good defaults matter more than options.** Ship beautiful out of the box; most users never customize.
3. **Handle edge cases invisibly.** Pause timers when the tab is hidden. Fill gaps between stacked toasts with pseudo-elements to maintain hover state. Capture pointer events during drag. Users never notice; that is exactly right.
4. **Use transitions, not keyframes, for dynamic UI.** Rapidly-added elements need retargeting, not restarts.

## Debugging Animations

### Slow motion testing

Play animations at 2-5x duration or slow playback in the DevTools animation inspector. Look for: two distinct states overlapping in a crossfade, abrupt easing start/stop, wrong transform-origin, and out-of-sync animated properties.

### Frame-by-frame inspection

Step through animations frame by frame in Chrome DevTools (Animations panel). This reveals timing issues between coordinated properties invisible at full speed.

### Test on real devices

For touch interactions (drawers, swipe gestures), test on physical devices via local dev server IP + Safari remote devtools. Real hardware beats simulators for gesture feel.

### Review with fresh eyes

Review animations the next day. You notice imperfections that were invisible during development.
