# Toast, banner, alert, notification

Source prefixes R, P, LP, DS, MB: see ../index.md.

## Toast hidden or misused
- Situation: an uninvited message appears at the bottom of a phone.
- What goes wrong: "It's under the home bar." / "My error was in a toast and I missed it."
- Cause: bottom offset ignores the safe area; errors routed through toast.
- Fix: enter 300 ms ease-out, exit 250 ms in the direction it came from; bottom = safe-area inset + 16; validation errors and upsells never ride a toast (toast is for low-stakes, auto-dismissing news).
- Why: uninvited motion should be quicker and quieter on the way out.
- Source: MB/RECIPES.md; LP/interaction-ux-patterns.md

## Critical message ignored
- Situation: an account-level or critical message shown in banner style.
- What goes wrong: "I never saw it."
- Cause: users filter ad-like visuals pre-attentively; logs still show it as displayed.
- Fix: style critical messages unlike promotional ones; put the info inline or use toast, modal or inline alert; test whether users actually saw it.
- Why: the failure is silent, so the team cannot see it in logs.
- Source: R/banner-blindness.md

## Stale item needs manual clearing
- Situation: a transient surface whose information is no longer relevant.
- What goes wrong: "I have to clear this every time."
- Cause: it stays until dismissed.
- Fix: when relevance ends, a short timer then auto-remove; manual dismiss still works. Never auto-remove receipts, confirmation numbers or errors that need action.
- Why: the delay lets the final state be read; removal avoids a recurring chore.
- Source: P/feedback/auto-remove-when-stale.md

## Alert lights the whole surface
- Situation: an alert fires on a surface with several values.
- What goes wrong: "Something lit up but I can't tell what changed."
- Cause: the whole surface is highlighted.
- Fix: highlight, colour or scale only the triggering element; keep the rest calm; emphasis settles by itself.
- Why: answers "something changed" and "what changed" in one glance.
- Source: P/feedback/alerting-emphasize-the-trigger.md

## Reward toast interrupts
- Situation: an achievement or reward unlocks.
- What goes wrong: "A modal interrupted my checkout." / "The toast faded and I lost it."
- Cause: one notification style for everyone; blocking modal mid-task; no stored record.
- Fix: new users get an immediate small toast; experienced users get it at the next natural break; keep a reviewable list; size the reward to the effort (no badge for logging in); defer if it would distract from a critical action.
- Why: timing decides whether the causal link is learned; cheap rewards get ignored.
- Source: R/achievement-notification-timing.md; R/reward-proportionality.md

## Notification without next step
- Situation: push, email or in-app prompt.
- What goes wrong: "It told me something happened but not what to do."
- Cause: fragment trigger; generic landing link.
- Fix: "X happened. Do Y."; link straight to the target; let users set their own triggers and honour them exactly; badge counts only from real events.
- Why: a complete trigger avoids a context switch; inflated signals create avoidance.
- Source: R/external-trigger.md; R/self-initiated-triggers.md; R/variable-reward.md
