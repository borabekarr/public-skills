---
name: animation-vocabulary
description: Animation vocabulary reference, 70+ terms across entrances, timing, transforms, transitions, easing, springs, polish, interaction, ambient motion, performance, and principles. Includes the Reverse Lookup Protocol: resolve the user's loose animation descriptions to exact terms before building. Gaps vs. motion-primitives.md and choreography-patterns.md.
metadata:
  type: reference
  tags: [animation, motion, vocabulary, framer-motion, spring, easing, reverse-lookup]
tags: [animation, motion, vocabulary, framer-motion, spring, easing, reverse-lookup]
triggers: ["what is this animation called", "reverse lookup animation term", "naming a motion effect"]
---
# Animation Vocabulary

Naming reference for motion work. Terms here fill gaps NOT already defined in `motion-primitives.md` and `choreography-patterns.md`. Scroll-driven motion is out of scope here.

For implementation defaults (durations, easing curves, stagger values, spring config), see those existing references. This file is vocabulary: what each pattern is called and when it applies.

---

## Reverse Lookup Protocol (ACTIVE: use during builds, not just naming questions)

When the user describes a motion effect loosely in a build or edit request ("the bouncy thing when the popover opens", "that iOS scroll where it resists and snaps back", "make it grow out of the button"), guessing an implementation straight from the description tends to drift from what the user actually pictured. Resolve the description to exact glossary terms first:

1. **Read for intent, not keywords.** The user describes what they *see* or *feel* ("springy", "slides off", "draws itself in"), not the technical name. Map the sensation to the glossary below.
2. **Quote the glossary verbatim.** Its descriptions are authoritative: use them as-is, don't paraphrase.
3. **Disambiguate close terms.** When two compete (*Clip-path* vs *Mask*, *Pop in* vs *Bounce*, *Shared element transition* vs *Layout animation*, *Morph* vs *Crossfade*), pick by contrasting them against what they described; if still ambiguous, ask with the contrast stated in one line.
4. **When nothing matches exactly,** name the closest term and say plainly it is an approximation, or compose the effect in glossary vocabulary (e.g. "that's a *stagger* of *scale-in* entrances").
5. **State the resolved term(s) in one line** before implementing, e.g. `Resolved: **Origin-aware animation** + **Pop in** (spring, low damping).` Then implement using those terms through the emil-design-eng decision framework (easing, duration, spring config from its references).

This turns a vague description into the same precise inputs a hand-written spec would give. It is the entry step of the emil-design-eng Interaction Breakdown workflow whenever the request contains a described-but-unnamed effect.

---

## Entrances & Exits

(fade-in, slide-in, scale-in are already in motion-primitives.md, not repeated.)

- **Pop in**: Element appears with a slight overshoot, like it bounces into place. Use for playful, attention-grabbing entrances; avoid for frequent or utilitarian UI.
- **Reveal**: Content is uncovered gradually by animating a `clip-path` or mask, rather than fading the element itself.
- **Enter / Exit**: The lifecycle animation an element plays when it is added to (enter) or removed from (exit) the screen. Exit animations are easy to forget, a mounted element that just disappears feels abrupt.

---

## Sequencing & Timing

- **Keyframes**: Defined points in an animation (0%, 50%, 100%) that the browser fills the gaps between.
- **Interpolation / Tween**: Generating all in-between frames between a start and end value so motion is continuous.
- **Stagger**: Animate several items one after another with a small delay between each, creating a cascade. (Values in motion-primitives.md.)
- **Orchestration**: Deliberately timing multiple animations so they read as one coordinated motion rather than several unrelated ones.
- **Delay**: Time before an animation starts.
- **Duration**: How long an animation takes.
- **Fill mode**: Whether an element keeps its first or last frame's styles before the animation starts or after it ends (e.g. `forwards` holds the final frame).
- **Stepped animation**: An animation divided into discrete steps instead of continuous motion, like a countdown timer or a sprite-sheet character.

---

## Movement & Transforms

- **Translate**: Move an element along the X or Y axis.
- **Scale**: Make an element bigger or smaller.
- **Rotate**: Spin an element around a point.
- **Skew**: Slant an element along the X or Y axis, shearing it out of its rectangular shape.
- **3D tilt / Flip**: Rotate in 3D space (`rotateX` / `rotateY`) to add depth.
- **Perspective**: How strong the 3D effect looks. A lower value exaggerates depth, as if the viewer is closer.
- **Transform origin**: The anchor point a scale or rotation grows or spins from.
- **Origin-aware animation**: An element animates out of its trigger, like a popover growing from the button that opened it instead of from its own center (the CSS default). Critical for spatial continuity in menus, popovers, and tooltips.

