# Animation Standards Reference

The precise values, curves, and rules behind the review. Cite these in findings instead of approximating. Distilled from Emil Kowalski's design engineering philosophy ([animations.dev](https://animations.dev/)). Checked by eval: eval-motion-craft.

## Should it animate? (frequency table)

| Frequency | Decision |
| --- | --- |
| 100+ times/day (keyboard shortcuts, command palette toggle) | No animation. Ever. |
| Tens of times/day (hover effects, list navigation) | Remove or drastically reduce |
| Occasional (modals, drawers, toasts) | Standard animation |
| Rare / first-time (onboarding, feedback, celebrations) | Can add delight |

**Never animate keyboard-initiated actions**, they repeat hundreds of times daily; animation makes them feel slow and disconnected. (Raycast has no open/close animation, correct for something used hundreds of times a day.)

Valid purposes for motion: spatial consistency, state indication, explanation, feedback, preventing jarring change. "It looks cool" on a frequently-seen element is not valid.

## Easing

Decision order:
- Entering or exiting → **`ease-out`** (starts fast, feels responsive)
- Moving / morphing on screen → **`ease-in-out`**
- Hover / color change → **`ease`**
- Constant motion (marquee, progress) → **`linear`**
- Default → **`ease-out`**

**Never `ease-in` on UI.** It starts slow, delaying the exact moment the user is watching. `ease-out` at 200ms *feels* faster than `ease-in` at 200ms.

Built-in CSS easings are too weak. Use strong custom curves:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);        /* strong ease-out for UI */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);    /* strong ease-in-out for on-screen movement */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);     /* iOS-like drawer curve (Ionic) */
```

Find curves at [easing.dev](https://easing.dev/) or [easings.co](https://easings.co/), don't hand-roll from scratch.

## Duration

| Element | Duration |
| --- | --- |
| Button press feedback | 100–160ms |
| Tooltips, small popovers | 125–200ms |
| Dropdowns, selects | 150–250ms |
| Modals, drawers | 200–500ms |
| Marketing / explanatory | Can be longer |

**Rule: UI animations stay under 300ms.** A 180ms dropdown feels more responsive than a 400ms one. Faster spinners make load feel faster (same actual time). Instant tooltips after the first (skip delay + animation) make a toolbar feel faster.

## Physicality

- **Never `scale(0)`.** Start from `scale(0.9–0.97)` + `opacity: 0`. Nothing in the real world appears from nothing.
- **Origin-aware popovers.** Scale from the trigger, not center:
  ```css
  .popover { transform-origin: var(--radix-popover-content-transform-origin); } /* Radix */
  .popover { transform-origin: var(--transform-origin); }                       /* Base UI */
  ```
  **Modals are exempt**, they appear centered in the viewport, keep `transform-origin: center`.
- **Button press feedback.** `transform: scale(0.97)` on `:active`, `transition: transform 160ms ease-out`. Subtle (0.95–0.98). Applies to any pressable element.
- Hover lift anchors `:hover` on a stationary parent and transforms a child; flag any self-hover translate (flicker loop).
- Lifting elements may ground their shadow on a stationary `::after`, animating its opacity/scale; never transition box-shadow.

## Springs

Feel natural because they simulate physics; no fixed duration, they settle on parameters. Use for: drag with momentum, "alive" elements (Dynamic Island), interruptible gestures, decorative mouse-tracking.

```js
// Apple-style (easier to reason about): recommended
{ type: "spring", duration: 0.5, bounce: 0.2 }

// Traditional physics (more control)
{ type: "spring", mass: 1, stiffness: 100, damping: 10 }
```

Keep bounce subtle (0.1–0.3); avoid bounce in most UI, reserve for drag-to-dismiss and playful interactions. Springs maintain velocity when interrupted (keyframes restart from zero), so they're ideal for gestures users may reverse mid-motion.

Mouse interactions: interpolate with `useSpring` rather than tying value directly to mouse position (direct = artificial, no momentum). Only do this when the motion is decorative.

## Interruptibility

CSS **transitions** can be interrupted and retargeted mid-animation; **keyframes** restart from zero. For anything triggered rapidly (toasts being added, toggles), transitions are smoother.

```css
/* Interruptible: good for dynamic UI */
.toast { transition: transform 400ms ease; }

