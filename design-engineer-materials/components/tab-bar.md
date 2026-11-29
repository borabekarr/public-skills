# Tab bar

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Tabs behave like a hierarchy
- Situation: switching tabs, reading tab labels, re-tapping the active tab.
- What goes wrong: "The tabs slide like I went deeper." / "I can't tell what the icons mean." / "Re-tapping did nothing."
- Cause: a slide transition implies depth between peers; icon-only bar; no pop-to-root.
- Fix: no slide (animation none); 3-5 items, always labelled, filled symbol for the active one; each tab keeps its own stack; re-tap pops to root; composer, player and checkout sit above tabs; prefer the platform's native bar. A moving tab pill uses cubic-bezier(0.77,0,0.175,1) at 250 ms.
- Why: tabs are peers switched 100+ times a day, so they get no animation; icon-only bars fail recognition tests.
- Source: MB/animate-expo-motion.md; MB/expo-build-bar.md; MB/RECIPES.md
