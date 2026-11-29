---
name: hover-interaction-rules
description: Hover interaction rules for React web, mistargeting from reveal-on-hover, anchoring elements across hover states, effect timing taxonomy (instant/delayed/ramp), composite hover regions, and hover padding between list rows. Adapted from Apple's visionOS gaze-hover and spatial UI guidance, translated to cursor-driven web hover.
metadata:
  type: reference
  tags: [hover, interaction, accessibility, motion, react]
tags: [hover, interaction, accessibility, motion, react]
triggers: ["hover state design rules", "mistargeting from reveal-on-hover", "hover padding between list items"]
---
# Hover Interaction Rules

Source material describes eye-gaze hover on visionOS and spatial hover geometry, both translate directly to cursor hover on web, since both are "an effect that plays when attention rests on an element without a click." Gaze-specific mechanics (privacy-isolated hover detection, look-to-scroll) are dropped; the timing, anchoring, and geometry rules carry over unchanged. Checked by eval: eval-design-principles.

All rules here assume hover styles are gated behind `@media (hover: hover)` (and ideally `(pointer: fine)`), so touch devices, which have no true hover state and would otherwise get a hover effect stuck "on" after a tap, never receive them.

---

## Reveal-on-Hover Causes Mistargeting
Revealing a control directly under the cursor (a delete/action button that fades in only on hover, positioned exactly where the cursor already is) draws the cursor toward it and invites accidental activation, the classic row-action-button problem, where hovering a list row to read it ends in an accidental delete click.

Fix: fade the action in **partially** on hover of the row/container, then to **full opacity** only once the cursor is actually over the action element itself. The two-stage reveal keeps the row scannable without inviting a stray click, and the action is never at full strength until the cursor is deliberately on it.

## Anchoring Elements in Hover States
Keep part of the view visually identical between the resting and hovered states. A shared, static element (a title, an icon, a label) acts as an anchor that tells the user "this is the same thing, just showing more" rather than "this is a different element."

Never shift existing text on hover, if hover reveals additional content, add it below/beside the existing text or reveal it from a fixed anchor point, don't push the original text to a new position. Shifting text mid-read interrupts reading and reads as instability rather than progressive disclosure.

## Hover Must Start From a Visible Element
An element with zero resting-state affordance (nothing visible until hover) is undiscoverable, there's no hint it's there to hover over in the first place. Every hover-revealed element needs a visible anchor at rest: reveal a hidden control (a resize handle, a secondary action) *from* something already on screen (a corner, an icon, a row), never from empty space.

## Effect Timing Taxonomy
Three timing buckets cover nearly all hover effects; pick by what the effect is for:

- **Instant**: fires immediately on hover. Use only for small, non-interactive contextual info (a timestamp appearing on a scrubber, an inline hint icon). Because it's immediate, it must be small enough not to distract from a cursor just passing through.
- **Delayed**: a short pause before anything appears. Use for tooltips: the delay lets a fast, deliberate click through the element register without the tooltip popping in first, and only shows the tooltip when the cursor visibly lingers.
- **Ramp**: a slow ease-in start that then springs quickly to completion. Use when hover expands an element to reveal more content (a card growing, a panel expanding). The slow start signals "this is about to grow" without committing to the full expansion until intent is clear (cursor stays put); the quick spring finish keeps it from feeling sluggish once triggered. Curve shape: slow ease-in, then a quick spring snap to the end state.

Note: the ramp curve itself (values, spring config) is emil-design-eng's vocabulary, this file names when to use a ramp, not its exact easing/spring parameters; don't duplicate those values here, cross-link instead.

## Keep Effects Small and Subtle
For high-traffic targets, toolbar buttons, table cells, anything hovered dozens of times per session, use the standard, minimal highlight effect (background tint, subtle border) rather than a custom animation. A bespoke hover effect that plays every time a user's cursor merely passes over a table cell becomes noise, not feedback.

Avoid custom hover effects on large media entirely (a full photo, a hero image), motion across a large area is distracting and hard to parse. If large media needs any hover feedback, prefer a highlight that fades in and back out rather than a persistent effect, and never let a hover effect wash out or shift the underlying image color.

## Persist Autohiding Controls While Hovered
Auto-hiding UI chrome (video player controls, a toolbar that fades after inactivity) must not disappear while the cursor is still resting on it. Base the hide timer on cursor position relative to the control's bounds, not purely on elapsed time since the last interaction, a user actively hovering a control (about to click pause, or reading a scrubber time) should never watch it vanish out from under the cursor.

## Script Hover Effects Start on Real Movement
Content that scrolls under a resting cursor fires `pointerenter` and `pointermove` too, and some engines report no movement for those synthesized moves. A hover effect driven from script (a grip that appears, a preview card, an underline that plays) waits for a mouse `pointermove` that really moved: `movementX` or `movementY` is not 0, or `clientX`/`clientY` differs from the last pointer event on the page. Skip pointer types other than `mouse`. iOS follows every tap with emulated mouse events, `pointerenter` included, so ignore mouse events for about 50ms after a touch `pointerup` or `pointercancel`; otherwise one tap fires the hover effect and it sticks on hybrid devices. Plain CSS `:hover` fills are exempt.

## Define Hover Region for Composite Lockups
When several visual pieces act as one interactive unit (an image plus its caption forming a single clickable card), give the whole lockup **one** hover region covering the entire composite element, not separate highlights on the image and the caption independently. Per-piece highlighting implies they're independently interactive when they're not; a single unified hover state communicates "this whole thing is one link/button."

## Hover Padding Between List Items
Adjacent rows in a hoverable list need a small visual gap between their hover backgrounds so two neighboring rows' highlights don't visually merge into one undifferentiated block when the cursor sits near the boundary. Start with roughly **4px** of gap (padding or margin between row hover-background boxes) and adjust to the row's own padding/density, the goal is that hovering row N never makes it ambiguous whether row N+1 is also highlighted.
The gap belongs to the painted fills, not to the hit areas. Extend each row's hit area (a `::before` with a negative inset) until it meets its neighbour's, splitting the gap between them, so the pointer never rests in a dead strip where no row is hovered and a click does nothing. Neighbouring hit areas touch and never overlap.

## One Fill Per Row, Never a Sliding Highlight
In a list, menu or tab row every row owns its hover fill, shown where the row is (colour only, fine pointer only). The fill appears at once when the pointer enters, with no fade-in: an eased fill trails the pointer one row behind, so a sweep across a dense list lights two rows at once. A fade-out of 100ms or less is allowed. Do not use one shared highlight element that slides from row to row: it trails the pointer across rows the user is not choosing and makes the list look as if it is shuffling. A sliding pill is for marking the chosen option of a segmented control and never moves on hover. The gap between adjacent hover fills (above) still applies.

---

## Related

- `better-accessibility`: hit-area and touch-target sizing (60px targets) is explicitly out of scope here; that skill owns tap-target dimensions.
- `emil-design-eng`: owns the concrete easing/spring values for the ramp curve named above; this file only says when to use it.
- `make-interfaces-feel-better`: surface-polish pass that hover states feed into once behavior is correct.
