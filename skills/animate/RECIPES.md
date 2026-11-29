# Animation Recipes
Ready-to-build implementations for the cases that come up most. Start from the recipe, then adapt, don't rebuild from scratch. Checked by eval: eval-motion-craft.

Curves are the `--ease-out`, `--ease-in-out`, and `--ease-drawer` tokens defined in SKILL.md.

---

## Button press

Any pressable element. Instant feedback that the interface heard the user.

```css
.button {
  transition: transform 160ms var(--ease-out);
}

.button:active {
  transform: scale(0.97);
}
```

`scale()` scales children too, the label and icons come along, which is what makes it read as a physical press.

No hover gating needed here: `:active` is a real press on touch. Gate any `:hover` styling separately.

---

## Dropdown, popover, menu, select

Scales out of its trigger, not out of thin air.

```css
.popover {
  transform-origin: var(--transform-origin); /* Base UI supplies this */
  transition:
    opacity 200ms var(--ease-out),
    transform 200ms var(--ease-out);
}

.popover[data-starting-style],
.popover[data-ending-style] {
  opacity: 0;
  transform: scale(0.95);
}

.popover[data-ending-style] {
  transition-duration: 130ms; /* close at about 65 percent of the open */
}
```

The `transform-origin` is the whole point, the panel should look like it came out of the thing you clicked.

---

## Tooltip

Same shape as a popover, faster, plus the detail most implementations miss.

```css
.tooltip {
  transform-origin: var(--transform-origin);
  transition:
    transform 125ms var(--ease-out),
    opacity 125ms var(--ease-out);
}

.tooltip[data-starting-style],
.tooltip[data-ending-style] {
  opacity: 0;
  transform: scale(0.97);
}

/* Once one tooltip is open, neighbours open instantly */
.tooltip[data-instant] {
  transition-duration: 0ms;
}
```

The initial delay prevents accidental activation. After that, skipping both the delay and the animation makes the whole toolbar feel faster.

---

## Modal

The one popover that stays centered.

```css
.modal {
  transform-origin: center; /* exempt: not anchored to a trigger */
  transition:
    opacity 250ms var(--ease-out),
    transform 250ms var(--ease-out);
}

.modal[data-starting-style],
.modal[data-ending-style] {
  opacity: 0;
  transform: scale(0.96);
}

.backdrop {
  transition: opacity 250ms var(--ease-out);
}

.modal[data-ending-style],
.backdrop[data-ending-style] {
  transition-duration: 160ms; /* close at about 65 percent of the open */
}
```

Animate the backdrop's opacity alongside it so they read as one surface.

---

## Drawer / sheet

```css
.drawer {
  transform: translateY(0);
  transition: transform 500ms var(--ease-drawer);
}

.drawer[data-closed] {
  transform: translateY(100%);
}
```

This is how Vaul hides a drawer before animating it in.

Add drag and it becomes a gesture problem, see **Drag to dismiss** below.

---

## Toast

```css
.toast {
  opacity: 1;
  transform: translateY(0);
  transition:
    opacity 400ms ease,
    transform 400ms ease;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}
```

- `ease` rather than `ease-out`, slightly slower than typical UI: Sonner reads as elegant partly because its motion is tuned to the component's personality rather than to the generic UI budget.
- Dismiss at about 260ms, 65 percent of the 400ms entrance.
- On screen at least 5 s, paused on hover or focus, plus 1 s per 15 words past ten. An error needing action gets `role="alert"`, no timer.
- One toast at a time, replaced in place: each is `position: absolute` in one fixed host so they overlap.
- Centre with a flex host or `margin-inline: auto`, never `translate: -50%` (the entrance animates translate).
- Over a fixed tab bar: host `z-index` below the bar, resting at `bottom: calc(var(--tabbar-height) + 12px)`.
- If `@starting-style` isn't available, fall back to the mount flag:

```jsx
useEffect(() => { setMounted(true); }, []);
// <div data-mounted={mounted}>
```

When toasts stack and the list reflows, the opacity change has to work against the height change. There's no formula for that pair, adjust until it feels right, then check it again the next day.

---

## Accordion / collapse

Grow the panel with a grid track, not with `height`: the track goes from `0fr` to `1fr`, so there is no measuring and no animated `height`.

```html
<div class="accordion" data-open="false">
  <button aria-expanded="false">Title</button>
  <div class="accordion-panel">
    <div class="accordion-clip">
      <div class="accordion-body">Content, with its padding here</div>
    </div>
  </div>
</div>
```

