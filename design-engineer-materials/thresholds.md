# Thresholds

Format: value | applies to | reason | source. Source prefixes R, P, LP, DS, MB: see index.md.

## Response and wait
- 100 ms | visible acknowledgement of every action | under it the action feels like a direct physical consequence | R/doherty-threshold.md, R/feedback-loop.md
- 300 ms | no loading indicator below it; lowest reliable "instant feel" | an indicator would only flicker | R/doherty-threshold.md
- 300 ms-2 s | skeleton placeholder, not a spinner | R/doherty-threshold.md
- 2-10 s | labelled spinner with context | R/doherty-threshold.md
- 10-60 s | determinate progress bar plus cancel | R/doherty-threshold.md
- over 60 s | stop and offer retry | R/doherty-threshold.md
- 400 ms | the productivity finding behind the Doherty threshold | R/doherty-threshold.md
- 1 s | latency above it breaks attention, users lose their place | R/doherty-threshold.md
- over 2-3 s | show a progress indicator or estimate; under 1-2 s none | R/predictable-wait-time.md
- under 50 ms | keystroke to echo | MB/expo-build-bar.md
- under 2 s | cold start on a mid-tier phone | MB/expo-build-bar.md
- 60 fps | the hero flow | MB/expo-build-bar.md

## Motion durations
- under 300 ms | every interface move; platform navigation may be longer (iOS push 350 ms) | DS/animation-principles-for-ui.md, MB/animate-expo-motion.md
- frequency gate | 100+ times a day: no animation; tens a day: under 150 ms or none; occasional: standard; rare: room for delight | the frequent user pays for every animation | MB/animate-expo-motion.md
- 100-150 ms | press feedback | MB/animate-expo-motion.md
- 120 ms, scale 0.97 | press feedback ceiling | 3% and 120 ms is the ceiling for something touched often | MB/RECIPES.md
- 150-200 ms | toggle, chip, small state change | MB/animate-expo-motion.md
- about 150 ms | iOS selection flash | MB/expo-build-bar.md
- about 0.2 s, thumb about 22 pt | iOS switch | MB/expo-build-bar.md
- about 300 ms perceived | sheet, modal, drawer spring | MB/animate-expo-motion.md
- 300 ms enter, 250 ms exit | toast | departure deserves less time than arrival | MB/RECIPES.md
- 200 ms | swipe-delete exit; list gap-closing layout transition | MB/RECIPES.md
- 250 ms | tab pill move | MB/RECIPES.md
- 30-80 ms per item, cap about 8 | list stagger (example 250 ms fade, 40 ms step) | over 80 ms feels slow, under 30 reads simultaneous | MB/RECIPES.md
- exit about 0.7x entrance (250 to about 175 ms) | list exits | MB/RECIPES.md

## Easing and springs
- cubic-bezier(0.23,1,0.32,1) | default ease-out for enter, exit and press; never ease-in on UI | MB/animate-expo-motion.md, MB/RECIPES.md
- cubic-bezier(0.77,0,0.175,1) | on-screen movement or morph | MB/animate-expo-motion.md
- cubic-bezier(0.32,0.72,0,1) | iOS sheet curve | MB/animate-expo-motion.md
- linear | progress bars, marquees | MB/animate-expo-motion.md
- spring {duration 400, dampingRatio 1} | default settle, no overshoot | MB/animate-expo-motion.md
- spring {duration 400, dampingRatio 0.8, velocity} | snap back after drag | MB/animate-expo-motion.md
- spring {duration 300, dampingRatio 0.8, velocity} | sheet or drawer snap home | MB/RECIPES.md
- spring {duration 300, dampingRatio 1, overshootClamping true} | sheet dismissal | stops a gap flashing at the screen edge | MB/RECIPES.md
- spring {300, dampingRatio 1, velocity} | swipe row spring back | MB/RECIPES.md
- start scale 0.9-0.97 plus opacity 0, never scale(0) | entrances | MB/animate-expo-motion.md

## Gesture
- projected position past 40% of height | sheet dismiss | velocity decides, so a quick flick dismisses | MB/RECIPES.md
- activeOffsetX +/-10 | horizontal pan inside a vertical list | declares the axis so vertical scroll survives | MB/RECIPES.md
- pressRetentionOffset about 16 | press | small finger drift does not cancel | MB/RECIPES.md
- opacity 1 to 0 and translateY 0 to -12 over 0-60 px scroll | collapsing header content | MB/RECIPES.md
- about 0-52 pt | native large title collapse | MB/RECIPES.md
- about 40% black | sheet backdrop | MB/expo-build-bar.md
- 0.4 | iOS text-button pressed opacity | MB/expo-build-bar.md

