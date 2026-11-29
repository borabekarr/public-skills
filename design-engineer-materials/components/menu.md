# Menu, navigation, context menu, settings

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Items vanish by context
- Situation: a menu opens where some actions are not available right now.
- What goes wrong: "The menu is different every time. I re-read it to find Forward."
- Cause: unavailable items are removed, so positions shift and spatial memory breaks.
- Fix: every item keeps a fixed slot; unavailable items at reduced opacity, restored in place when actionable; show the menu even when nothing is actionable.
- Why: "third from the top" stays true; a vanishing menu teaches that all menus are unreliable.
- Source: P/navigation/menu-dim-never-hide.md

## Most-used action buried
- Situation: a long menu opened often by the same user.
- What goes wrong: "My most-used action is in the middle. I scan every time."
- Cause: alphabetical order ignores frequency.
- Fix: order by frequency; separated groups of related actions; secondary actions to a submenu once long; shortcuts on the most common items; symbols matching the rest of the app. Reference lookups (fonts, countries) stay alphabetical; 2-3 item menus need nothing.
- Why: fewer ranked options (Hick) and top items closest to scan start (Fitts).
- Source: P/navigation/menu-ordering-by-frequency.md

## Too many siblings
- Situation: top-level nav or a flat list shows many items (14 nav items, 30 flat toggles).
- What goes wrong: "I can't hold them all. I give up or scroll back."
- Cause: the sibling set exceeds working memory; one big decision instead of two small ones.
- Fix: 3-5 categories of up to 5-7 items; search above about 10 items; strongest items first and last; advanced settings behind disclosure; remove options that change no visible outcome. Power users may prefer a flat list plus keyboard search.
- Why: decision time grows with the log of choice count; category recall fell from 80% at 4-6 items to 20% at 80.
- Source: R/hicks-law.md; R/millers-law.md; R/serial-position-effect.md; R/progressive-disclosure.md

## Destructive item fires on one tap
- Situation: item-level actions (rename, share, delete).
- What goes wrong: "Delete fired on one tap."
- Cause: custom dropdown; bare tap-to-delete.
- Fix: native context menu anchored to the element; destructive item gets the destructive role plus a confirm step in an action sheet. High-frequency menus (context, command) should not animate in; they may fade out.
- Why: light reversible actions may fire during the gesture; destructive ones only at gesture end.
- Source: MB/expo-build-bar.md; DS/rauno-interaction-design.md

## Command palette
No dedicated note. The vault mentions it only as the expert recall route that needs a recognition fallback (R/recognition-over-recall.md) and as where expert features may live (R/progressive-disclosure.md). See teardowns.md for Linear.
