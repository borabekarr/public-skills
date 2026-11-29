---
description: "Shared severity ladder, per-domain HIGH examples and verdict guard for standalone domain reviews (accessibility, colors, layout, typography, writing, UI polish, motion)."
tags: [review, severity, verdict, accessibility, layout, typography, colors, motion]
---
# Review severity for standalone domain reviews

Used by `review-animations` to grade findings.

## Ladder

HIGH blocks a task, hides content or controls, misleads, risks data loss or is a systemic failure. MEDIUM harms comprehension, efficiency, adaptability or consistency. LOW is isolated polish. Within a level rank by reach: a token or shared-component fix outranks the same symptom in one leaf.

## What each domain counts

| Domain | HIGH | MEDIUM | LOW |
| --- | --- | --- | --- |
| Accessibility | A task is blocked, content is hidden from assistive tech, or the failure is systemic | An interaction is meaningfully harder | Isolated polish |
| Colors | Content is unreadable, or a semantic color is used against its meaning | A noticeable theme, token or gamut failure | Isolated polish |
| Layout | Content or an action is blocked at a supported width, clipping or overlap at 320px or 200% zoom, a truncated value with no route to the full text, content past a scroll edge or behind a disclosure with no cue | Harms hierarchy, reading order or adaptability | Alignment or spacing polish |
| Typography | Text is unreadable, truncation has no way back, or text clips at 320px or 200% zoom | Misses an exact value (line-height, weight floor, measure) or breaks the type system or heading hierarchy | Isolated polish |
| Writing | Copy misleads or hides how to recover, an error names no recovery, a destructive action has neither confirmation nor undo | Harder to act on or translate, or voice, term or capitalization drifts | Wording polish |
| UI polish | An interaction breaks (a hover state stuck on touch) | A defect short of broken (scroll chaining) or a visible surface or icon inconsistency | Isolated polish |
| Motion | An interaction breaks (a keyframe toggle that cannot reverse, a drag that lands between snap points), motion ignores reduced motion, or a state change rides on motion alone | Motion gets in the way or glitches (an animated high-frequency interaction, a snapping height, content popping mid-transition) | A value misses an exact rule, or blur runs under reduced motion |

## Format and verdict

Group findings under the principle each violates, ordered by severity, one row per root cause listing every location. Columns: Severity, Location (`path:line`), Before, After, Why (principle plus user impact).

Verdict: `Block` when any HIGH remains, `Needs changes` when only MEDIUM or LOW remain, `Approve` when nothing actionable remains. `Approve` covers only what was inspected: never approve coverage you did not inspect, name each area marked `Not reviewed` and each check you could not run as `Not verified`. With nothing to report, state "No actionable <domain> findings" and report the verification.
