# emil-design-eng

A skill for writing UI motion while you build, in React with Tailwind and Framer Motion (now Motion). It breaks an interaction down before it gets animated, then picks primitives, easing, duration, stagger and gesture behavior from a fixed craft bar based on Emil Kowalski's animation philosophy.

## What it does

- Breaks each interaction into trigger, states and transitions before writing any code.
- Picks easing curves, durations and stagger from a small fixed set of values, not guesses.
- Covers choreography of groups, gestures (drag, swipe, sheets) and hover behavior.
- Returns motion code plus a short rationale in a fixed output format.

## When to use

- Mid-build: "make it snappier", "this animation feels off", "what easing should this use".

Skip it for motion that has already shipped (use `review-animations`) and for finding places that should animate (use `find-animation-opportunities`).

## Install

Copy the `emil-design-eng` folder into the skills directory your harness reads. This skill links to its four sibling motion skills (`animate`, `review-animations`, `find-animation-opportunities`, `improve-animations`) by relative path, so install the five together, side by side. Copy only: if a skill with the same name already exists there, keep it and ask the owner rather than replacing it. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | The skill: interaction breakdown protocol and the build rules |
| `references/motion-primitives.md` | Easing, duration and spring values |
| `references/choreography-patterns.md` | How to sequence a group: lead, stagger, exits |
| `references/gestures-and-craft.md` | Drag, swipe, sheets, momentum, interruption |
| `references/hover-interaction-rules.md` | Hover targeting, anchoring and timing |
| `references/animation-discipline.md` | When not to animate; reduced-motion substitutes |
| `references/animation-vocabulary.md` | Shared names for motion terms |
| `references/output-format.md` | The answer shape |

## Credits

The craft bar comes from Emil Kowalski's work (emilkowalski/skills, MIT). Other credited sources are listed in NOTICE.md.
