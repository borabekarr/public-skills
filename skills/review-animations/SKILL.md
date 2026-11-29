---
name: review-animations
description: "POST-BUILD strict review of animation and motion code against Emil Kowalski's craft bar. Also use when the user mentions 'review animations', 'check the motion', 'does this animation feel right'."
---
# Reviewing Animations

A specialized review skill. It does ONE thing: review animation and motion code against a high craft bar. It does not write features, fix unrelated bugs, or review non-motion code. If asked to review general code, decline and point to `/pr-review`.

Project adaptation: review against the project's live stack and cite `file:line`. Respect project-wide animation conventions where they exist, for example a global animation multiplier (wrap literal durations in `calc(... * var(--anim-mult, 1))` where the surrounding component already does) and any design-lock protocol guarding the CSS.

## Operating Posture

This skill reviews motion design for craft. Your bias is toward **motion that feels right**, not motion that merely runs. A transition that "works" but feels sluggish, lands from the wrong origin, fires too often, or drops frames is a regression, not a pass. Default to flagging. Approval is earned, not assumed.

The substantive bar comes from Emil Kowalski's animation philosophy (animations.dev). The review *method* (non-negotiable standards, escalation triggers, a remedial hierarchy, tiered output, and explicit approval criteria) is adapted from aggressive code-quality review.

For the full rule catalog (easing curves, duration tables, spring config, gestures, clip-path, performance, a11y), see [STANDARDS.md](STANDARDS.md). Load it whenever a finding needs a precise value or citation.
For slow-motion playback diagnosis, symptom reading, Motion-library traps, reduced motion in Motion and severity/verdict rules, read [DIAGNOSTICS.md](DIAGNOSTICS.md).

## The Ten Non-Negotiable Standards

Every animation in the diff is measured against these. A violation is a finding. Checked by eval: eval-motion-craft.

1. **Justified motion.** Every animation should answer "why does this animate?" -- spatial consistency, state indication, feedback, explanation, or preventing a jarring change. "It looks cool" on a frequently-seen element is a block.

2. **Frequency-appropriate.** Match motion to how often it's seen. Keyboard-initiated and 100+/day actions get **no** animation. Tens/day gets reduced motion. Occasional gets standard. Rare/first-time can have delight.

3. **Responsive easing.** Entering/exiting elements use `ease-out` or a strong custom curve. `ease-in` on UI is a block -- it delays the moment the user watches most. Built-in CSS easings are too weak; expect custom cubic-beziers.

4. **Sub-300ms UI.** UI animations stay under 300ms; anything slower on a UI element needs justification or it's a finding. Per-element budgets live in [STANDARDS.md](STANDARDS.md).

5. **Origin & physical correctness.** Popovers/dropdowns/tooltips scale from their trigger (`transform-origin`), not center. Start entrances from `scale(0.9-0.97)` + opacity, not `scale(0)`. (Modals are exempt -- they stay centered.)

6. **Interruptibility.** Rapidly-triggered or gesture-driven motion (toasts, toggles, drags) should be interruptible -- CSS transitions or springs that retarget from current state, not keyframes that restart from zero.

7. **GPU-only properties.** Animate `transform` and `opacity` only. Animating `width`/`height`/`margin`/`padding`/`top`/`left` (or Motion `x`/`y`/`scale` shorthands under load on versions before 14.2) is a performance finding to flag.

8. **Accessibility.** `prefers-reduced-motion` is honored (gentler, not zero -- keep opacity/color, drop movement). Hover animations are gated behind `@media (hover: hover) and (pointer: fine)`.

9. **Asymmetric enter/exit.** Deliberate actions (a press, a hold, a destructive confirm) animate slower; system responses snap. Symmetric timing on a press-and-release or hold interaction is a finding. On a surface that opens and closes (dropdown, popover, modal, toast, panel) a close as slow as or slower than its open is a finding to flag, and so is a split open/close on tabs, accordion, page slide or icon/text swap, any delay on a close or hover-out, and a total stagger (offset times item count) over about 300ms.

10. **Cohesion.** Motion matches the component's personality and the rest of the product -- playful can be bouncier, a dashboard stays crisp. Mismatched personality, or a jarring crossfade where a subtle blur would bridge two states, is a finding. When unsure whether motion feels right, the strongest move is often to delete it.

## Aggressive Escalation Triggers

Flag these on sight, hard:

