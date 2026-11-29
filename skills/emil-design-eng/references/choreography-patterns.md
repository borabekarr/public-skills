# Choreography Patterns

Sequencing rules for multi-element animations plus easing curves and spring configuration.

## Choreograph a group

Use when two or more things move on one event. One element's easing and duration stay with the tables below. Cut movers first, then time the rest; most groups shrink to one move (the panel slides, its items are already there).

Sort every mover into one of four roles before writing any timing:

| Role | Example | What it gets |
| --- | --- | --- |
| Lead | Page title, the new view, the row being acted on | First start, longest travel, last to settle |
| Support | Subtitle, buttons, the other rows | Later start, shorter and smaller move |
| Decoration | Badge, pill, divider, background accent | Opacity only, or no motion |
| Still | All else, including a container whose content is what moves | No animation |

If two things both claim the lead, the layout has no hierarchy and motion will not supply one; report that instead. Then relate each pair:

- Same visual object or same moment: together, same moment and timing family (a container still leads its content by 30-50ms, per STANDARDS Composition).
- Order carries no meaning: together (order without meaning is delay).
- Order carries meaning and both visible at once would look broken (one passes through the other, two dense views): sequence, and start the second just before the first ends (a drawn checkmark's delay equals the square's draw duration, started slightly early).
- Order carries meaning and both can show: overlap, a stagger.
- A child's motion you cannot tune (shared layout, `layoutId`): move the parent and let the children come along.

Rules:

- One entrance per container. If the panel enters, its content is already there; never animate a parent's entrance and also stagger its children.
- No stagger on keyboard-triggered or many-times-a-day surfaces (menu rows, palettes, tab content, list rows): they appear together or not at all.
- Never uniform. Equal delay, distance, duration and easing moves like a metronome. Order by importance, not DOM order; the lead travels furthest, support less, decoration fades in place; shrinking delays read as a wave. Put the title and first paragraph on one beat.
- Product UI steps are 30-80ms and items past the sixth share the sixth's delay, but the total stagger (the last item's start delay) stays under about 300ms: that total wins, and the step shrinks to fit. Gamified surfaces (the `gamified-feel` skill) are the one scoped exception: they keep their tighter 30-50ms step. Marketing pages only (the "Marketing / explanatory" row in animate/SKILL.md): a hero seen once per visit may use 100-150ms steps on 0.5-0.6s entrances; product UI never does.
- Direction follows reading order, or outward from where the user acted.
- A leaving element stops taking space at once, so siblings close the gap while it fades: take it out of flow (Motion `AnimatePresence mode="popLayout"`, or `position: absolute` at its current offset). A view swap inside one container is the same case.
- Parts of one component share a timing family: one duration, one easing family, set once in a token (or `MotionConfig`). An inner fade may be lighter, not a different family.
- Exits go together, shorter and simpler; never reverse-stagger out. An exit matches its entry (slid in from the right, leaves right). Forward moves content left, back moves it right; pass the direction to the exiting child (Motion: `custom` on both `AnimatePresence` and the child). For small or similar views, swap the slide for a crossfade with a short shift and a light blur (within the 8px cap).
- Sync secondary motion to the event it belongs to: the press pulse lands on the click, not the hover; accents finish with the lead's settle. A repeat action skips the buildup: same proportions, earlier.
- Scale to the size of the change: a resizing container's fade duration follows the height change, clamped (about 150-270ms); smaller elements take more bounce. With a few states, hardcode values per transition.
- Sequences get interrupted: a re-trigger stops in-flight animations before starting new ones; a follow-up (an idle loop) starts only after every reset finishes (await all, not one); a "ready" gate is a ref, not state; rapid swaps need stable unique keys so one child stays mounted. Run `animation-spam-test` on the result.
- Reduced motion collapses the choreography: no delays, no movement, opacity only, the group appears together; a step-by-step illustration jumps between frames.

Tools: a one-shot CSS entrance uses an index variable times a step variable with `animation-fill-mode: both` (recipe in `animate/RECIPES.md`). Motion declarative: `delayChildren: stagger(...)` takes `from` and `ease` for non-uniform delays. Imperative `useAnimate` only when several elements coordinate across several events and must await each other.

