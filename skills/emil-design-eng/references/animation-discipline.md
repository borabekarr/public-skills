---
description: "Animation discipline rules adapted from open-design: when and how to animate without slop."
tags: [animation, frontend, motion, discipline]
triggers: ["when should this animate", "animation discipline rules", "how much motion is too much"]
---
# Animation discipline

When motion earns its place and what numbers constrain it. Brand-specific
motion personality lives in the design system; this file covers whether
motion should run at all, and at what duration, easing, and accessibility floor.
Checked by eval: eval-motion-craft.

---

## When motion earns its place

Research finding (Tversky/Morrison/Bétrancourt 2002, IJHCS): animation does
**not** beat static for teaching complex systems. The single endorsed use case
is real-time spatial or temporal reorientation, page transitions, container
morphs, viewpoint changes, progress indicators.

**Animate when the user is moving through space, time, or state:**
navigation, container expansion, progress feedback, gesture follow-through.

**Don't animate to:** teach, decorate, signal "premium", or fill silence.

**No animation at all:** closing a modal that was blocking work, repeated micro-actions (checkbox tick: instant feels fast), error states (change color + icon, no shake), and tables or lists over ~50 rows (row-change animation janks).

---

## Duration thresholds

Default duration: **150 ms**, converged across Material 3, IBM Carbon, Shopify Polaris, Tailwind, and SLDS.

| Duration | Use |
|---|---|
| 50–100 ms | Instant feedback (button press, toggle commit, hover) |
| 150 ms | Default for state-confirmation |
| 200–300 ms | Entering UI (modals, sheets, dropdowns) |
| 300–500 ms | Cross-screen transitions, container morphs |
| > 500 ms | Reserved for cross-screen, staged, or platform-native transitions only |

Non-navigation microinteractions (hover, press, toggle, validation, chip selection, row expansion) must stay under 500 ms, past that the user waits on the UI rather than working through it.

- Frequent animations (hover effect seen 50×/session): stay ≤200 ms.
- Mobile: run 20–30% shorter than desktop (shorter travel distances).

---

## Curve vs spring

| Property type | Use |
|---|---|
| Opacity, color, value-between-two-known-points | Curve (cubic-bezier) |
| Position, scale, rotation, gesture-driven | Spring (physical feel) |

**Key curve values:**

- Material 3 standard: `cubic-bezier(0.2, 0, 0, 1)` (front-loaded, trailing zero settles instantly)
- Material 2 legacy: `cubic-bezier(0.4, 0, 0.2, 1)`: do not label this "M3"
- Material 3 `emphasized` is a two-segment Bézier path: cannot be replicated with a single cubic-bezier; use CSS `linear()` (Chrome 113+)

**Spring framework defaults differ:**

- motion.dev physics-mode default: ζ ≈ 0.5 (bouncy)
- React Spring `default`: ζ = 0.997 (critically damped): React Spring's `wobbly` is the feel-equivalent of motion.dev's `default`

Pick consciously, same word "default", opposite feel.

---

## Reduced motion

Every animation that translates, scales, rotates, or parallaxes must respect `@media (prefers-reduced-motion: reduce)`.

**Working rule:** strip motion-on-an-axis (translate, scale, rotate, parallax). Keep opacity/color crossfades as substitutes when a state change still needs to be conveyed. Run a substitute crossfade about 150ms on the strong ease-out curve, `cubic-bezier(0.23, 1, 0.32, 1)`, never linear: a linear crossfade leaves both states at half opacity at the midpoint, so neither reads.
- A plain fade arriving (a crossfade, or a reduced-motion substitute) uses a gentle ease-out, `cubic-bezier(0, 0, 0.58, 1)`, not the strong ease-out: with the strong curve a fade looks done in half its time.
- Under reduced motion everything that comes and goes uses one short fade: in over the popover band (200 ms), out in about 70% of that. Never keep a sheet's or page's travel duration for its fade, or the fade drags.

The View Transitions API does **not** apply `prefers-reduced-motion` automatically, add a query override on pseudo-elements or skip `startViewTransition` entirely.
- Reduced motion removes the animation: default to the static state and opt in under `@media (prefers-reduced-motion: no-preference)`, instead of declaring it and cancelling with `animation: none`. Reduced motion only changes parameters (slower loop, shorter fade): declare the animation, override under `reduce`. Nest the query inside the rule so both versions sit together.
- Never reset every animation with a global `animation-duration: 0.01ms`: some animations get more jarring. Decide per element. Keep color and background transitions, damp only movement, scale, rotation and loops, and keep the final state (never leave `opacity: 0`).
- When reduced motion removes an animation or transition, `animationend` and `transitionend` never fire. Code that waits on them to hide or remove an element must continue at once when `getAnimations()` is empty. Read `event.animation` rather than matching `getAnimations()` by name.
- Reduced motion keeps motion that carries information. A fill whose position stands for elapsed time (hold to confirm, countdown, upload) keeps its linear fill, and anything that follows the user's own hand (a dragged row, a scrubbed indicator, a slider label) keeps following. Drop only what surrounds it: press scale, settle, the animated reset. Mark such elements (for example `data-progress`) and exempt them from any rule that forces `transition-duration`, or the fill jumps to full the moment the press starts.

**WCAG calibration:**
- 2.2.2 Pause/Stop/Hide (Level A, legal floor): covers cognitive/attentional populations
- 2.3.3 Animation from Interactions (AAA): covers vestibular populations: this is a craft commitment, not a legal mandate
- 2.3.1 (Level A): no more than 3 flashes per second (photosensitive epilepsy, non-negotiable)

---

## Repeated and ambient motion

- Cap iteration count: carousels 3–5 cycles then pause; skeleton shimmer until content lands, never indefinitely.
- WCAG 2.2.2 (Level A): pause control required for any motion running >5 seconds.
- Cancel ambient motion on route change.
- Reward animations (confetti, sparkles, level-up): one-shot only, no looping timers.
- Spinners must not run indefinitely: escalate to progress/cancel states and stop at 60 s.

---

## Common mistakes (lint these)

- "Skeleton screens feel 11% faster": the cited study measured backwards-decelerating ribbed determinate progress bars (n=16). Mechanism doesn't transfer to skeletons.
- M2 easing `cubic-bezier(0.4, 0, 0.2, 1)` labelled "Material 3". M3 standard is `cubic-bezier(0.2, 0, 0, 1)`.
- Animations that *perform* a state change rather than *confirming* one that already happened. Optimistic UI first; motion second.
- More than 500 ms on any non-cross-screen transition.
- Animation as the only signal of state change: reduced-motion users miss it. Always pair with static affordance (color, position, label).
- Ignoring `prefers-reduced-motion` on transform-based animations: the highest-cost vestibular triggers.
- Curve-based animation on `transform: scale()` that should feel physical. Use a spring.
- Hero choreography in productivity tools. Motion budget belongs on functional micro-feedback, not landing-page sequences.
- Decorative motion in the working canvas of a productivity tool.
