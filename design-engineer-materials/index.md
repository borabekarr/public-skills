# design-engineer materials

UX knowledge from a private vault, distilled for the design-engineer skill. Only vault content, nothing added. Sources are paths in the vault's private repo; they record origin and are not links.

Source prefixes:
- R = `.claude/skills/ux-principles/rules/` (137 UX and psychology rules)
- P = `.claude/skills/ux-patterns/patterns/` (41 applied patterns)
- LP = `knowledge/go-to-market/conversion/landing-page-ux/` (4 landing-page UX notes)
- DS = `knowledge/go-to-market/raw/inbox-course-notes-2026-11-07/design/` (4 course notes)
- MB = `knowledge/go-to-market/raw/inbox-course-notes-2026-11-07/mobile/` (5 course notes)

## Files
- thresholds.md: every number, with conflicts between notes.
- teardowns.md: how named products handle an interaction.
- avatars.md: user types, frequency bands, test observations.
- principles.md: 15 merged principles.
- stress-cases.md: states, timing, extremes, rapid input, keyboard, phone, accessibility.
- components/button.md: hit area, press, affordance, icon labels, submit, primary action.
- components/form.md: input shape, fields, recall, chunking, prefill, wizard, progress, pickers, errors.
- components/menu.md: dim not hide, frequency order, sibling count, conventions, context menu, command palette.
- components/sidebar.md: modifier shortcut reveal.
- components/modal.md: interrupts, consequence preview, permissions.
- components/sheet.md: drag, flick, velocity, keyboard, detents.
- components/list.md: bulk delete, swipe, reorder, insert and remove, entrance, header. Table: nothing in vault.
- components/toast.md: toast, banners, auto-remove, alert highlight, reward toasts, notifications.
- components/loader.md: wait bands, visible work, spinner exit.
- components/card.md: hero value, three reads, option grids, card fields, colour-only status, grouping.
- components/feedback-states.md: in-place confirm, named success, endings, post-payment.
- components/empty-state.md: anatomy and kinds, blank canvas.
- components/onboarding.md: first run, novice vs expert.
- components/tab-bar.md: peer tabs, labels, re-tap.
- components/leaderboard.md: ranking modes.
- components/cancel-flow.md: survey after cancel, grace window.
- components/composer.md: one entry; nothing in vault on composer mechanics.
- components/auth-handoff.md: magic link and OTP.

## Considered and skipped
- R marketing and persuasion rules (anchoring, scarcity, reciprocity, authority, framing, curiosity gap, storytelling, commitment, fresh start and others): copy or pricing persuasion, no component behaviour.
- R first-impression rules (aesthetic-usability, halo, priming, mere exposure): nothing testable in a session.
- R team and process rules (confirmation bias, hindsight, law of the instrument, Tesler, availability, second-order effects, Kano): how teams decide, not how users act.
- R retention-strategy rules (investment loops, internal trigger, shaping, temptation bundling, nudge): strategy without UI mechanics.
- P pricing and personalisation (decoy tier, micro-trials, email cadence, real-time personalisation, valid-defaults pricing): marketing or algorithm policy. Live-data scarcity and magic-link handoff kept.
- Cut for size, general advice rather than component mechanics (numbers kept in thresholds.md, ideas in principles.md): P feed mix, sensory-appeal cards, earned-badge styling, felt-time waits, generated-look pass, unfamiliar nav labels, moved features, decision fatigue and forks, default effect, reactance to forced steps, stress vs task difficulty, landing hero clarity.
- ux-patterns SKILL.md and plans/UX Flows/onboarding.md: index and two catalogue stubs, no mechanics.
- LP/message-placement-and-dwell-time.md: physical-store signage research; nothing component-specific.
- LP copy, funnel and compliance sections (benefits vs features, BOFU/TOFU, proof volume, thank-you pages, cookie notes): marketing and legal.
- MB framework internals (animation threads, gesture-library migration, list performance, bundles, packages): framework code. Their numbers are kept.
- Course notes under product/ (teams, leadership, commissioning software) and ai-tooling/: not about using a UI.
- knowledge/_v3 Landing Pages cards: conversion-rate benchmarks and page metrics, not interaction behaviour.
