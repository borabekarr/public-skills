# Auth handoff (magic link, OTP)

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Lost place after checking email
- Situation: login or checkout needs an external app (email, authenticator).
- What goes wrong: "I left to check email and lost my place."
- Cause: the handoff lands on the app home screen.
- Fix: deep-link to the exact step; label the button with the action ("Open magic link email", not "Check email"); detect completion on return and advance without a manual refresh; OTP fields use the one-time-code content type. Not where deep links are unreliable or would expose sensitive state.
- Why: removes search time at the most fragile moment.
- Source: P/pricing/sniper-link-checkout.md; MB/expo-build-bar.md