---

## Transitions Between States

- **Crossfade**: One element fades out as another fades in, in the same spot.
- **Continuity transition**: A change that keeps the user oriented by visually connecting before and after, so nothing appears to teleport.
- **Morph**: One shape smoothly turns into another shape (e.g. the iOS Dynamic Island expanding).
- **Shared element transition**: An element travels and transforms from one position into another, like a thumbnail expanding into a full card.
- **Layout animation**: When an element's size or position changes, it animates to the new spot instead of snapping. (Framer Motion `layout` / FLIP: see motion-primitives.md morph primitive.)
- **Accordion / Collapse**: A section smoothly expands and collapses its height to show or hide content.
- **Direction-aware transition**: Content slides one way going forward and the opposite way going back, so navigation carries a sense of direction.

---

## Easing & Curves

(ease-out, ease-in, ease-in-out, cubic-bezier are defined in choreography-patterns.md, not repeated.)

- **Asymmetric easing**: A curve that accelerates and decelerates at different rates. Feels more alive than a symmetric curve; the entrance and settle phases need not mirror each other.
- **Linear: the valid exception.** Existing docs say "avoid linear." The exception: linear is the *correct* choice for spinners and marquees, where constant speed is what you want. Avoid it only for UI that responds to the user.

---

## Spring Animations

Physics-based motion as an alternative to fixed-duration easing. Highest-value vocabulary gap, these terms describe how Framer Motion springs actually behave.

- **Spring**: Motion driven by physics (tension, mass, damping) rather than a set duration.
- **Stiffness / Tension**: How strongly the spring pulls toward its target. Higher feels snappier.
- **Damping**: How quickly a spring settles. Lower damping means more bounce and oscillation.
- **Mass**: How heavy the animated element feels. More mass makes it slower and more sluggish.
- **Bounce**: A spring that overshoots and settles, adding playfulness. (Framer Motion exposes `bounce` directly; 0.1–0.3 per choreography-patterns.md.)
- **Perceptual duration**: How long a spring *feels* finished, even though it keeps micro-settling underneath. You tune for when it looks done, not when the math stops moving.
- **Momentum**: Motion that carries velocity, especially after a drag or interruption.
- **Velocity**: How fast and in which direction an element is moving. A spring carries velocity into the next animation when interrupted, so a flicked element keeps its speed instead of restarting from zero.
- **Interruptible animation**: An animation that can be smoothly redirected mid-flight instead of finishing first. Essential for gesture-driven UI where the user can grab a still-moving element.

---

## Polish & Effects

The small touches that separate good from great.

- **Blur**: A blur filter used to soften an element or mask tiny imperfections.
- **Clip-path**: Clipping an element to a shape; used for reveals, masks, and before/after sliders.
- **Mask**: Hiding or revealing parts of an element using a shape or gradient. Like clip-path, but with soft, fadeable edges.
- **Before / after slider**: A draggable divider that wipes between two overlaid images to compare them.
- **Line drawing**: An SVG path that draws itself in, like an invisible pen tracing it (`stroke-dashoffset` animation).
- **Text morph**: Text that animates character by character when it changes, drawing attention to the new value.
- **Skeleton / Shimmer**: A placeholder with a moving sheen shown while content loads.
- **Number ticker**: Digits rolling or counting up to a value.
- **Tabular numbers**: Fixed-width digits so numbers don't shift around as they change. Essential for tickers, timers, and counters (`font-variant-numeric: tabular-nums`).
- **Typewriter**: Text appearing one character at a time, as if being typed.

---

## Feedback & Interaction

Responding to the user's actions.

- **Hover effect**: Visual change when the cursor moves over an element.
- **Press / Tap feedback**: A subtle scale-down when an element is clicked, so it feels physical.
- **Hold to confirm**: A progress effect that fills up while the user holds a button, confirming a deliberate action.
- **Drag**: Moving an element by grabbing it, often with momentum when released.
- **Drag to reorder**: Dragging items in a list to rearrange them, while the others shift to make room.
- **Swipe to dismiss**: Dragging an element off-screen to close it, like a drawer or toast.
- **Rubber-banding**: Resistance and snap-back when you drag past a boundary (the iOS overscroll feel).
- **Shake / Wiggle**: A quick side-to-side jitter signaling an error or rejected input.
- **Ripple**: A circle expanding from the point of a tap, confirming the press.
- **Proximity hover**: A group of elements (e.g. a button row) tracks pointer distance via an edge-distance calculation and writes it to a `--prox` custom property per element, so nearby elements react before the cursor lands on them. Tuning constants: `dy` weighted 3x `dx` (vertical distance matters more), 80px falloff radius, 1.02 max scale. Anti-pattern: **acts as one component**, where the whole group visibly moves together instead of each element responding independently. The cause is usually a shared reveal/entrance animation on the container, not the proximity engine itself; fix by scoping the reveal to individual elements.

