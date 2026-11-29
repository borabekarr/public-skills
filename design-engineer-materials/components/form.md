# Form, input, wizard

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Input rejected for its shape
- Situation: user types a phone number, date or email in their own format.
- What goes wrong: "It rejected my phone number because I used dashes."
- Cause: strict mask; case or whitespace rejected; exact-match search.
- Fix: parse the natural shape, normalise internally, store one canonical form, show one consistent format; validate only genuinely ambiguous input. Stay strict for passwords, tokens and payment values.
- Why: the system bears the cost of variation, not the user.
- Source: R/postels-law.md

## Field fights the typist
- Situation: user fills fields on phone or desktop.
- What goes wrong: "Wrong keyboard, no autofill, the error flashes while I type, and I don't know why you ask this."
- Cause: placeholder used as label; missing input types; per-keystroke validation; unexplained sensitive question.
- Fix: label above the field, visible after focus; set keyboard type and autocomplete (one-time-code for OTP); return key goes to next field, last one submits; validate on blur or submit, error under the field until fixed; reason for a sensitive question beside it; an explicit "I don't have this" path; defer optional fields; order dropdowns by popularity; clear field borders; radio groups in fieldset and legend.
- Why: switching a job-title dropdown from alphabetical to popularity order cut time on that field by 50%.
- Source: MB/expo-build-bar.md; LP/interaction-ux-patterns.md

## Must recall instead of pick
- Situation: user must type something the system could offer (format, command name, value).
- What goes wrong: "I don't remember the exact spelling."
- Cause: free text forces recall; search demands exact spelling.
- Fix: picker or select where choices are known; autocomplete and forgiving spelling. Keep recall input (command palette, shortcuts) for experts with a recognition fallback.
- Why: recognition is easier than recall; trained experts can be faster by recall.
- Source: R/recognition-over-recall.md

## Long block or long code
- Situation: 15+ visible fields, or an identifier shown as one long string.
- What goes wrong: "I lose my place and mistype the long number."
- Cause: an undifferentiated block exceeds working memory.
- Fix: chunk codes into groups (16-digit card number in groups); content in chunks of 3-7 with visible breaks; strong defaults on low-stakes fields.
- Why: fewer, larger units fit working memory; chunk size should follow the data's own structure.
- Source: R/chunking.md; R/millers-law.md

## Returning user re-enters everything
- Situation: returning user at checkout or a long signup.
- What goes wrong: "It asks for my address again."
- Cause: no autofill, no saved preferences, no defaults, non-essential fields.
- Fix: autofill known data; persist preferences; preselect when one option dominates; remove non-essential fields; visibly skip steps for known users. A high-stakes flow that ends too fast can feel reckless, so keep one chosen beat.
- Why: users pace themselves to the length the surface implies.
- Source: R/parkinsons-law.md

## Wizard loses context
- Situation: step 3-5 of a journey, or the review/confirm step.
- What goes wrong: "I forgot what I picked and why I'm here."
- Cause: steps shown in isolation; no summary; scroll or context reset between steps.
- Fix: restate prior choices at decision points; bridge copy ("what just happened, what's next"); keep progress, breadcrumbs and running totals visible; header and nav constant; review and error-recovery steps may change layout because the task changed. Avoid recaps so heavy they become friction.
- Why: working memory loses context every step; coherence beats surface consistency.
- Source: R/continuity-information-slippage.md; R/coherence-over-consistency.md

## Progress lies or resets
- Situation: multi-step flow, checklist or profile completion.
- What goes wrong: "The progress bar reset." / "I don't know how far I am."
- Cause: fabricated progress; reset on a validation error; no indicator on 5+ steps.
- Fix: real progress only; "1 of N" labels; preview the reward from the second-to-last step; chunk long bars into segments.
- Why: goal-gradient pull works only when completion is real and reachable.
- Source: R/goal-gradient-effect.md

## Slider and pill row on a phone
- Situation: picking a value on a narrow screen (slider, 1-10 pills).
- What goes wrong: "I couldn't see the threshold." / "The pills are too narrow to hit."
- Cause: no tick labels; ten targets in one row.
- Fix: show tick labels; split ten choices across rows so each target stays at least 44 pt.
- Why: hidden thresholds and narrow targets.
- Source: LP/interaction-ux-patterns.md; MB/expo-build-bar.md

## Error message without a fix
- Situation: validation, payment or system error.
- What goes wrong: "It says something is wrong but not what to do." / "It's blaming me."
- Cause: raw backend string; passive jargon; blame-the-user copy; no example.
- Fix: classify the error (commission, omission, wrong action, motor control), then write four parts: what happened, why it matters, the specific fix, a worked example ("End date must be after May 3, 2026. Try a date in June or later"); active voice; describe the system's state, not the user's fault; end on a resolved state; no jokes or upsell. Test with the real target population, ideally people who just hit the failure. Skip for debounced search typos.
- Why: the stuck user is at peak attention; bad experiences imprint deeper than good ones.
- Source: P/errors/plain-language-error-recovery.md; R/plain-language-error-messages.md; R/self-serving-bias.md; R/empathy-gap.md
