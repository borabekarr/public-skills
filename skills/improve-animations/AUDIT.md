---
stages-exempt: audit: sole audit stage file of motion
---
# Animation Audit Playbook

The eight audit categories, what to look for in each, and the exact target values to cite in findings and plans. Distilled from Emil Kowalski's design engineering philosophy ([emilkowal.ski](https://emilkowal.ski/)). Cite values from here rather than approximating. Shares its bar with `../review-animations/STANDARDS.md`; keep the two in sync when values change. Checked by eval: eval-motion-craft.

## Per-component table (mandatory, fill before any category below)

Full protocol: `references/state-transition-inventory.md`. Exact column
set, one row per transition:

`Component | From State | To State | Trigger | Animated? | Easing Token | Duration Token | Skip Reason | Notes`

**A report missing this table for every component in scope is an invalid run and must be
redone.** Legitimate Skip Reasons: per-keystroke text updates, a failed 100+/day frequency
gate, and the `prefers-reduced-motion` path. `Animated? yes` is proven only by a live probe
(computed style at the state flip, or a Playwright transition assertion), never by grepping
source for a `transition`/`@keyframes` declaration.

## 1. Purpose & frequency

Every animation must answer "why does this animate?": spatial consistency, state indication, feedback, explanation, or preventing a jarring change. "It looks cool" on a frequently-seen element is not a purpose.

| Frequency | Decision |
| --- | --- |
| 100+ times/day (keyboard shortcuts, command palette toggle) | No animation. Ever. |
| Tens of times/day (hover effects, list navigation) | Remove or drastically reduce |
| Occasional (modals, drawers, toasts) | Standard animation |
| Rare / first-time (onboarding, feedback, celebrations) | Can add delight |

Functional data (charts, tables, numbers, dashboards the user reads or acts on) gets no entrance animation. Keep a number ticking from old to new only when it shows a real change on a user action; redrawing on every mount or refresh is decoration. A rare first-time moment (onboarding, empty state, success) keeps its delight budget. Marketing pages get more latitude (an explanation, one hero entrance), but a reveal on every section still fails.

When a fix is "reduce", shrink the same motion; do not swap in a different one. Starting values:

| Found | Becomes |
| --- | --- |
| Hover lift, scale or growing shadow, seen tens of times a day | A color or opacity shift, up to 150ms, `ease` |
| A slide or scale entrance on a surface used often | A 150ms `ease-out` opacity fade |
| Duration above the top of its duration-table row (small UI 300ms; modals and drawers keep 200-500ms) | Inside its row, same curve |
| Per-item stagger above 80ms or group total above 300ms | 30ms steps, or no stagger and one group fade |
| A looping pulse, shimmer or glow on something always on screen | One run, or the still end state |

Once a reduced version is too small to carry its purpose, delete it.

Hunt for: animations on keyboard-initiated actions, command palettes with open/close transitions (Raycast has none, correct), tab switches, segmented controls and in-app route transitions that slide or crossfade, decorative motion on list items or hover states hit constantly, a scroll reveal on every section (`whileInView`, IntersectionObserver classes, AOS), hover scale on cards that are not the primary action, pulsing badges, glowing borders or spinning icons that are not loaders, charts that redraw from zero on mount, numbers that count up on page load, table rows that animate in on load, spinners or skeleton shimmer on content that resolves in under 300ms. The strongest fix is often **delete the animation**.

- Hunt for: a modal, dropdown or toast that closes as slowly as it opens, tabs or an accordion split into slow-open and fast-close, a delay on a close or hover-out, and a stagger whose offset times item count runs past about 300ms.
- Hunt for: a parent that animates in while its children also stagger in, the same delay and distance on every item, any stagger on a keyboard-triggered or many-times-a-day surface, a reverse-staggered exit, and a removed item that keeps its layout space until its exit ends.

## 2. Easing & duration

Decision order for easing:

- Entering or exiting → **`ease-out`** (starts fast, feels responsive)
- Moving / morphing on screen → **`ease-in-out`**
- Hover / color change → **`ease`**
- Constant motion (marquee, progress) → **`linear`**
- Default → **`ease-out`**

