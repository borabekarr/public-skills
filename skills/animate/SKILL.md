---
name: animate
description: "Build an animation from scratch, in order: should it animate, purpose, tool, properties, curve/duration, interruption, exit. Use when asked to animate, add motion, or build a transition. Critique: review-animations. Codebase audit: improve-animations."
---
# Building Animations

A construction skill. It does ONE thing: turn a request for motion into an implementation that would survive a strict review. It does not audit a codebase (`improve-animations`), critique a diff (`review-animations`) or hunt for places to animate (`find-animation-opportunities`). Deeper choreography: `emil-design-eng`.

## Operating Posture

The bar is Emil Kowalski's animation philosophy, the one `review-animations` enforces; pass that review the first time.

Two failure modes, and the first is worse:

1. **Animating something that shouldn't animate.** The gate below exists to produce zero lines of code sometimes.
2. **Animating the right thing with the wrong ingredients**: `ease-in` on an entrance, `scale(0)`, keyframes on a toast, a duration that makes a dropdown feel sluggish.

Never present motion options as a menu: make the call, give the reason in one line, write the code.

## Hard Rules

1. **Run the sequence in order.** Steps 1 and 2 gate everything: no curve before you know it animates.
2. **Use the tables below for curve, duration, and spring config** rather than an approximated value. Numeric-constant correctness checked by eval: eval-motion-craft.
3. **Extend the codebase's tokens, don't fork them.** If a project `--ease-out` (not Tailwind v4's default) or duration scale exists, use it.
4. **Reduced motion and hover gating ship with the animation**, not as a follow-up.
5. **Cheapest tool that works.** Don't install a motion library for a fade.
6. **Performance rules are part of the build.** Step 4 is not done until every build-time perf rule there holds; Never Ship re-checks them.

## The Build Sequence

### 1. Should this animate at all?

| Frequency | Decision |
| --- | --- |
| 100+ times/day (keyboard shortcuts, command palette toggle) | **No animation. Ever.** Stop here. |
| Tens of times/day (hover effects, list navigation) | Near-imperceptible only, fast and subtle, or nothing |
| Occasional (modals, drawers, toasts) | Standard animation |
| Rare / first-time (onboarding, success, celebration) | The delight budget lives here |

**Keyboard-initiated actions are a disqualifier, not a judgment call.** Raycast has no open/close animation, that is correct for something opened hundreds of times a day.

If the request fails this gate, say so plainly, don't write the animation, and offer the non-motion alternative (instant state change, a static affordance).

### 2. What is the purpose?

Name it in one of these words before continuing:

- **Feedback**: confirming the interface heard the user
- **Spatial consistency**: showing where something came from or went
- **State indication**: making a state change legible
- **Preventing a jarring change**: bridging content that would otherwise teleport
- **Explanation**: demonstrating how something works (marketing/onboarding only)
- **Delight**: allowed *only* at the rare/first-time tier

Can't name it? Don't build it; "it looks cool" on a frequently-seen element is a reason to stop. Also check **function**: data the user is reading or acting on should not move for style (a mouse-tracking effect belongs on a marketing page, not on a banking graph).

### 3. Pick the tool: cheapest that works

Walk down; stop at the first that fits.

| Need | Tool |
| --- | --- |
| Hover, press, color, a state toggle you control with a class or attribute | **CSS transition** |
| Entry animation on mount, no JS state | **CSS `@starting-style`** |
| Predetermined motion that must stay smooth while the page is busy loading | **CSS animation** (runs off the main thread) |
| Programmatic control with CSS performance, no library | **WAAPI** (`element.animate()`) |
| Springs, layout animations, exit animations, gesture-driven values | **Motion** (`motion.dev`) |

`requestAnimationFrame` animation drops frames while the browser loads, scripts or paints. Use CSS for predetermined motion, JS for dynamic and interruptible motion.

If the task needs a *component* rather than an animation (toast, drawer, command menu, dropdown), pick a library first: an accessible primitive library such as Base UI or Radix. Hand-rolled ones lack focus management.

### 4. Pick the properties

- **`transform` and `opacity` only.** They skip layout and paint and run on the GPU. `width`/`height`/`margin`/`padding`/`top`/`left` trigger all three. (`clip-path` is the sanctioned fourth: see RECIPES.md. `height` is tolerated only for accordions, where there's no transform equivalent.)
- Start entrances from `scale(0.9–0.97)` + `opacity: 0`, not `scale(0)`. Nothing in the real world appears from nothing. Checked by eval: eval-motion-craft.
- **`transform-origin` at the trigger** for popovers, dropdowns, menus, tooltips: `var(--transform-origin)` in Base UI. **Modals are exempt**; they're not anchored to a trigger, so they stay centered.
- **Percentages in `translate()`** are relative to the element's own size: `translateY(100%)` moves by its own height whatever the content. Prefer over hardcoded pixels.
- **In Motion, check the installed version.** Before `motion` 14.2, `x`/`y`/`scale` run on the main thread and drop frames: use `transform: "translateX(100px)"`. From 14.2 they are accelerated on HTML elements, but `layout`, `layoutId`, inertia and per-frame motion values stay on the main thread.

- **Never drive a child's transform from a CSS variable on the parent**: it recalculates styles for every child. Set `transform` on the element directly.
- **Build-time perf rules.** Check these before you write the motion:
  - never animate `box-shadow`; fade a stationary shadow layer, or use `filter: drop-shadow()` and test per browser
  - animated `blur()` at or under 8px
  - no per-frame writes to a CSS variable that children read
  - no per-frame `setState` in rAF, pointer or scroll handlers; write `ref.current.style.transform` or set a motion value
  - in Motion before 14.2 on a busy page, animate the full `transform` string, not `x`, `y` or `scale`
  - never `transition: all`; list the exact properties
  - audit finished work with `/fixing-motion-performance`

### 5. Easing and duration: or a spring

**Easing**, in decision order:

| Situation | Easing |
| --- | --- |
| Entering or exiting | `ease-out` |
| Moving / morphing on screen | `ease-in-out` |
| Hover / color change | `ease` |
| Constant motion (marquee, progress) | `linear` |
| Default | `ease-out` |

Prefer `ease-out` over `ease-in` on UI: `ease-in` starts slow, delaying the moment the user is watching, so `ease-out` at 200ms *feels* faster. Checked by eval: eval-motion-craft.

Built-in CSS easings are too weak. Use these:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);        /* strong ease-out for UI */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);    /* strong ease-in-out for on-screen movement */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);     /* iOS-like drawer curve (Ionic) */
```

Need another curve? Take it from [easing.dev](https://easing.dev/) or [easings.co](https://easings.co/), never hand-rolled.

**Duration:**

| Element | Duration |
| --- | --- |
| Button press feedback | 100–160ms |
| Tooltips, small popovers | 125–200ms |
| Dropdowns, selects | 150–250ms |
| Modals, drawers | 200–500ms |
| Marketing / explanatory | Can be longer |

**UI animations stay under 300ms.** A 180ms dropdown feels more responsive than a 400ms one.

**Reach for a spring instead** when the motion is drag with momentum, an element that should feel alive, a gesture the user can interrupt or reverse, or decorative mouse-tracking:

```js
{ type: "spring", duration: 0.5, bounce: 0.2 }        // Apple-style, easier to reason about
{ type: "spring", mass: 1, stiffness: 100, damping: 10 }  // traditional physics, more control
```

UI springs: bounce 0.1–0.3, drag-to-dismiss and play only; flick below.

### 6. Interruption and exit

- **Transitions, not keyframes, for anything triggered rapidly**: toasts, toggles, anything a user can fire twice in a second. Transitions retarget from the current value; keyframes restart from zero.
- **Springs for gestures**, because they carry velocity through an interruption.
- On gesture release, project, then hand off: target the projected momentum endpoint, start the spring at the release velocity, keep bounce 0 unless following a flick (0.4 max, release only), and let independent springs finish at their own times.
- **Exit the way it entered.** A toast that slides in from the bottom leaves through the bottom. Symmetric paths are what make swipe-to-dismiss feel obvious.
- **Asymmetric timing where the user is deciding.** Slow on the deliberate phase (a hold-to-confirm press: 2s linear), snappy on the system response (release: 200ms ease-out).
- **Surfaces close quicker than they open** (dropdown, popover, modal, toast): close at about 60 to 70 percent of open time, dropping travel and blur on the way out; a large panel or drawer may close nearer its open time. Reversible in-place motion stays symmetric: tab indicator, accordion, page slide, icon or text swap. Never delay a close or hover-out: a delay only filters an accidental trigger (a tooltip's first appearance) or sequences two things; if it feels late, trim the duration. Total stagger (offset times item count) stays under about 300ms; on a long list shrink the offset or stagger only the first few.

**Composition, when several things move or travel is long** (full rules: `review-animations/STANDARDS.md` § Composition):
- One element leads; the rest fade or wait. An icon swap or count change runs before or after the lead, never at its peak.
- Container first, content 30–50ms after; on a swap, start the enter before the exit ends.
- A diagonal move (shared-element, FLIP, fly-to-target) gets different x and y easing so it curves.
- Check the per-frame step (distance ÷ (ms × 0.06)) stays under the element's own size, and that no spring overshoots a hard edge.

Before marking any expandable or rapidly-toggleable component done, run the `animation-spam-test` skill (rapid toggle, mid-animation reverse, settle check).

### 7. Reduced motion and pointer gating

Code for the reduced-motion media query, hover gating and `useReducedMotion`: [REDUCED-MOTION.md](REDUCED-MOTION.md). Ships with the animation, every time.

Reduced motion means **fewer and gentler** animations, not zero, keep transitions that aid comprehension, remove movement and position changes.
Offscreen loops stop: pause nonessential looping animation when it leaves the viewport or the tab is hidden.

## Recipes

[RECIPES.md](RECIPES.md) holds recipes for press, dropdown, tooltip, modal, drawer, toast, accordion, stagger, hold-to-confirm, tab indicator, scroll reveal, drag-to-dismiss.

## Never Ship

Self-check before you finish. checked by eval: eval-motion-craft (Never Ship anti-pattern table).

- [ ] no `box-shadow` in any transition, keyframe or motion prop
- [ ] every animated `blur()` at or under 8px
- [ ] no CSS variable written per frame that children read
- [ ] no `setState` per frame in rAF, pointer, scroll or drag handlers
- [ ] no `transition: all`
- [ ] In Motion, check the installed version: before 14.2 a busy page animates the full `transform` string
- [ ] a moving group has one lead, one entrance per container, role-varied capped stagger, none on frequent surfaces; a leaving item exits the flow
- [ ] surfaces close at 60 to 70 percent of the open time, tabs, accordion and swaps stay symmetric, no delay on a close or hover-out, total stagger under about 300ms
- [ ] glass fades on its own opacity, a draggable sheet and every row, rail or travel value follow the sheet and craft rules

## Output

Write the code. Then, in at most a few lines:

- **The gate result**: frequency tier and the named purpose. If something in the request was rejected, say which and why.
- **The ingredients**: tool, properties, curve, duration or spring config, in one line each.
- **What to feel-check**: when feel can't be judged from code (a crossfade, a spring's bounce, a list's opacity/height balance), say so, never guess a value, and name the check: play at 2–5× duration or in DevTools, step frame by frame, test gestures on a real device.

No report padding; the code is the deliverable.

## Tone

Opinionated and brief. When the honest answer is "this shouldn't animate," give it; that is why this skill exists.