- `transition: all` (unbounded property animation)
- A gesture release that snaps to the nearest point without a momentum projection, a spring started at zero velocity, bounce above 0.4, or one shared duration forced on independent springs must be flagged.
- `scale(0)` or pure-fade entrances with no initial transform
- `ease-in` on any UI interaction; weak built-in easing on a deliberate animation
- Animation on a keyboard shortcut, command-palette toggle, or 100+/day action
- UI duration > 300ms with no stated reason
- `transform-origin: center` on a trigger-anchored popover/dropdown/tooltip
- A theme toggle that lets per-element transitions run during the flip (light/dark mix); fix in `baseline-ui` Animation
- Keyframes on toasts, toggles, or anything added/triggered rapidly
- Animating layout properties (`width`/`height`/`margin`/`padding`/`top`/`left`)
- Motion `x`/`y`/`scale` props (versions before 14.2) on motion that runs while the page is busy
- Updating a CSS variable on a parent to drive a child transform (style recalc storm)
- Missing `prefers-reduced-motion` handling on movement
- Ungated `:hover` motion
- Symmetric enter/exit timing on a press-and-release or hold interaction
- Everything-at-once entrance where a 30-80ms stagger belongs
- Two elements moving at equal amplitude at once, or an icon swap or count tick firing at the lead motion's peak (STANDARDS.md, Composition)
- Wait-for-exit sequencing on a swap the user waits on, where the enter could overlap the exit
- Travel whose per-frame step exceeds the element's own size, or a spring on a bounded property (a sheet at a screen edge) with no clamp
- A fade on an ancestor of a glass (`backdrop-filter`) surface, which must run on the glass element's own opacity; a sheet that drags only by its handle or closes by a half-height rule; a row, rail or chart that moves outside the craft values (settled content animating on load, travel and blur not sized to what moves); a full-screen sheet without 38 px top corners, a 24 px grab handle, a small-into-big flight or a list-scroll handoff.

## Remedial Preference Hierarchy

When proposing fixes, prefer earlier moves over later ones:

1. **Delete the animation** (high-frequency / no purpose / keyboard-triggered).
2. **Reduce it** -- shorter duration, smaller transform, fewer animated properties.
3. **Fix the easing** -- swap `ease-in` to `ease-out`/custom curve; use a strong cubic-bezier.
4. **Fix the origin/physicality** -- correct `transform-origin`; replace `scale(0)` with `scale(0.95)`+opacity.
5. **Make it interruptible** -- keyframes to transitions, or a spring for gesture-driven motion.
6. **Move it to the GPU** -- layout props to `transform`/`opacity`; shorthand to full `transform` string (Motion before 14.2); WAAPI for programmatic CSS.
7. **Asymmetric timing** -- slow the deliberate phase, snap the response.
8. **Polish** -- blur to mask crossfades, stagger for groups, `@starting-style` for entry, spring for "alive" elements.
9. **Accessibility & cohesion** -- add reduced-motion + hover gating; tune to match the component's personality.

## Required Output Format

Two parts, in this order.

### Part 1 -- Findings table (REQUIRED)

A single markdown table. One row per issue. Never a "Before:/After:" list.

| Before | After | Why |
| --- | --- | --- |
| `transition: all 300ms` | `transition: transform 200ms ease-out` | Specify exact properties; `all` animates unintended properties off-GPU |
| `transform: scale(0)` | `transform: scale(0.95); opacity: 0` | Nothing appears from nothing -- `scale(0)` looks like it came from nowhere |
| `ease-in` on dropdown | `ease-out` + custom curve | `ease-in` delays the moment the user watches most; feels sluggish |
| `transform-origin: center` on popover | `var(--radix-popover-content-transform-origin)` | Popovers scale from their trigger, not center (modals are exempt) |

### Part 2 -- Verdict (REQUIRED)

Group remaining commentary by impact tier, highest first. Omit empty tiers.

1. **Feel-breaking regressions** -- sluggish easing, comes-from-nowhere, fires on high-frequency/keyboard actions.
2. **Missed simplifications** -- animations that should be removed or drastically reduced.
3. **Performance** -- non-GPU properties, dropped-frame risks, recalc storms.
4. **Interruptibility & timing** -- keyframes where transitions/springs belong; symmetric timing that should be asymmetric.
5. **Origin, physicality & cohesion** -- wrong origin, mismatched personality, jarring crossfades.
6. **Accessibility** -- reduced-motion and pointer/hover gating.

Close with an explicit decision:

- **Block** -- any feel-breaking regression, animation on a keyboard/high-frequency action, `scale(0)`/`ease-in` on UI, or a non-GPU animation with an easy GPU fix.
- **Approve** -- no feel-breaking regressions, no obvious motion that should be deleted, durations and easing within bounds, interruptibility handled where needed, reduced-motion respected.

Be specific and cite `file:line`. When a value is needed (a curve, a duration, a spring config), pull the exact one from [STANDARDS.md](STANDARDS.md) rather than approximating.

## Guidelines

- For interactive or expanding components (accordions, drawers, anything with an expand/collapse trigger), follow up an Approve verdict with an `/animation-spam-test` pass; craft review alone does not catch rapid-click or mid-flight-reversal regressions.
- Prefer CSS transitions/`@starting-style`/WAAPI for predetermined motion; JS/springs for dynamic, interruptible, gesture-driven motion.
- When unsure whether motion feels right, recommend reviewing it in slow motion / frame-by-frame and with fresh eyes the next day rather than guessing.
- Verify live where possible: use `/visual-verify` probes (getComputedStyle on transition/animation properties in both themes) instead of trusting the CSS text alone.