**`ease-in` on UI is always a finding**: it starts slow, delaying the exact moment the user is watching. Built-in CSS easings are too weak for deliberate motion; plans should introduce strong custom curves (as tokens, matching repo conventions):

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);        /* strong ease-out for UI */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);    /* strong ease-in-out for on-screen movement */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);     /* iOS-like drawer curve */
```

Duration budgets: **UI animations stay under 300ms**:

| Element | Duration |
| --- | --- |
| Button press feedback | 100-160ms |
| Tooltips, small popovers | 125-200ms |
| Dropdowns, selects | 150-250ms |
| Modals, drawers | 200-500ms |
| Marketing / explanatory | Can be longer |

Hunt for: `ease-in` anywhere, bare `ease`/`linear` on entrances, durations > 300ms on UI elements, tooltip delay + animation on every tooltip in a toolbar (after the first, they should be instant).

## 3. Physicality & origin

- **Never `scale(0)`**: nothing in the real world appears from nothing. Target: `scale(0.9 to 0.97)` + `opacity: 0`.
- **Popovers/dropdowns/tooltips scale from their trigger**, not center:
  ```css
  .popover { transform-origin: var(--radix-popover-content-transform-origin); } /* Radix */
  .popover { transform-origin: var(--transform-origin); }                       /* Base UI */
  ```
  **Modals are exempt**: they appear centered; `transform-origin: center` is correct there. Do not report it.
- **Press feedback**: `transform: scale(0.97)` on `:active` with `transition: transform 160ms ease-out`. Keep it subtle (0.95 to 0.98).
- **Hover lift anchors `:hover` on a stationary parent** and transforms a child; flag any self-hover translate (flicker loop).
- **Lifting elements ground their shadow on a stationary `::after`**, animating its opacity/scale; never transition box-shadow.

- **Composition** (`review-animations/STANDARDS.md` § Composition): one lead motion per transition, nothing changing at its peak, container before content, enter overlapping exit on swaps, diagonal moves curved by split x/y easing, per-frame step under the element's size, no spring past a hard edge.

Hunt for: `scale(0)`, pure-fade entrances with no initial transform, `transform-origin: center` (or none) on trigger-anchored elements, pressable elements with no press feedback, self-hover translates, transitioned `box-shadow`, two elements moving at equal amplitude at once, `AnimatePresence mode="wait"` on a swap the user is waiting on, `layoutId`/FLIP moves with one shared easing on both axes.

## 4. Interruptibility

CSS **transitions** retarget from the current state mid-animation; **keyframes** restart from zero. Anything triggered rapidly or reversible mid-motion (toasts stacking, toggles, drags, expand/collapse) must use transitions or springs.

- Entry without JS: `@starting-style` (legacy fallback: a `data-mounted` attribute set in `useEffect`).
- Gesture-driven motion should use springs: they carry velocity when interrupted.
- Spring configs, Apple-style (recommended): `{ type: "spring", duration: 0.5, bounce: 0.2 }`. Keep bounce subtle (0.1 to 0.3); reserve visible bounce for drag-to-dismiss and playful moments.
- **Asymmetric timing**: deliberate phases (press, hold, destructive confirm) animate slower; the system's response snaps. Symmetric timing on press-and-release is a finding.

Hunt for release handlers that ignore the projected momentum endpoint, springs started without release velocity, and bounce above 0.4 (the release ceiling; 0.1 to 0.3 stays the default).

Hunt for: `@keyframes` on toasts/toggles/rapidly-triggered UI, gesture handlers that tween with fixed-duration keyframes, drags without velocity-based dismissal (dismiss on `Math.abs(distance)/elapsedMs > ~0.11`, not distance thresholds alone), hard stops at drag boundaries instead of rising friction (Framer Motion: `dragElastic` over `dragConstraints` alone).

## 5. Performance

- **Animate `transform` and `opacity` only.** `width`/`height`/`margin`/`padding`/`top`/`left` trigger layout + paint + composite.
- **`transition: all`** animates unintended properties off-GPU: always a finding.
- **`height:auto` expand uses `grid-template-rows: 0fr` to `1fr`** with `min-height: 0` on the child; flag animated `height`.
- **Motion `x`/`y`/`scale` shorthands before 14.2 are not hardware-accelerated**: they run on the main thread and drop frames under load; from 14.2 they are accelerated on HTML elements, while layout animations, `onUpdate`, `transformTemplate`, inertia and per-frame motion values stay on the main thread, and 14.7.1 demotes a transform to the CPU when a layout animation interrupts it. Target: the full transform string, `animate={{ transform: "translateX(100px)" }}`.
- **Don't drive child transforms via a CSS variable on the parent**: it recalcs styles for all children. Set `transform` directly on the element.
- CSS (and WAAPI) beat rAF-based JS under load: use CSS for predetermined motion, JS/springs for dynamic and gesture-driven motion.
- Keep transition-time `filter: blur()` at or under 8px: heavy blur is expensive, especially in Safari.

- Hunt for: `transition: all`, animated layout properties (including `height`), Motion shorthand props on busy pages (installed version below 14.2), `layout` or `layoutId` animations on busy pages (they stay on the main thread in every version), `setProperty('--x', …)` driving child transforms, rAF loops doing what CSS could.
- Hunt for: a fade on an ancestor of a `backdrop-filter` element (read each blurred element's parent chain for opacity under 1), a sheet or drawer that drags only by its handle or closes by a half-height rule, and rows, rails or charts that move outside the craft values, and a full-screen sheet without 38 px top corners, a 24 px grab handle, a small-into-big flight or a list-scroll handoff.

## 6. Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  .element { animation: fade 0.2s ease; } /* keep opacity/color, drop movement */
}
@media (hover: hover) and (pointer: fine) {
  .element:hover { transform: scale(1.05); } /* touch fires false hovers on tap */
}
```