/* Not interruptible: avoid for dynamic UI */
@keyframes slideIn { from { transform: translateY(100%); } to { transform: translateY(0); } }
```

Use `@starting-style` for entry without JS:

```css
.toast {
  opacity: 1; transform: translateY(0);
  transition: opacity 400ms ease, transform 400ms ease;
  @starting-style { opacity: 0; transform: translateY(100%); }
}
```

Legacy fallback: `useEffect(() => setMounted(true), [])` + `data-mounted` attribute.

## Asymmetric timing

Slow where the user is deciding, fast where the system responds.

```css
.overlay { transition: clip-path 200ms ease-out; }            /* release: fast */
.button:active .overlay { transition: clip-path 2s linear; }  /* press: slow, deliberate */
```

## Performance

- **Only animate `transform` and `opacity`**: they skip layout/paint and run on the GPU. `padding`/`margin`/`height`/`width`/`top`/`left` trigger all three rendering steps.
- **Don't drive child transforms via a CSS variable on the parent**: it recalcs styles for all children. Set `transform` directly on the element.
  ```js
  element.style.setProperty('--swipe-amount', `${d}px`); // bad: recalc on all children
  element.style.transform = `translateY(${d}px)`;        // good: only this element
  ```
- **Motion shorthands are NOT hardware-accelerated before 14.2.** `x`/`y`/`scale` run on the main thread via rAF and drop frames under load; from 14.2 they are accelerated on HTML elements, while layout animations, `onUpdate`, `transformTemplate`, inertia and per-frame motion values stay on the main thread. Use the full transform string:
  ```jsx
  <motion.div animate={{ x: 100 }} />                          // drops frames under load
  <motion.div animate={{ transform: "translateX(100px)" }} />  // hardware accelerated
  ```
- **CSS animations beat JS under load**: they run off the main thread; rAF-based animations stutter while the browser loads/scripts/paints. Use CSS for predetermined motion, JS for dynamic/interruptible.
- **WAAPI** gives JS control with CSS performance (hardware-accelerated, interruptible, no library):
  ```js
  element.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
    { duration: 1000, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
  ```
- **`height:auto` expand uses `grid-template-rows: 0fr` to `1fr`** with `min-height: 0` on the child; flag animated `height`.

## Transforms & clip-path

- **`translate` percentages** are relative to the element's own size: `translateY(100%)` moves by the element's height regardless of dimensions (how Sonner/Vaul position toasts/drawers). Prefer over hardcoded px.
- **`scale()` scales children too** (font, icons, content): a feature for press feedback.
- **3D**: `rotateX/Y` + `transform-style: preserve-3d` for depth/orbit/flip without JS.
- **`clip-path: inset(t r b l)`** is a powerful animation tool: each value eats in from that side. Uses: reveal-on-scroll (`inset(0 0 100% 0)` → `inset(0 0 0 0)`), hold-to-delete overlay, seamless tab color transitions (duplicate + clip the active copy), comparison sliders.

## Gestures & drag

- **Momentum dismissal**: don't require crossing a distance threshold: compute velocity (`Math.abs(distance)/elapsedMs`); dismiss if `> ~0.11`. A flick should be enough.
- **Damping at boundaries**: dragging past a natural edge moves less the further you go (real things slow before stopping).
- **Pointer capture** once dragging starts, so it continues when the pointer leaves bounds.
- **Multi-touch protection**: ignore extra touch points after the drag begins (`if (isDragging) return`): prevents jumps.
- **Friction over hard stops**: allow over-drag with rising resistance rather than an invisible wall (Framer Motion: `dragElastic` over `dragConstraints` alone).

## Masking imperfect crossfades

When a crossfade shows two overlapping states despite tuning easing/duration, add subtle `filter: blur(2px)` during the transition to blend them into one perceived transformation. Keep animated blur at or under 8px (heavy blur is expensive, especially Safari).

## Stagger

Stagger group entrances; 30–80ms between items. Longer delays feel slow. Stagger is decorative, never block interaction while it plays.

```css
.item { opacity: 0; transform: translateY(8px); animation: fadeIn 300ms ease-out forwards; }
.item:nth-child(2) { animation-delay: 50ms; }
.item:nth-child(3) { animation-delay: 100ms; }
@keyframes fadeIn { to { opacity: 1; transform: translateY(0); } }
```

## Composition: what moves together
Checks for a transition that moves several things, or travels far. The frequency rule still gates them: a 100+/day action gets none.

- **One lead motion.** One element carries the primary change (the panel opening, the row landing). Everything else is secondary: opacity or color only, or deferred. Two things moving at equal amplitude at once leave the eye with no target.
- **Secondary motion stays off the lead's peak.** An icon swap, badge tick or count change fired during the lead's fast middle goes unseen. Run it before the lead starts or after it settles, and never with more amplitude or a longer duration than the lead.
- **Lead, then follow.** The container moves first and its content follows 30–50ms later (inside the stagger range); a child never starts before its container. Stagger orders siblings, lead-then-follow orders parent and child.
- **Overlap exit and enter.** Start the incoming state before the outgoing one ends (starting point: the exit about 60% done), then tune in slow motion. Wait-for-exit sequencing reads as a stall on a swap the user is waiting on. Overlap keeps the exit subtree mounted (css-gotchas, mounted-through-exit) and the total under 300ms.
- **Distance sets duration.** Per-frame step = distance ÷ (duration in ms × 0.06) at 60fps. If the step exceeds the element's own size along the travel, the eye sees separate images (strobing). Move toward the top of the element's row in the duration table, or shorten the travel (fade plus a short move instead of crossing the viewport).
- **Diagonal travel arcs.** A shared-element (`layoutId`), FLIP or fly-to-target move between two points that differ on both axes glides in a straight line by default, which reads mechanical, and the faster the move the flatter it looks. Give x and y different easing (Motion: per-axis `transition={{ x: {...}, y: {...} }}`; CSS: an outer wrapper on `translateX`, an inner one on `translateY`) so the path curves. Pure horizontal or vertical moves stay straight.
- **Expected versus unexpected.** The user's own action is already anticipated: respond at once, press feedback is the only preparation. A change the user did not cause (toast, async result, remote update) has none: emerge from the edge or anchor it belongs to and settle at the slow end of its row; never pop in mid-screen.
- **Bounded overshoot.** A spring or overshoot curve on a property with a hard limit (a sheet resting on a screen edge) must not cross it: a bottom sheet that lifts past rest exposes a gap. Clamp it or use a non-overshooting curve for that property. This does not widen the bounce rule: overshoot stays limited to drag-release springs and sanctioned multi-stop squash-settles (see `../improve-animations/references/state-transition-inventory.md`).
- One entrance per container: a parent that animates in while its children also stagger in is a double entrance, a finding.
- Uniform stagger (same delay, distance, duration and easing for every item), or any stagger on a keyboard-triggered or many-times-a-day surface, is a finding; vary by role and order by importance.
- A reverse-staggered exit, an exit that fades where its entry slid, or a removed item that keeps its layout space until its exit ends (siblings jump afterwards) is a finding; exits always go together, shorter, matching the entry.
- The overlap rule above has one exception: two dense views that change size on both axes. There the old view leaves first, or two stacked copies are used so one fades while the other scales toward the new size (scaleX pulling inward when the container narrows).

## Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  .element { animation: fade 0.2s ease; } /* keep opacity/color, drop transform-based motion */
}
@media (hover: hover) and (pointer: fine) {
  .element:hover { transform: scale(1.05); } /* gate hover motion: touch fires false hovers on tap */
}
```

```jsx
const reduce = useReducedMotion();
const closedX = reduce ? 0 : '-100%';
```

Reduced motion means fewer and gentler animations, not zero, keep transitions that aid comprehension, remove movement/position changes.

## Debugging (recommend in reviews when feel is uncertain)

- **Slow motion**: bump duration 2–5× or use DevTools animation inspector. Check colors crossfade cleanly, easing doesn't stop abruptly, `transform-origin` is right, coordinated properties stay in sync.
  - When a transition looks wrong, run the slow-replay method, symptom table and library traps in `DIAGNOSTICS.md` (same folder) before judging by eye.
- **Frame-by-frame**: Chrome DevTools Animations panel reveals timing drift between coordinated properties.
- **Real devices** for gestures (drawers, swipe): connect a phone, hit the dev server by IP, use Safari remote devtools.
- **Fresh eyes next day**: imperfections invisible during development surface later.

## Cohesion

Match motion to the component's personality: playful can be bouncier; a professional dashboard should be crisp and fast. Sonner feels right partly because easing, duration, design, and even the name are in harmony, slightly slower, `ease` rather than `ease-out`, to feel elegant. Opacity + height in entering/exiting lists is trial and error; there's no formula, adjust until it feels right.
