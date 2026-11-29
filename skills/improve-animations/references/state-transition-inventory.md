---
name: state-transition-inventory
description: Canonical state-and-transition enumeration protocol for components before any animation build or audit. Mandatory output table, animate-by-default rule, live-verification contract. Consumed by find-animation-opportunities, improve-animations, emil-design-eng.
metadata:
  type: reference
  tags: [animation, motion, state-machine, enumeration, verification]
tags: [animation, motion, state-machine, enumeration, verification]
related: [frontend/animation-vocabulary, motion/apple-physics-to-web, emil-design-eng]
---

# State Transition Inventory

Checked by eval: eval-react-rules.

Single source of truth for enumerating a component's states and transitions before any
motion code or animation audit runs. Ports and extends the Interaction Breakdown protocol
in `emil-design-eng/SKILL.md` from element-level to state-machine level. Consumed by
`find-animation-opportunities`, `improve-animations`, and `emil-design-eng` as a mandatory
first phase. This file is reference material for skills, not narrative for a human reader.

---

## Enumeration Protocol

1. **List every element** that enters, exits, changes state, or responds to input:
   container, triggers, popovers, list items, icons, labels, overlays. One line each, in
   DOM/interaction order (element-level, from the Interaction Breakdown).
2. **List every state that actually applies** to the component from this vocabulary: idle,
   hover, press, focus, waiting, done, expanded, collapsed, dragging, sliding, error, empty,
   loading. Drop states that do not apply; do not invent states outside this list without
   naming the custom addition explicitly (for example a component-specific
   waiting-compact or done-expand state).
3. **List every transition between the applicable states.** A transition is any state-to-
   state edge the component can actually traverse, not every mathematically possible pair.
4. **Reuse the fixed Motion vocabulary** (hover, press, entrance, exit, focus, stagger) for
   the generic cases; add named custom states only where a component actually has them.
5. Resolve any loosely-described effect via the Reverse Lookup Protocol in
   `../../emil-design-eng/references/animation-vocabulary.md` before filling the table.
6. Only after the full enumeration is filled in does implementation begin.

## Mandatory Output Table

One row per transition. Exact column set:

`Component | From State | To State | Trigger | Animated? | Easing Token | Duration Token | Skip Reason | Notes`

**A report missing this table for every component in scope is an invalid run and must be
redone.** Consuming skills quote this rule verbatim rather than restate it. The Notes
column records any justified exception (for example a layout-property animation instead
of transform/opacity, see Live Verification below).

**Row granularity: one row per state edge, not per animated channel.** A single transition
that moves width, background, and a child icon on different timings is ONE row; the
per-channel timings go in Notes. Exploding channels into separate rows inflates the table
without improving coverage.

**Duration Token column vocabulary.** Use exactly one of: the token name when the value
resolves to a `var(--duration-*)`; `<Nms> literal (no token)` when no token carries that
value; or `<Nms> literal (UNWIRED: --token-name exists)` when a token holds that exact value
but the rule does not reference it. The third case is a finding, not a note: an exact token
exists and is going unused, which is how a library drifts into many spellings of one value.

## Animate-by-Default

A state change is by definition a clarifying change: hover, click, waiting, done,
compacting, expanding, dragging, sliding all get an animation by default. Every
enumerated transition is animated unless the row carries a written Skip Reason.

Legitimate skip reasons: per-keystroke text updates, high-frequency toggles that fail the
frequency gate (100+ times/day per the animation vocabulary), and the
`prefers-reduced-motion` path (reduced motion drops the animation, it is not itself a
skip of the transition's existence). Restraint language such as "the best animation is no
animation" applies only to decoration, never to a state transition; a state transition
without an animation always needs a Skip Reason entry.

## Live Verification

An "Animated? yes" claim is proven only by a live browser probe: computed style read at
the moment of state flip, or a Playwright transition assertion. Grepping source for a
`transition` or `@keyframes` declaration never proves a claim; the declaration can exist
and still not fire (see Gotchas below).

**When no browser is reachable, mark the row UNVERIFIED and say why.** Never downgrade to a
source-read and call it verified, and never guess. UNVERIFIED is an honest, useful result;
a source-inferred "yes" is the exact failure this contract exists to prevent. A run whose
rows are all UNVERIFIED still delivers its table and its findings, and it names the blocker
so the next run can clear it.

Preferred probe route (2026-08-17+): `playwright-cli` via Bash (eval/getComputedStyle). Fallback: drive
`playwright-core` directly from Node against the bundled chromium (binary lives under
`~/.cache/ms-playwright/chromium-<build>/chrome-linux64/chrome`, launched with no `channel`
option). Write the script outside the target repo.

Requirements the probe must confirm:

- Durations and easings resolve to `var(--duration-*)` and `var(--ease-*)` motion tokens,
  never hardcoded literals. Where the target codebase wraps timing in `var(--anim-mult)`
  (some projects do), the duration must be wrapped too so the global slow-down toggle works.
- Default animated properties are transform and opacity only (GPU-compositable, skip
  layout and paint). Animating a layout property (width, height, top, left, margin,
  padding) is a justified exception, recorded in the table's Notes column with the reason.
- The `prefers-reduced-motion` path is probed once with the media feature emulated; the
  transition must drop nonessential motion under that emulation. A transition that ignores
  reduced-motion is a defect, not a pass.

### Numeric bands (state verbatim, do not paraphrase)

- Duration bands: **150ms** state changes, **200ms** popovers/tooltips, **300ms**
  overlays/modals. **0ms** default applies to decoration only, never to a state transition.
- Easing family: **ease-out**, canonical curve `cubic-bezier(0.23, 1, 0.32, 1)`. Bounce and
  elastic are banned for entrance, exit, and state-change transitions.
- Overshoot is allowed only as a sanctioned multi-stop positional squash-settle with
  per-stop easing, never as a bounce easing applied across a whole transition.
- Springs are scoped to gesture-driven interactions:
  drag, dismiss, swipe. Every other transition stays on the ease-out default.

## Gotchas (fold into every consuming run)

- **Exit animations need the subtree mounted.** A conditionally-unmounted node
  (`{open && <X/>}`) has nothing left to animate when the boolean flips; keep the subtree
  mounted and drive open/closed with state classes, wiring every duration through
  `calc(<ms> * var(--anim-mult,1))`.
- **The transition shorthand replaces, not merges.** A higher-specificity rule's
  `transition:` list fully discards a lower-specificity rule's list rather than combining
  with it. Before adding a new animated property, check for an existing `transition`
  shorthand on the same element and re-declare every property already transitioned.
- **Multi-stop keyframes need per-stop easing.** A single global easing across 3+ keyframe
  stops zeroes velocity at each stop and pops on frame 0. Set
  `animation-timing-function` inside each stop, never one easing for the whole keyframe.
- **Playwright tolerance, not exact equality.** `animations: 'disabled'` freezes CSS only,
  not rAF/`Math.random()` loops. A transitioned value read right after the window can
  settle near 1 (0.999881), not at 1; assert with tolerance or wait transition-time plus a
  buffer before an exact-value assertion.
- Never write the token pair as a single slash-joined glob inside a CSS comment; state
  the two token families with "and" instead of a slash to avoid an early comment close.