Reduced motion means fewer and gentler animations, **not zero**: keep transitions that aid comprehension, remove position changes. In JS: `useReducedMotion()` and branch transform values.

Hunt for: movement with no `prefers-reduced-motion` handling, ungated `:hover` motion, reduced-motion implementations that nuke all feedback.

## 7. Cohesion & cross-component consistency sweep

Runs once, after every per-component table (category above) is collected, over the full
set, not per component. Motion should match the product's personality (playful can be
bouncier, a dashboard stays crisp); mismatched personality across components is a finding.

Compare across every audited component's table:

- **Easing tokens**: does the same interaction class (hover, press, entrance, exit, expand,
  collapse) use the same Easing Token everywhere? A dropdown on `--ease-out` and a popover
  on a hand-typed near-identical cubic-bezier for the same interaction class, with no
  documented reason, is a finding.
- **Duration bands**: does the same interaction class stay within the same duration token
  band across components? A state change at 150ms in one component and 280ms in another
  with no stated reason is a finding.
- **Movement-direction conventions**: do popovers/dropdowns/tooltips consistently scale
  from their trigger (not center, modals exempt), and do panels/drawers consistently enter
  from the same edge for the same role across the app?
- **Transform/opacity-only sweep**: any row in any table animating a layout property
  (`width`/`height`/`margin`/`padding`/`top`/`left`) instead of `transform`/`opacity`
  without a Notes justification is a finding, cite the row.
- **Literal-vs-exact-token sweep**: any row using a hardcoded timing or easing literal
  where an exact motion token already exists for that value is a finding. Policy: a
  literal stays only when no exact token exists; if an exact token exists, it must
  convert. Approximate matches ("close enough" to an existing token) are consolidation
  candidates, not violations, list separately.

Hunt for: duplicated near-identical easings/durations across components, one bouncy
component in a crisp app, list/grid entrances with no stagger (30-80ms belongs there),
crossfades that visibly double-expose (mask with `filter: blur(2px)`), layout-property
animation with no Notes justification, hardcoded literals where a token already exists.

## 8. Missed opportunities (table-driven)

Runs once over the full set of collected tables, not per component. A missed opportunity
is any row where `Animated?` is `no` and the `Skip Reason` is weak or missing: a
per-keystroke update, a failed frequency gate, and the reduced-motion path are the only
legitimate skips (see the mandatory table section above). Everything else with `no` and a
thin or absent Skip Reason goes in this list.

For each: cite the exact table row (Component, From State, To State, Trigger), state why
the current Skip Reason is weak or missing, and note whether the transition is a routine
state change (compacting, expanding, dragging) or a rare high-emotion moment (first-run,
success, celebration) since severity differs. Report every qualifying row, not a curated
handful, since the table makes the full set enumerable rather than a wishlist.
