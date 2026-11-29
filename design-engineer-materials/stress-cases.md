# Stress cases

Source prefixes R, P, LP, DS, MB: see index.md.

## States
- Force empty, loading and error one by one. | MB/expo-build-bar.md
- Empty kinds: first-time, user-cleared (undo), no filter results, no access, load error (never styled as empty). | P/empty-states/actionable-empty-state.md
- Menu with nothing actionable still opens. | P/navigation/menu-dim-never-hide.md
- Auto-remove never hides an actionable error or a receipt. | P/feedback/auto-remove-when-stale.md
- Declined permission: cached, soft re-ask later. | P/feedback/user-driven-permission-prompt.md
- Progress after a validation error (no reset); 5+ steps without progress. | R/goal-gradient-effect.md
- Step 4-5: earlier choices restated? | R/continuity-information-slippage.md
- Returning user: blank checkout, address re-entry. | R/parkinsons-law.md
- Critical alert styled as promo banner: was it seen? | R/banner-blindness.md
- Selected vs unselected too subtle; several tiers highlighted. | R/von-restorff-effect.md
- Notification mid-checkout or mid-edit. | R/achievement-notification-timing.md

## Timing
- Sub-300 ms ops (spinner flicker); over 10 s; over 60 s. | R/doherty-threshold.md
- Same op taking 30 s once, 5 min the next. | R/predictable-wait-time.md
- Finishes faster than expected; instant result with no visible work. | P/loading/labor-illusion-loader.md
- Stated vs real duration ("two-minute setup"). | R/planning-fallacy.md

## Content extremes
- Titles at twice normal length; long names; missing images; demo values that must fit. | MB/expo-build-bar.md; LP/structure-layout.md; DS/faux-ui-craft.md
- 30 flat toggles, 14 nav items, 16-digit codes, 15+ field forms. | R/millers-law.md; R/chunking.md
- Dynamic Type XL and 200% text (never animate to a hard-coded height); dark and light. | MB/expo-build-bar.md

## Rapid input and interruption
- Double-tap: no double navigation or submit; loading shows at once. | MB/expo-build-bar.md; LP/interaction-ux-patterns.md
- Grab a sheet or row mid-spring: continues from the current value. | MB/RECIPES.md; DS/faux-ui-craft.md
- Rapid-fire list updates: batch or suppress reorder motion. | P/data-display/animate-single-row-on-reorder.md
- Repeat delete and confirm across many items, then test undo. | R/autopilot-slip-recovery.md
- Drag: finger hides the target (proxy above it); pointer offset kept; pan in a scroller declares its axis. | DS/rauno-interaction-design.md; DS/faux-ui-craft.md; MB/RECIPES.md
- Background mid-flow and return; kill and relaunch; offline actions queue or fail loudly. | MB/expo-build-bar.md

## Keyboard and input
- Keyboard only: Tab, Enter, Space, arrows reach everything; visible focus; Esc closes modals; skip link; paging instead of infinite scroll. | LP/interaction-ux-patterns.md
- Hover-gated content on keyboard, voice and phone. | LP/interaction-ux-patterns.md
- Modifier shortcuts claimed by browser or OS; lists under 3 rows; touch. | P/navigation/hold-modifier-shortcut-reveal.md
- On-screen keyboard over a focused input, an open sheet, a footer; right keyboard type. | MB/expo-build-bar.md; MB/web-phone-testing.md

## Narrow widths and phones
- Ten choices in one row; slider without ticks; tiny modal close; full-screen menu with no own close. | LP/interaction-ux-patterns.md
- Notch clipping; bottom button or toast under the home indicator. | MB/expo-build-bar.md; MB/RECIPES.md
- Slowest supported real device, release build; emulator is a preview. | MB/web-phone-testing.md

## Accessibility settings
- Reduced motion: fewer and gentler, not zero (keep opacity and colour; drop translation, scale, parallax, overshoot). | MB/animate-expo-motion.md
- Colour-only errors; CSS off; zoom disabled; grayscale and colour-blind simulation. | LP/interaction-ux-patterns.md; R/color-blind-safe-encoding.md
