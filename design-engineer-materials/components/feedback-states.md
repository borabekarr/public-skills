# Success, confirmation, completion states

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Panel closes, did it work?
- Situation: user taps an inline action on a compact surface (snippet, widget, card).
- What goes wrong: "The panel closed. Did it work?"
- Cause: the surface is dismissed on completion; success is inferred from absence.
- Fix: update the changed value inside the same surface with a subtle scale-and-blur transition; keep the surface up long enough to register. Not for destructive actions or actions with no visible value.
- Why: confirmation and new state become one visual event.
- Source: P/feedback/action-feedback-updates-in-place.md

## Silent advance after a key input
- Situation: a heavy input completes (address claimed, payment, commitment).
- What goes wrong: "Did that work? It just moved on."
- Cause: silent advance or a generic "Success".
- Fix: a specific named confirmation ("<address> is yours") on the 2-3 emotionally heavy inputs; hold it long enough to register; the most expressive celebration only at the peak. Not during error correction, routine actions or serious contexts.
- Why: closes the "did that work" loop with a positive signal.
- Source: P/feedback/celebrate-actions.md

## Flat ending
- Situation: end of a purchase, signup, onboarding or support flow.
- What goes wrong: "A generic receipt. I felt nothing." / "It ended on an open loop."
- Cause: the final screen is a default redirect; the peak sits mid-flow.
- Fix: name what the user did; one touch of warmth; one low-pressure next action; no new obligations; strip chrome; size the ending to what preceded it; a bounded flow gets a completion screen distinct from in-progress states, naming pending tasks, with a return-later path. Layer motion, brief sound or haptic only at peaks, all degradable (mute, haptics off); no humour on failure states or in professional tools.
- Why: memory keys on the peak and the end; duration barely counts.
- Source: P/feedback/peak-end-thank-you.md; P/onboarding/providing-exit-points.md; R/peak-end-rule.md; R/delighters.md

## After payment
- Situation: the moment right after paying.
- What goes wrong: "Did it go through? What did I get? What now?"
- Cause: a toast or silence.
- Fix: a dedicated screen naming the purchase plainly with explicit activation timing ("Your Pro plan is active now", "ships in 1-3 days"); one next action toward first value; a secondary support path.
- Why: answers the three silent questions while motivation is highest.
- Source: P/feedback/post-purchase-reassurance.md
