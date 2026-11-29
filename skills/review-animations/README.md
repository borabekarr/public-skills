# review-animations

A strict review of animation and motion code that has already been built, held to Emil Kowalski's craft bar. It checks code against ten fixed standards, escalates on known red flags, and returns tiered findings with before and after code and clear approval criteria.

## What it does

- Reviews against ten non-negotiable standards: easing, duration, interruptibility, transform origin, reduced motion and more.
- Lists the triggers that raise a finding's severity.
- Gives each finding a before and after fix, ordered from the cheapest remedy up.
- Ends with an approve or block verdict.

## When to use

- "Review the animations", "check the motion", "does this animation feel right".

Skip it while you are still writing the motion (use `emil-design-eng`).

## Install

Copy the `review-animations` folder into the skills directory your harness reads, next to its sibling motion skills (`emil-design-eng`, `animate`, `find-animation-opportunities`, `improve-animations`), which it links to by relative path. Copy only: if a skill with the same name already exists, keep it and ask the owner. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | Review method, escalation triggers and output shape |
| `STANDARDS.md` | The ten standards with values |
| `DIAGNOSTICS.md` | Symptom to cause lookup |
| `references/review-severity.md` | Severity scale |

## Credits

Adapted from emilkowalski/skills (MIT). See NOTICE.md.