Write the timeline before code, one row per mover in start order: Element, Role, Starts, Duration, Motion, Relationship. Add a line of 2-5 things that deliberately do not move, with the reason. Check it against the 300ms budget, then imagine the 50th use of the day: if you would skip it, cut it.

Single-element patterns: reveal a section on scroll at about 20-30% visible and animate once; hover lift is Y -2 to -6px with a subtle shadow increase; a form field gets a focus ring plus a tiny shift for responsiveness.
## Easing Curves

Use custom easing curves -- built-in CSS easings are too weak:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
```

### Easing Decision Tree

Is the element entering or exiting?
  Yes -> ease-out (starts fast, feels responsive)
  No ->
    Is it moving/morphing on screen?
      Yes -> ease-in-out (natural acceleration/deceleration)
    Is it a hover/color change?
      Yes -> ease
    Is it constant motion (marquee, progress bar)?
      Yes -> linear
    Default -> ease-out

Don't use `ease-in` for UI animations -- it starts slow, making the interface feel sluggish.
Use [easing.dev](https://easing.dev/) or [easings.co](https://easings.co/) for stronger custom variants.

### Duration by Element Type

| Element | Duration |
| --- | --- |
| Button press feedback | 100-160ms |
| Tooltips, small popovers | 125-200ms |
| Dropdowns, selects | 150-250ms |
| Modals, drawers | 200-500ms |
| Marketing/explanatory | Can be longer |

Easing amplifies perceived speed: `ease-out` at 200ms feels faster than `ease-in` at 200ms because the user sees immediate movement.

### Perceived Performance

Speed in animation directly affects how users perceive app performance:

- A **fast-spinning spinner** makes loading feel faster (same load time, different perception)
- A **180ms select** animation feels more responsive than a **400ms** one
- **Instant tooltips** after the first one is open (skip delay + skip animation) make the whole toolbar feel faster

The perception of speed matters as much as actual speed.

## Spring Animations

Springs feel more natural than duration-based animations because they simulate real physics.

### When to Use Springs

- Drag interactions with momentum
- Elements that should feel "alive" (like Apple's Dynamic Island)
- Gestures that can be interrupted mid-animation
- Decorative mouse-tracking interactions

### Spring-Based Mouse Interactions

```jsx
import { useSpring } from 'framer-motion';

// Without spring: feels artificial, instant
const rotation = mouseX * 0.1;

// With spring: feels natural, has momentum
const springRotation = useSpring(mouseX * 0.1, {
  stiffness: 100,
  damping: 10,
});
```

Spring-tracked mouse interactions are justified only when **decorative**. If the same element were a functional graph in a banking app, no animation would be better. Know when decoration helps and when it hinders.

### Spring Configuration

```js
// Apple's approach (recommended)
{ type: "spring", duration: 0.5, bounce: 0.2 }

// Traditional physics (more control)
{ type: "spring", mass: 1, stiffness: 100, damping: 10 }

// Snappy, minimal overshoot (near-critically damped) -- good default for small
// UI elements users spam-switch (pill indicators, segmented controls, toggles)
{ type: "spring", stiffness: 520, damping: 38 }
```
Keep bounce subtle (0.1-0.3). Avoid bounce in most UI contexts. Use it for drag-to-dismiss and playful interactions. Springs maintain velocity when interrupted; CSS animations restart from zero.

## Animation Decision: Should This Animate at All?

| Frequency | Decision |
| --- | --- |
| 100+ times/day (keyboard shortcuts, command palette toggle) | No animation. Ever. |
| Tens of times/day (hover effects, list navigation) | Remove or drastically reduce |
| Occasional (modals, drawers, toasts) | Standard animation |
| Rare/first-time (onboarding, feedback forms, celebrations) | Can add delight |

Don't animate keyboard-initiated actions. Raycast has no open/close animation -- that is the optimal experience for something used hundreds of times a day.

### Valid Purposes for Animation

- **Spatial consistency**: toast enters and exits from the same direction
- **State indication**: a morphing feedback button shows the state change
- **Explanation**: a marketing animation that shows how a feature works
- **Feedback**: a button scales down on press, confirming the interface heard the user
- **Preventing jarring changes**: elements appearing or disappearing without transition feel broken

If the purpose is just "it looks cool" and the user will see it often, don't animate.