```css
.accordion-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 200ms var(--ease-out);
}
.accordion[data-open="true"] .accordion-panel {
  grid-template-rows: 1fr;
}
.accordion-clip {
  min-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: opacity 200ms var(--ease-out);
}
.accordion[data-open="true"] .accordion-clip {
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .accordion-panel,
  .accordion-clip {
    transition-duration: 0ms;
  }
}
```

Padding goes on `.accordion-body`, never on the grid track: padding on the track leaves a strip that never closes. Toggle `data-open` and `aria-expanded` together. It still costs layout on every frame, so keep it at 200ms or shorter.

---

## Stagger a group entrance

For a list or grid the user sees occasionally, not for a list they scroll past all day. Cast the group first (`emil-design-eng/references/choreography-patterns.md` § Choreograph a group): the lead gets the longest travel, support less, decoration fades only.

```tsx
<div className="stagger">
  <h1 style={{ "--i": 0 }}>Title</h1>
  <p style={{ "--i": 0 }}>First paragraph, same beat as the title</p>
  <div style={{ "--i": 1 }}>CTAs</div>
</div>
```

```css
.stagger > * {
  --step: 50ms;
  animation: fadeIn 300ms var(--ease-out) both;
  animation-delay: calc(var(--step) * min(var(--i), 5));
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .stagger > * { animation-delay: 0ms; animation-name: fade; }
  @keyframes fade { from { opacity: 0; } }
}
```

