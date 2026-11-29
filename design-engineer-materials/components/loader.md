# Loader, progress, wait states

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Click with no acknowledgement
- Situation: any action that waits on the system.
- What goes wrong: "I clicked and nothing happened, so I clicked again."
- Cause: no visible acknowledgement; spinner flicker on fast operations; no progress or cancel on long ones; silent save or failure.
- Fix: feedback within 100 ms; no indicator under 300 ms; skeleton 300 ms-2 s; labelled spinner 2-10 s; determinate progress with cancel 10-60 s; past 60 s stop and offer retry; mark unsaved state; confirm long operations on completion; inline confirmation beats a modal.
- Why: past 1 s users lose their place; open loops cause duplicate submits and distrust.
- Source: R/doherty-threshold.md; R/feedback-loop.md

## Instant result looks fake
- Situation: an operation the user expects to be heavy (multi-source search, AI generation, tax calculation).
- What goes wrong: "It came back instantly. Did it check anything?"
- Cause: no visible work.
- Fix: discrete steps naming real activity ("Checking for deductions"), paced to be readable; never fabricate steps or delays; if it ends early, hold at a natural pause instead of cutting off. Not for typeahead, trivial or speed-first surfaces.
- Why: operational transparency raises trust; fabricated work turns into distrust.
- Source: P/loading/labor-illusion-loader.md; R/labor-illusion.md

## Spinner jumps on exit
- Situation: a spinner appears and disappears.
- What goes wrong: "The spinner stutters as it fades."
- Cause: rotation starts only when visible or stops before the fade ends.
- Fix: start rotating before it is visible and keep turning through the fade out.
- Why: the source lists it among motion faults visible only in the frames between start and end; it gives no further reason.
- Source: DS/faux-ui-craft.md
