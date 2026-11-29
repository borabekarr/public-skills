# animate

A skill for building one animation from scratch, in a fixed order: should it animate at all, what it is for, which tool, which properties, which curve and duration, how it handles interruption, and how it exits. It ends with a "never ship" self-check.

## What it does

- Starts with a frequency gate: motion people see 100+ times a day gets cut or shortened.
- Picks the tool (CSS, Web Animations API, Motion) and animates only compositor-friendly properties.
- Gives ready recipes: press, dropdown, tooltip, modal, drawer, toast, accordion, stagger, hold-to-confirm, tab indicator, scroll reveal, drag-to-dismiss.
- Requires a reduced-motion version of every animation.

## When to use

- "Animate this", "add motion", "build a transition".

To critique existing motion use `review-animations`. To audit a whole codebase use `improve-animations`.

## Install

Copy the `animate` folder into the skills directory your harness reads, next to its sibling motion skills (`emil-design-eng`, `review-animations`, `find-animation-opportunities`, `improve-animations`), which it links to by relative path. Copy only: if a skill with the same name already exists, keep it and ask the owner. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | The seven-step build order and the never-ship checklist |
| `RECIPES.md` | Copyable recipes for common components |
| `REDUCED-MOTION.md` | The reduced-motion rule |

## Credits

Adapted from the animate skill in emilkowalski/skills (MIT). Other credited sources are listed in NOTICE.md.
