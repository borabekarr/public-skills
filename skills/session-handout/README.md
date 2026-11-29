# session-handout

A skill for the end of a chat or work session. It writes one compact handout so the next session, or another person, can pick up exactly where this one stopped without asking questions.

## What it does

- Makes four passes over the session: stale docs, repeatable sequences, lessons, follow-ups.
- Merges overlapping findings into one clear line each.
- Fills a fixed template: what happened, current state, next steps, lessons, mistakes, follow-ups, sources and their age, files touched.
- Never drops a section: an empty one says `(none)`, so "nothing found" never reads as "nobody checked".

## When to use

- "Handout", "handover", "end of session", "summarize for the next session".

## Install

Copy the `session-handout` folder into the skills directory your harness reads. It needs no other files. Copy only: if a skill with the same name already exists, keep it and ask the owner. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | Steps, template and rules |

## Adapt to your harness

If your harness can start helper agents, the four passes can run as four parallel helpers whose outputs you merge. If it can write files, save the handout as `handout-{slug}-YYYY-MM-DD.md` in a folder your next session reads.
