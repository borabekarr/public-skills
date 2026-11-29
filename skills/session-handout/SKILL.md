---
name: session-handout
description: "Use at the end of a chat or work session to write a compact handout so the next session picks up exactly where this one left off. Triggers: 'handout', 'handover', 'hand off', 'create handout', 'end of session', 'handoff notes', 'summarize for the next session'."
---

# Session handout

Write one compact handout that a fresh session (or another person) can read cold and continue the work without asking questions.

## Steps

1. Review the whole conversation: what was asked, what was built, changed or decided, and what is still open.
2. Make four passes over the conversation, one per angle. Keep each pass's findings separate until step 3:
   - **Stale docs:** documents or notes the session made out of date. Format: `file or doc: stale part: why`.
   - **Repeatable sequences:** any 3+ step sequence done more than once that could become a reusable prompt, skill or command. Format: `sequence: proposed name: why`.
   - **Lessons:** surprising findings, gotchas, approaches that worked or failed. Format: `lesson: context: applies to`.
   - **Follow-ups:** anything left undone or worth chasing next. One line each, prefixed with the topic area.
3. Merge the four passes. Where two findings cover the same thing, keep the clearer, more actionable wording once.
4. Pick a topic slug: 2-3 lowercase kebab-case words naming the main topic (for example `auth-login-flow`). Specific beats generic. With several unrelated topics, use the most significant one.
5. Write the handout in the template below. If file creation is available, save it as `handout-{slug}-YYYY-MM-DD.md` and give the link. Otherwise output it as one markdown block the user can copy.
6. If the user already has a handout for the same topic and day, add a `## Session: HH:MM` block with the same headings at the bottom instead of rewriting it.

## Template

```markdown
# Session Handout: {slug}, YYYY-MM-DD

## What Happened
- [specific thing built, changed, fixed or decided]

## Current State
[1-2 sentences: where the work stands right now]

## Next Steps
- [priority 1, specific enough to act on]
- [priority 2]
- [priority 3]

## Lessons Learned
- [non-obvious discovery: errors, approaches, decisions]

## Mistakes Made
- [honest: what went wrong, was misunderstood or needed rework]

## Open Follow-ups
- [one line each, or "None"]

## Stale Docs
- [doc: stale part: why, or "(none)"]

## Repeatable Sequences
- [sequence: proposed name, or "(none)"]

## Sources and Data Age
- [file, URL or tool output the next session will rely on: date read or produced; mark stale if older than this session]

## Files and Artifacts Touched
- [names or links]
```

## Rules

- Never drop a section. Write `(none)` when a section has no findings: a missing section reads as "nobody checked", not "nothing found".
- Dense and factual. The reader is the next session, not an audience.
- Honest about mistakes. Do not soften failures.
- Next steps must be specific enough to execute without rereading this chat.
- Close with one line: `Handout ready: handout-{slug}-YYYY-MM-DD.md`.