---

## Looping & Ambient Motion

Animations that run on their own.

- **Marquee**: Text or content that scrolls continuously in a loop.
- **Loop**: An animation that repeats, a set number of times or infinitely.
- **Alternate (yoyo)**: A loop that plays forward then reverses each iteration, instead of jumping back to the start.
- **Orbit**: An element circling around another in a continuous path.
- **Pulse**: A gentle repeating scale or opacity change to draw attention.
- **Float**: A gentle, continuous up-and-down drift that makes a static element feel alive and weightless.
- **Idle animation**: Subtle motion that plays while an element is just sitting there, waiting to be interacted with.

---

## Performance

What keeps motion smooth instead of stuttering. (Remediation lives in the `fixing-motion-performance` skill; this is the vocabulary.)

- **Frame rate (FPS)**: Frames drawn per second. 60fps is the baseline for smooth motion; 120fps on newer displays.
- **Jank**: Visible stutter when the browser drops frames because it can't keep up with the animation.
- **Dropped frame**: A frame the browser missed its deadline to draw, causing a tiny hitch in motion.
- **Compositing**: Letting the GPU move or fade an element on its own layer without redoing layout or paint.
- **will-change**: A CSS hint that an element is about to animate, so the browser can promote it to its own layer ahead of time.
- **Layout thrashing**: Animating properties like width, height, top, or left that force the browser to recalculate layout every frame, causing jank.

---

## Principles to Know

Concepts that guide when and how to animate.

- **Purposeful animation**: Motion should serve a function (orient, give feedback, show relationships), not just decorate.
- **Anticipation**: A small wind-up in the opposite direction before a move, hinting at what is about to happen.
- **Follow-through**: Parts of an element keep moving and settle slightly after the main motion stops, adding weight.
- **Squash & stretch**: Deforming an element as it moves to convey weight, speed, and flexibility.
- **Perceived performance**: The right animation makes an interface feel faster, even when it is not.
- **Frequency of use**: The more often a user sees an animation, the shorter and subtler it should be. (Reinforces the frequency matrix in choreography-patterns.md: 100+/day = no animation.)
- **Spatial consistency**: Animating so an element keeps its identity and position across states, so users never lose track of where things went.
- **Hardware acceleration**: Animating `transform` and `opacity` lets the GPU keep motion smooth. (See `fixing-motion-performance` skill.)
- **Reduced motion**: Respect the user's `prefers-reduced-motion` setting by toning down or removing motion.

---

## Feel-Language to Motion-Parameter Mapping
A designer or reviewer often names a correction in feel language ("too bouncy", "snap it in", "give it more weight") rather than a parameter. Translate the note into our vocabulary before touching code: our tokens are `--duration-*` / `--ease-*` (`apps/web/src/styles/motion-tokens.css`) for CSS transitions, and `SpringParams { stiffness, damping, mass }` (`apps/web/src/lib/spring-math.ts`) for spring-driven motion.

| Feel note | Read as | Parameter move |
|---|---|---|
| "Too bouncy / exaggerated" | overshoot too large | lower spring `stiffness`, raise `damping`, or drop to a no-overshoot `--ease-*` token (the retired `--ease-spring`/`--ease-bounce` aliases keep their overshoot; new work should not reintroduce it) |
| "Too stiff / robotic" | no overshoot, feels mechanical | raise `stiffness` slightly and lower `damping` toward an underdamped spring, or move up a step on the `--ease-spring-*` family |
| "Snap in / snappier" | settle time too long | shorter `--duration-*` step (e.g. `--duration-base` → `--duration-fast`) or raise spring `stiffness` |
| "Heavier / more weight" | not enough follow-through | raise spring `mass` or `damping`, and consider one `--duration-*` step slower |
| "Travel farther / closer" | distance, not timing | change the transform distance only; leave `--duration-*` / spring params untouched unless asked |
| "Bigger / smaller hit" | scale, not duration | change the transform scale only, same rule as distance |

Resolve one intent at a time (hold, bounce, speed, distance, or scale) before changing a parameter; changing two at once makes it unclear which fix produced the felt difference. If the note is ambiguous ("feels off"), ask which beat it targets: enter, hold, or settle, mirroring the Reverse Lookup Protocol's disambiguation step above.

Provenance: grok-bots-2026-09 id 2041 (motion-god)
