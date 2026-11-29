# find-animation-opportunities

A skill for finding UI that should animate but doesn't. It first lists every state and transition of every component (a mandatory inventory), then runs each candidate through a four-question restraint gate, so only motion that earns its place is proposed.

## What it does

- Builds a state-transition inventory before proposing anything.
- Gates each candidate on frequency, purpose, feedback value and cost.
- Caps the number of extras so the result stays restrained.
- Returns a ranked list with the suggested motion for each.

## When to use

- "What could be animated here?", "make this feel more alive", "motion sweep".

## Install

Copy the `find-animation-opportunities` folder into the skills directory your harness reads, next to its sibling motion skills (`emil-design-eng`, `animate`, `review-animations`, `improve-animations`), which it links to by relative path. Copy only: if a skill with the same name already exists, keep it and ask the owner. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | Inventory phase, restraint gate and output |
| `references/state-transition-inventory.md` | How to build the inventory table |

## Credits

Adapted from the find-animation-opportunities skill in emilkowalski/skills (MIT). See NOTICE.md.
