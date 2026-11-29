# List, row, feed, header

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Bulk delete on autopilot
- Situation: deleting many items one by one (click, delete, confirm, repeat).
- What goes wrong: "It deleted more than I meant to."
- Cause: the repeated sequence runs on autopilot; the confirm dialog gets habituated as fast as the clicks.
- Fix: undo for one action and restore for the whole run (trash, recently deleted, undo last N); batch select then act; never stack identical confirm dialogs.
- Why: the automaticity that makes the task fast defeats a repeated dialog.
- Source: R/autopilot-slip-recovery.md

## Swipe steals the scroll
- Situation: horizontal swipe on a row inside a vertical list.
- What goes wrong: "Vertical scrolling got stolen." / "The row jumps if I grab it mid-spring."
- Cause: pan handler with no declared axis; drag starts from 0; the row, not the list, closes the gap.
- Fix: declare the axis (activeOffsetX +/-10); capture current x on grab; commit by projected velocity; delete exit 200 ms ease-out; spring back {300, dampingRatio 1, velocity}; the list closes the gap with a 200 ms layout transition.
- Why: it looks like a scroll bug but is a gesture bug; a flick should be enough.
- Source: MB/RECIPES.md

## Live list reorders
- Situation: a ranked or live list changes order.
- What goes wrong: "Everything slid at once and I lost what moved."
- Cause: every shifted row animates on crossing paths.
- Fix: animate only the row that moved; cross-fade the rest in place; give the moved row its own duration or easing so it reads as the cause; batch or suppress rapid-fire updates.
- Why: the eye follows one moving target at a time.
- Source: P/data-display/animate-single-row-on-reorder.md

## Rows insert, remove or swap
- Situation: a row is inserted or removed, a label swaps, a width changes.
- What goes wrong: "The neighbours jumped." / "The animation restarted from zero."
- Cause: only end frames were checked.
- Fix: animate or reserve the space so rows below move with it; keep a leaving item mounted for its exit; retarget interrupted motion from the current value; open width and gap together; old label leaves as the new one enters in a stable button; move labels by transform inside a stable grid.
- Why: matching end frames prove nothing about the frames between; watch the unchanged neighbour.
- Source: DS/faux-ui-craft.md

## Entrance flickers or drags
- Situation: items appear on mount, or rows scroll back into view.
- What goes wrong: "The list flickers as I scroll." / "It takes forever to appear."
- Cause: entering animation re-fires on recycled virtualised rows; long stagger.
- Fix: stagger 30-80 ms per item (example: 250 ms fade-in-down, 40 ms step), cap about 8 items, the rest enter as one block; exit about 0.7x the entrance; no entering animation on virtualised rows; entrance only for content the user asked for.
- Why: over 80 ms feels slow, under 30 ms reads as simultaneous.
- Source: MB/RECIPES.md

## Header stutters
- Situation: scrolling a list under a large title.
- What goes wrong: "The page stutters as the header shrinks."
- Cause: animating header height (a layout pass every scroll frame); unclamped interpolation.
- Fix: fixed-height container; translate and fade content inside (opacity 1 to 0, translateY 0 to -12 over 0-60 px of scroll); clamp; native large title collapses over about 0-52 pt; content under a translucent bar gets a fade mask, not a hard clip.
- Why: height animation competes with the scroll itself.
- Source: MB/RECIPES.md

## Table
Nothing in vault.
