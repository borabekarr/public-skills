# Modal, dialog, confirm, permission prompt

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Interrupt covers the page
- Situation: a geo prompt, exit modal or opt-in appears.
- What goes wrong: "A popup covered the page. I couldn't find the close, Esc did nothing, and it came back."
- Cause: interrupt over the hero (one teardown: about 14 s after load); tiny low-contrast close; close by X only; dismissal not remembered.
- Fix: close visible but quiet; closes on Escape and outside click as well as the on-screen control; a neutral decline link for non-sales prompts ("No thanks, stay here"); remember the dismissal; a near-full-screen phone modal still needs a close that is not tiny.
- Why: a small grey X beside a big primary button biases dismissal toward the button (the source: know it exists, do not copy it).
- Source: LP/interaction-ux-patterns.md

## Consequence hidden until after
- Situation: send, delete or another irreversible action.
- What goes wrong: "I didn't know what would be lost or who would get it."
- Cause: the dialog does not preview the actual change.
- Fix: preview the consequence (tooltip, hover, inline copy); confirm with a preview of what will be lost; no confirm on simple frequent actions (toggle, checkbox). Prefer undo over stacked identical confirms (see list.md).
- Why: feedforward lowers decision cost and regret; feedback arrives too late.
- Source: R/feedforward.md; R/autopilot-slip-recovery.md

## Permission asked cold
- Situation: on cold open the app wants a system permission.
- What goes wrong: "Why does it want my location? Deny."
- Cause: the OS dialog appears before any benefit.
- Fix: feature works without the permission first; a plain in-app benefit screen; call the OS prompt only after the user taps a positive in-app control; on decline, cache it and re-ask softly at the next natural trigger.
- Why: an OS refusal is permanent until the user digs into settings.
- Source: P/feedback/user-driven-permission-prompt.md
