# Button, icon button, hit area

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Small or icon-only target
- Situation: tapping or clicking a small or icon-only control, or a destructive button next to Cancel.
- What goes wrong: "I missed it." / "I hit Delete instead of Cancel."
- Cause: target under 44 px on its short axis; hit area equals the glyph; destructive and cancel are the same size and adjacent.
- Fix: minimum 44x44 CSS px (44x44 pt iOS, 48 dp Android), larger for frequent or destructive controls; pad the hit area past the glyph (hitSlop) instead of growing the visual; clickable labels extend the hit area; put distance between destructive and primary; frequent phone controls in the thumb arc.
- Why: acquisition time grows with distance and shrinks with size (logarithmic), so shrinking small targets hurts most.
- Source: R/fitts-law.md; MB/RECIPES.md

## Press feels dead
- Situation: user presses any button or row on a phone.
- What goes wrong: "I tapped and nothing moved until I lifted my finger."
- Cause: feedback waits for the tap to complete, so the whole press reads as latency.
- Fix: feedback on press-in, commit on press-out; scale 0.97 over 120 ms, cubic-bezier(0.23,1,0.32,1); pressRetentionOffset about 16 so small finger drift does not cancel.
- Why: scale carries label and icon together so it reads physical; 3% and 120 ms is the ceiling for something touched this often.
- Source: MB/animate-expo-motion.md; MB/RECIPES.md

## Cannot tell it is clickable
- Situation: first-time user, or touch with no hover, must tell what is interactive.
- What goes wrong: "I can't tell this is a button / that card is clickable / that field is editable."
- Cause: ghost buttons with little weight; clickable cards styled like static ones; inputs with no border or fill; links styled as body text; drag handles hidden until hover.
- Fix: give buttons elevation, border or fill; visual boundary equals hit area; handles on draggables; cursor, border or background change on inputs; keep conventions (underlined link, raised button). Minimal cues that still work: rounded corners read pressable, a filled circle on a line reads draggable, content peeking at an edge signals scroll.
- Why: perceived affordance is what counts; touch has no hover, so cues must be stronger.
- Source: R/affordance.md; R/signifiers.md

## Unlabelled icon carries a decision
- Situation: an icon-only button triggers something that matters.
- What goes wrong: "I thought it deleted. It archives."
- Cause: ambiguous metaphor; the team cannot unknow what the icon means.
- Fix: a visible text label on every decision icon (only play/pause and close survive unlabelled); one icon set, at most 9 icons per group, at most 5 colours. Test each icon alone, in random order, with 15+ people: "What is this?" and "What happens if you press it?", coded right, wrong or blank.
- Why: in the cited test 88% predicted a labelled icon's result versus 60% unlabelled; a confident wrong reading is worse than a blank one.
- Source: LP/interaction-ux-patterns.md; LP/element-comprehension-test.md

## Submit does not respond
- Situation: moment of commit on signup, checkout or a form.
- What goes wrong: "I pressed it, nothing happened, so I pressed again." / "What does Submit give me?"
- Cause: no loading state on press; label names the mechanism, not the outcome.
- Fix: a visible loading state the instant it is pressed; name the outcome ("Start my trial", not "Submit"); the source places the primary action bottom-left of secondary/cancel in a form or modal footer; a CTA can pre-empt the cost objection ("Free forever").
- Why: an unresponsive-looking button reads as broken and invites a duplicate submit.
- Source: LP/interaction-ux-patterns.md

## Primary action does not stand out
- Situation: a surface with one main action among many elements.
- What goes wrong: "I don't know where to look."
- Cause: flat type weights; several high-contrast accents; uniform cards.
- Fix: one visual lead per surface with the highest contrast; at most 3-4 hierarchy ranks and three type weights; one accent per surface; squint test.
- Why: contrast spent on many elements diffuses the signal.
- Source: R/contrast.md; R/visual-hierarchy.md; R/selective-attention.md
