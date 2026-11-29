# Teardowns

Source prefixes R, P, LP, DS, MB: see index.md. Format: product | component | situation | what they do | source. Nothing in vault for Stripe, Vercel, Raycast, ChatGPT or Claude.

- Linear | empty state | first-run project view | names the concept, one sentence, one "New project" button with its shortcut hint | P/empty-states/actionable-empty-state.md
- Linear | command palette | delight | hides shortcuts and small surprises in the palette | P/feedback/delighter-microinteraction.md
- Notion | empty workspace; trash | first run; deleted page | templates and import instead of a blank canvas; trash keeps pages 30 days with restore | P/empty-states/actionable-empty-state.md; P/errors/reversible-cancellation.md
- Apple Mail | menu | Message menu | frequency order, secondary items in a submenu, Forward dimmed (not removed) with no message selected | P/navigation/menu-ordering-by-frequency.md; P/navigation/menu-dim-never-hide.md
- Apple Live Activity / Dynamic Island | compact view, alert | glance | one large value, truncated secondary detail; highlights only the value that crossed a threshold; removed soon after it stops mattering | P/data-display/glanceable-hierarchy-one-value.md; P/feedback/alerting-emphasize-the-trigger.md; P/feedback/auto-remove-when-stale.md
- Apple iOS | native controls | switch, sheet, title, push | switch thumb about 22 pt in about 0.2 s plus haptic; sheet curve cubic-bezier(0.32,0.72,0,1); large title collapses over about 0-52 pt; push 350 ms | MB/expo-build-bar.md; MB/animate-expo-motion.md; MB/RECIPES.md
- HEY | confirmation, onboarding | address claimed | checkmark plus the exact address string; screening is the first task, hinted at first read | P/feedback/celebrate-actions.md; P/onboarding/contextual-onboarding.md
- Kayak | loader | flight search | "Searching 200+ sites" with source-by-source progress | P/loading/labor-illusion-loader.md
- Hopper / Mailchimp / Headspace | permission prompt | timing | location after a flight search; notifications after the first campaign; reminders at the end of session one | P/feedback/user-driven-permission-prompt.md
- Audible | cancel, purchase | after cancel or buy | one-tap reasons after cancel with visible skip; "Reactivate within 7 days" one-tap restore; post-buy screen shows the book in the library | P/errors/churn-feedback-respect.md; P/errors/reversible-cancellation.md; P/feedback/post-purchase-reassurance.md
- Booking.com | social proof, scarcity | hotel page | "127 booked today" and "2 rooms left tonight" from live data | P/data-display/social-proof-stats.md; P/pricing/real-scarcity-prompt.md
- TikTok / Instagram Reels | feed | next item | mixes followed and recommended creators; completion drives the next item | P/data-display/variable-reward-feed.md
- Into the Breach vs Slay the Spire | dense game screen | hierarchy | first works in three reads; second under-weights status icons and reads busy | P/data-display/three-reads-hierarchy.md
- Spotify / Pinterest | item actions | secondary actions | Spotify a short menu over the item; Pinterest an all-inclusive hamburger menu | LP/interaction-ux-patterns.md
- Airbnb | filters | layout | vertical beat horizontal by 34% in its A/B test | LP/interaction-ux-patterns.md
- Credit Karma | mobile signup | form length | one question per screen beat one long page | LP/interaction-ux-patterns.md
- Duolingo / LinkedIn | progress bar | long journey | chunk progress per unit or profile section | R/goal-gradient-effect.md
- Fitbit | progress readout | daily goal | standing progress-to-target display, not a one-off toast | R/feedback-loop.md
- Clash of Clans | leaderboard | rankings | clan-scoped and global side by side | R/leaderboard-design.md
- Foursquare | badges | cheap growing catalogue | dropped badges in 2014 once they stopped changing behaviour | R/reward-proportionality.md
- An ad-agency landing funnel (public teardown, 2026-10; anti-examples) | modal, phone layout | first visit | geo modal about 14 s after load over the hero; exit modal with a small grey X beside a big green button; on phone: 1-10 pills in one row, slider without ticks, tiny modal close, menu closable only by its opener | LP/interaction-ux-patterns.md; LP/structure-layout.md
