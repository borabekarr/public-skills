# improve-animations

A read-only audit of all the motion in a codebase. It surveys the animation code, audits it in eight categories, vets the findings, orders them by leverage, and writes one self-contained fix plan per finding that a weaker model can carry out without context. It never edits source code.

## What it does

- Recon: stack, motion libraries, tokens and existing conventions.
- Audits eight categories, including easing, duration, frequency, interruptibility, performance and accessibility.
- Writes a findings table plus plans into `animation-plans/`, each with exact file paths, current code and target values.
- Also covers removing or reducing motion.

## When to use

- "Improve the animations", "audit the motion", "make this app feel better".

## Install

Copy the `improve-animations` folder into the skills directory your harness reads, next to its sibling motion skills (`emil-design-eng`, `animate`, `review-animations`, `find-animation-opportunities`), which it links to by relative path. Copy only: if a skill with the same name already exists, keep it and ask the owner. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | Audit workflow, rules and modes |
| `AUDIT.md` | The eight audit categories with values |
| `PLAN-TEMPLATE.md` | The fix plan template |
| `references/state-transition-inventory.md` | How to build the inventory table |

## Adapt to your harness

The parallel audit and the `execute <plan>` mode assume your harness can start helper agents. Without them, run the categories one after another in one session.

## Credits

Adapted from the improve-animations skill in emilkowalski/skills (MIT). See NOTICE.md.
