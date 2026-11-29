# Bottom sheet, drawer

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Sheet teleports or ignores the flick
- Situation: user drags a sheet down, flicks it, or grabs it mid-animation.
- What goes wrong: "It jumped when I grabbed it." / "I flicked it and it didn't close." / "A gap flashed at the bottom."
- Cause: drag starts from 0, not the current value; dismissal by distance only; no velocity handoff; the spring overshoots past the screen edge.
- Fix: capture current translateY on grab; dismiss when the projected position passes 40% of height; pass release velocity into the spring; dismissal spring {duration 300, dampingRatio 1, overshootClamping true}; snap home {duration 300, dampingRatio 0.8, velocity}; upward drag past the top rubber-bands; backdrop opacity derived from the same value; light haptic on snap home.
- Why: motion must continue from where the eye last saw it; the source calls velocity handoff the single detail that most separates fluid from fine.
- Source: MB/RECIPES.md; MB/animate-expo-motion.md

## Sheet fights scroll or keyboard
- Situation: sheet with the keyboard up, inner scroll, or detents.
- What goes wrong: "The sheet fights my scroll." / "The keyboard breaks it." / "The heights feel random."
- Cause: a plain scroll view inside the sheet; arbitrary detents (37%, 63%); untested keyboard.
- Fix: a sheet-aware scroll view; detents from content or the platform's medium/large; backdrop about 40% black, fades with sheet position, tap to dismiss; test with the keyboard up; Android caps detents at three and has no grabber, so never rely on the grabber as the only drag cue; a sheet that grows a second step is a route or modal.
- Why: the source says half of bottom-sheet bugs in the wild are keyboard interactions.
- Source: MB/expo-build-bar.md; MB/RECIPES.md