## Size and spacing
- 44x44 CSS px / 44x44 pt / 48 dp | minimum touch target; extend with hit slop, not visual size | R/fitts-law.md, MB/animate-expo-motion.md, MB/expo-build-bar.md
- 8-12 px within a group, 32-48 px between, ratio at least 3:1 | grouping | R/law-of-proximity.md
- at least 16 px | padding inside a common region; tint or 1 px hairline, not both | R/law-of-common-region.md
- safe-area inset + 16 | toast bottom offset | MB/RECIPES.md
- at least 60% | imagery share of a browse card | P/data-display/sensory-appeal-cards.md
- about 20% extra white space | around the key block; gains fade above about 60% | LP/structure-layout.md
- 49% | users holding the phone one-handed, thumb at bottom centre | LP/interaction-ux-patterns.md

## Type and contrast
- 4.5:1 body text, 3:1 large text | contrast minimum; the primary action should exceed it | R/contrast.md
- 3:1 large text = at least 24 px or 19 px bold | LP/interaction-ux-patterns.md
- 13-14 px names, 11-12 px details; 9-10 px reads as wireframe | dense mock UI | DS/faux-ui-craft.md
- 16 px body on desktop (12 px acceptable on mobile) | LP/structure-layout.md
- 44-75 characters per line, 66 ideal, over 100 a problem | LP/structure-layout.md
- line height 1.4-1.6x, accessibility note at least 1.45-1.5x | LP/interaction-ux-patterns.md
- at most 3 type weights; 2 typefaces, 3 max | R/visual-hierarchy.md, LP/structure-layout.md
- 3-4 hierarchy ranks | per surface | R/visual-hierarchy.md

## Counts
- 3-5 | visible top-level options | choosing and satisfaction fall past a few | R/paradox-of-choice.md
- 7 or fewer per group; search above about 10 | menus and lists | R/hicks-law.md
- 5-7 | chunk size and recall-dependent list cap | R/millers-law.md, R/serial-position-effect.md
- about 4 | focused working-memory capacity (Cowan); lean to 4-5 for sets held in mind | R/millers-law.md
- 3-7 | content chunk size | R/chunking.md
- 3-5 | tab bar items, always labelled | MB/expo-build-bar.md
- 3-5 choices in the first two screens | onboarding goal question | P/onboarding/goal-driven-onboarding.md
- 4-6 | single-tap cancel reasons | P/errors/churn-feedback-respect.md
- first 9 rows, Modifier+1..9 | shortcut reveal; skip lists under 3 rows | P/navigation/hold-modifier-shortcut-reveal.md
- at most 9 icons per group, at most 5 colours | icon sets | LP/interaction-ux-patterns.md
- about 10 above and below | relative leaderboard window | P/data-display/leaderboard-modes.md
- 3 | centre-stage effect needs three options, gone with two | R/centre-stage-effect.md
- at least 3 content types, runs of at most 2 | feed mix | P/data-display/variable-reward-feed.md
- 15+ people | per-icon comprehension test | LP/element-comprehension-test.md
- 5+ steps | flow that needs a progress indicator | R/goal-gradient-effect.md
- overload signals: 9+ nav items, 12+ list items, 15+ visible form fields, 30 flat toggles | R/millers-law.md

## Behaviour numbers
- 50 ms | appeal judgement forms | LP/structure-layout.md
- about 20% of words read (28% max), scroll about halfway | LP/interaction-ux-patterns.md
- 88% vs 60% | correct prediction, labelled vs unlabelled icon | LP/interaction-ux-patterns.md
- 50% less time | job-title dropdown by popularity vs alphabetical | LP/interaction-ux-patterns.md
- 80% recall at 4-6 items, 20% at 80 | category recall falloff | R/millers-law.md
- 9% of men, 0.5% of women | colour deficiency | R/color-blind-safe-encoding.md
- +82% completion | 2-of-10 pre-stamped card vs unstamped 8-stamp card | R/goal-gradient-effect.md
- about 50% | reward probability with the strongest engagement | R/variable-reward.md
- about 2x | loss felt vs equal gain | R/loss-aversion.md
- +34% | vertical vs horizontal filters (one product's A/B) | LP/interaction-ux-patterns.md

## Conflicts
- Wait cut-offs: R/doherty-threshold.md shows no indicator under 300 ms and a labelled spinner from 2 s; R/predictable-wait-time.md shows none under 1-2 s and progress from 2-3 s.
- Group size: 5-7 (R/millers-law.md, R/serial-position-effect.md), about 4 (Cowan, also in R/millers-law.md), 3-7 (R/chunking.md), 7 or fewer (R/hicks-law.md).
- Exit speed: list exit about 0.7x entrance vs toast exit about 0.8x (300 to 250 ms), same file MB/RECIPES.md.
- Entrance start scale: 0.9-0.97 range vs 0.95 in the never-ship table, same file MB/animate-expo-motion.md.
- Duration cap: under 300 ms everywhere vs toast enter at 300 ms and iOS push at 350 ms (stated as a platform exception), MB/animate-expo-motion.md vs MB/RECIPES.md.
- Screen count: fewer steps lower load vs one question per screen beating a long form on mobile, both in LP/interaction-ux-patterns.md.