`min(var(--i), 5)` makes items past the sixth share its delay, so the total stagger (the last item's start) stays near 300ms; keep the step small enough that it does. Give items different `--i` per role, not one per DOM row, and use `both` so delayed items do not flash their end state first. A parent changing an inherited variable recalculates every descendant: fine for a one-shot entrance, never for a per-frame value. Stagger is decorative, it must never block interaction while it plays.

---

## Exit without a gap

When an item is removed, take it out of flow at the moment of removal so its siblings close the gap while it fades, not after its exit ends. Motion: `AnimatePresence mode="popLayout"` with `layout` on the siblings. Without a library: read the element's offset, set `position: absolute` with that `top` and `left` (the parent needs `position: relative`), then animate it out and let siblings reflow or FLIP. A view swap in one container is the same case: the old view exits while the new one enters. When the container also resizes between two heights, animate a measured height (grid rows cover open and close only) with a strong ease-out and fade the content with a lighter curve of the same family; scale the fade with the height change, clamped to about 150-270ms, and give each view a stable key so the exit plays.

---

## Hold to confirm

For destructive actions where a plain click is too easy to fire by accident.

```css
.overlay {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 200ms var(--ease-out); /* release: snappy */
}

.button:active .overlay {
  clip-path: inset(0 0 0 0);
  transition: clip-path 2s linear;             /* press: slow and deliberate */
}

.button:active {
  transform: scale(0.97);
}
```

`linear` is correct here, the fill is a progress indicator, and progress shouldn't ease.

---

## Tab indicator with a color transition

Timing individual color transitions across a tab list never quite lands. Clip instead.

Duplicate the tab list. Style the copy as the active state, different background, different text color. Clip the copy so only the active tab shows, and animate the clip on change:

```css
.tabs-active-copy {
  clip-path: inset(0 60% 0 20%); /* driven by the active tab's position */
  transition: clip-path 250ms var(--ease-in-out);
}
```

The text and background change together, in perfect sync, because they're one element being revealed rather than two colors being interpolated.

---

## Scroll reveal

Marketing surfaces only. Don't do this to functional UI a user visits daily.

```css
.reveal {
  clip-path: inset(0 0 100% 0);
  transition: clip-path 600ms var(--ease-in-out);
}

.reveal[data-visible] {
  clip-path: inset(0 0 0 0);
}
```

Trigger with `IntersectionObserver`, or Motion's `useInView` with `{ once: true, margin: "-100px" }`. Fire it once, re-animating on every scroll-by is an interface fighting its reader.
The recipe above hides the element by default, so a script that never runs leaves the content clipped for good. Rest state is visible: apply the hidden start only under a `js` class that a script sets on `<html>` (or let `animation-fill-mode: both` hide it only during its delay), and have a script force the final state after two frames if no animation is running. Reduced motion shows the final state. After a one-time entrance ends, drop the held transform (`animation: none` plus the final values) or a hover transform stays overridden. IntersectionObserver `threshold` is a fraction of the element, so a block taller than about 6.6 viewports never reaches 0.15: use `threshold: 0` with a `rootMargin`.

Headline split into words or letters: word spans alone read fine; for letter spans mark the pieces `aria-hidden` and add one `sr-only` copy of the whole text. Pad a masked line box (`.06em .15em .14em` with an equal negative margin) so descenders and italics are not cut. Start the sequence on `document.fonts.ready` with a timeout of about 1.5 s so it never waits forever.

---

## Drag to dismiss

The gesture recipe. Springs, not durations, because the user can reverse mid-motion.

```js
// Dismiss on a flick, not just on distance
const timeTaken = Date.now() - dragStartTime.current;
const velocity = Math.abs(swipeAmount) / timeTaken;

if (Math.abs(swipeAmount) >= SWIPE_THRESHOLD || velocity > 0.11) {
  dismiss();
}
```

```js
// Set transform on the dragged element directly.
// Driving it through a CSS variable on the parent recalcs styles for every child.
element.style.transform = `translateY(${distance}px)`;
```

Four details that separate a good drag from a bad one:

- **Pointer capture** once the drag starts, so it continues when the pointer leaves the element's bounds.
- **Multi-touch protection**: `if (isDragging) return` on new touch points, or switching fingers mid-drag makes the element jump.
- **Damping past boundaries**: dragging beyond a natural edge moves the element less the further it goes. Real things slow before they stop.
- **Friction, not a wall**: allow the over-drag with rising resistance rather than refusing it.

Settle with a spring so an interrupted drag keeps its velocity:

```js
{ type: "spring", duration: 0.5, bounce: 0.2 }
```

---

## Masking a crossfade that won't settle

When two states overlap visibly during a transition and no amount of easing or duration tuning fixes it, blur the seam:

```css
.content {
  transition:
    filter 200ms ease,
    opacity 200ms ease;
}

.content.transitioning {
  filter: blur(2px);
  opacity: 0.7;
}
```

Without blur the eye reads two distinct objects swapping. Blur blends them into one perceived transformation. Keep it at or under 8px, heavy blur is expensive, especially in Safari.

---

## Programmatic, without a library

When the motion needs JS control but not a dependency, WAAPI gives you CSS-grade performance:

```js
element.animate(
  [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
  { duration: 1000, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }
);
```

Hardware-accelerated, interruptible, no bundle cost.
## Craft values
- Who caused it? Settled on load: snap into place (no first-paint animation, `initial={false}`). Caused by the user: start at once on the strong ease-out. Constant events (hover, typing, scrolling) change colour or opacity only, 150ms or less, no movement.
- Rows appearing or leaving: three beats, the same both ways. Content fades out (about 100ms), height changes (about 140ms), new content fades in (about 120ms); when adding, the row's lines appear through the height change before the text fades in. A new or merged row highlights with a colour fade to transparent over about 700ms, nothing moves. Reduced motion: every duration 0.
- Blocked action: the element shakes where it stands (`x: [0, -6, 6, -4, 4, 0]`, about 420ms) and the UI says why in text.
- Layout stability: swapping states (a label and a spinner) share one grid cell sized to the larger; reserve height for rotating text (the longest option); rest positions land on whole pixels; hold the measured height mid-ease and never jump to `auto`; unmount only after the exit finishes, with timers equal to the durations.
- Travel and blur grow with what moves, inside an 8px blur cap: travel 4px (small menu), 6px (label swap), 8px (step blocks), 16px (page sections, modal card); blur 2px (button label), 4px (panel, icon), 6px (headline text), 8px (large panel). Stagger timing: see Stagger above.
- Springs (gesture-driven only): size the bounce by the room it has. Overshoot grows with travel, roughly travel x e^(-pi(1-b)/sqrt(1-(1-b)^2)) for bounce b: bounce .35 over 100px overshoots about 7px, past a 4px inset; bounce .12 stays under a pixel. `overflow: hidden` is a backstop, not the fix.
- Collapsing a rail or panel: contents fade out together (about 80ms), the width animates (about 220ms), contents fade back in; contents stay pinned at full width so nothing reflows; never fade icons in before their text.
- Never run two unrelated motions at once in the same place.
- Charts fade in (about 80ms on a new range); bars never grow or sweep on load.
