# Card, dashboard, option grid, status

Source prefixes R, P, LP, DS, MB: see ../index.md.

## No dominant value
- Situation: a glanceable card, widget or status chip with many equal values.
- What goes wrong: "I have to read it carefully to find my number."
- Cause: generic layout, no hero value.
- Fix: pick the one value readable in under a second; largest size and highest contrast; truncate secondary detail (units, precision) instead of shrinking the hero; squint test.
- Why: attention holds one dominant target.
- Source: P/data-display/glanceable-hierarchy-one-value.md

## Dense screen reads busy
- Situation: a dashboard where everything has similar weight.
- What goes wrong: "It looks busy and I can't tell the state."
- Cause: the wrong details are largest; key status icons as small as minor numbers.
- Fix: sort items into first, second and third read; first read largest, central and few; on live surfaces promote a third-read item with motion or scale only while it is critical, then let it settle.
- Why: viewers take a screen in passes (what is it, how does it work, details).
- Source: P/data-display/three-reads-hierarchy.md

## Options all look the same, or all look special
- Situation: a row of plans, tiers or option cards.
- What goes wrong: "Nothing stands out." / "Three things look special."
- Cause: identical peers, or several highlights; subtle selected state; highlight rotates across visits.
- Fix: isolate one real recommendation and keep the rest uniform; keep it stable across visits; selected state clearly distinct; at most about 3-5 visible top-level options, the rest behind filters. In a row of three the centre gets extra picks (gone with two), so put the recommendation there only if data supports it.
- Why: the eye tracks discontinuities; uniformity around the isolated item carries the signal.
- Source: R/von-restorff-effect.md; R/centre-stage-effect.md; R/paradox-of-choice.md

## Card shows every field
- Situation: summary or plan cards in a grid.
- What goes wrong: "Everything on the card looks equally important."
- Cause: every available field is shown.
- Fix: list the candidate fields, keep only those that change the click decision; character limits and placeholder states (long name, missing image); clickable cards show it (subtle shadow, hover grows card and shadow).
- Why: a card is a shorter version of the page it opens.
- Source: LP/structure-layout.md

## Colour is the only signal
- Situation: status dot, error vs success field, heatmap.
- What goes wrong: "I can't tell which one is the error."
- Cause: meaning encoded only by colour.
- Fix: pair every colour cue with an icon, pattern, text or shape; avoid red/blue and red/green as adjacent text and background; simulate colour-blindness and check grayscale.
- Why: about 9% of men and 0.5% of women have colour deficiency, mostly red-green.
- Source: R/color-blind-safe-encoding.md

## Grouping unclear
- Situation: related fields, toolbar buttons, wizard steps, comparison rows.
- What goes wrong: "Which label belongs to which field?"
- Cause: uniform spacing; a label equidistant from two fields; every section bordered.
- Fix: 8-12 px inside a group, 32-48 px between groups (at least 3:1); region padding at least 16 px with a tint or a 1 px hairline, not both; join stepper steps with a line.
- Why: connection beats common region beats proximity; overused boundaries lose meaning.
- Source: R/law-of-proximity.md; R/law-of-common-region.md
