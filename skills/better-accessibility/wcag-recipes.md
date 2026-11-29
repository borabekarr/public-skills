# WCAG 2.2 recipes

Detail behind `SKILL.md`. Read the section the finding touches.

## Criteria, not conventions

A finding cites a WCAG 2.2 Level A or AA criterion by number, or a concrete task an assistive-tech user cannot finish. AAA criteria, APG conventions, outline rules (one `<h1>`, no skipped levels), validate-on-submit style and the 44px and 40px targets are recommendations, never HIGH. Keep an established, usable density.

## Focus not obscured (2.4.11)

A focused element must never sit fully behind a sticky header, footer or cookie banner. Pad the scroller: `scroll-padding-block-start` for the header height, `scroll-padding-block-end` for a sticky footer. Anchor targets use `scroll-margin-block-start` only where the scroller sets no scroll-padding. Never set both for one header, they add up.

## Dialogs

- Prefer native `<dialog>` with `showModal()`: background goes inert, Escape closes. On close, `triggerRef.current?.focus()`.
- A custom overlay needs `role="dialog"`, `aria-modal="true"`, a name via `aria-labelledby`, and `inert` on everything behind it. Render the overlay outside the inert container (portal or sibling): `inert` on an ancestor disables the dialog too.
- On open, focus the first focusable element. For a destructive confirmation focus the least destructive action. On close, return focus to the trigger, or the nearest logical container if the trigger is gone.

## Keyboard extras

- Combobox keeps DOM focus in the input: point `aria-activedescendant` at the highlighted option and update it on arrow keys.
- Tabs: Home and End jump to first and last. Automatic activation when panels render instantly, manual (Enter or Space) when switching is expensive.
- Escape dismisses what opened last: tooltip, then menu, then dialog. Enter in a `<textarea>` inserts a newline.

## Route changes in an SPA

Navigation resets nothing. On route change set `document.title` to the new context (most specific first: `Billing · Settings · Acme`, 2.4.2), then move focus to the new view's `<h1>` or `<main>` with `tabindex="-1"`. Restore scroll on back and forward, scroll to top on a new navigation.

## Hit areas and gestures

- Spacing exception (2.5.8): an undersized target passes when a 24px circle centred on its box touches no other target or undersized target's circle. Simple case: 20px targets need a 4px gap. Check the equivalent-control, inline, user-agent and essential exceptions before reporting.
- Extend a hit area with a pseudo-element on the wrapping `<label>` or the `<button>`, never on `<input>` (no reliable `::before`). A wrapper that is not the input's `<label>` takes the click and toggles nothing. Where the extension collides with a neighbour, shrink it to the largest size that does not.
- A decorative layer over interactive content (scrim, glow, sheen, full-bleed `::after`) swallows pointer events and the control below looks live and does nothing. Give it `pointer-events: none` (and `aria-hidden="true"` if it is an element). A modal scrim that dismisses on click is a control, keep its events.
- Every drag needs a single-pointer alternative (2.5.7): move up and down buttons on a sortable row, a menu on a kanban card. Pinch or swipe needs one too (2.5.1).
- `touch-action: none` only on the surface that implements its own pan, zoom or drag. At page level it kills scrolling.

## Timers and autoplay (2.2.2)

- Moving, blinking or scrolling content longer than 5 seconds needs a visible pause control. Auto-updating content needs one at any length. A muted looping hero video counts.
- Toasts that carry an action or an error stay until dismissed. A routine toast stays at least 5 seconds and pauses while hovered or focused.
- Never put the only route to an action (an Undo link) in a timed element.

## Announcing a change

Work down, stop at the first match:

1. Focus moves there anyway (opened modal, first invalid field): nothing extra.
2. Tied to one control (field error, character count): `aria-describedby`.
3. Non-urgent, not tied to a control (toast, "Saved", result count): `role="status"`, which is polite plus atomic.
4. Urgent, not tied to a control (form-level failure, session expiry): `role="alert"`.

Never move focus to a toast. Loading: `aria-busy="true"` on the updating region, announce "Loading…" politely, then the outcome ("Loaded, 12 results"). Keep messages short, atomic regions re-read whole.

## Names and ARIA traps

- Label in Name (2.5.3): visible text must start the accessible name. A button showing "Send" with `aria-label="Submit message"` breaks voice control.
- Prefer visible text or `aria-labelledby` over `aria-label`: invisible, drifts out of sync, mishandled by translation tools.
- `aria-label` on a plain `<div>` or `<span>` is ignored (generic role cannot be named). `<button role="button">` is noise. A dangling `aria-labelledby` id silently gives no name. `role="menu"` on a nav list promises app-style arrows, use `<nav>` plus a list.
- Multiple landmarks of one type need distinct labels (`<nav aria-label="Breadcrumbs">`).

## Disabled and pending controls

- Native `disabled` leaves the tab order, blocks activation and excludes the control from submit. `aria-disabled="true"` only announces: block pointer, keyboard and form behaviour yourself and style it (forced-colors included). Never set both.
- A tooltip on a natively disabled control never opens for keyboard or touch users. Put the reason in visible text beside it, or use `aria-disabled` so it stays focusable.
- A pending submit uses `aria-disabled` and ignores repeat clicks in the handler: native `disabled` on the focused button drops focus to `<body>`. Keep the original label beside the spinner.
- Never disable submit to gate validation. One exception: a destructive confirmation whose label states its single requirement (type the object's name).

## SVG, media, zoom

- Decorative SVG `aria-hidden="true"`. Meaningful inline SVG `role="img"` plus `aria-label`, or `<title>` first with `aria-labelledby`. A missing `alt` is worse than `alt=""`: screen readers read the file name.
- Prerecorded video needs captions (1.2.2), prerecorded audio a transcript (1.2.1). No autoplay with sound (1.4.2).
- The 320px of 1.4.10 is a 1280px viewport at 400% zoom. Tables, maps and code blocks may scroll inside their own container. Write media queries in `rem` so a larger browser font size flips to the narrow layout.

## Detection

| Pattern | Fix |
| --- | --- |
| `role="button"` or `role="tab"` with no key handler | Native element, or the APG key map |
| `aria-hidden` on an ancestor of a button, link or input | Remove it or make the subtree inert |
| Tooltip on a natively `disabled` control | Text beside it, or `aria-disabled` |
| Drag handler or sortable library with no button path | Add a single-pointer alternative (2.5.7) |
| Region mounted with its text, `{msg && <div role="status">}` | Render the empty region first, then update |
| `aria-label` text omits the visible label | Start the name with the visible text |
| Glow, scrim or `::after` over a control with no `pointer-events: none` | Add it |
| Sticky header with no `scroll-padding-block-start` | Set it to the header height |

## Markup traps the audit misses
- Tailwind preflight sets `list-style: none` on `ul` and `ol`. The source says Safari then drops the list semantics outside `<nav>`, and the same for `display: flex` or `grid` on the list. A real list keeps `role="list"`. A list that is not a list (separate paragraphs, a checkbox or radio group, which already announce count and position) is not marked up as one.
- No heading inside `<summary>`: some browsers expose summary as a button and strip its children's roles. A disclosure that needs a heading is a heading wrapping a `<button aria-expanded>`.
- A custom `role="button"` on a non-button: Enter on `keydown`, Space on `keyup`, with `preventDefault()` on the Space `keydown` so the page does not scroll. Native `<button>` and `<a href>` get no handler.
- Skip link target: prefer the first heading inside `<main>` (`<h1 id="content" tabindex="-1">`) over `<main tabindex="-1">`. A click inside a focusable container resets the sequential focus start to it, and screen magnifiers may not follow focus to an unfocusable target. Content before that heading is skipped.
- Live-region text written while a dialog is open or a subtree is `inert` is lost or read from DOM the user cannot reach. Write it after the dialog state settles.
- Hiding, by intent: visible to all = plain render; screen reader only = `.visually-hidden`, last resort; visual only = `aria-hidden="true"`, never on anything focusable; hidden for all = `hidden` or `display: none`.
- Put help text above the input, so an autofill or autocomplete popup does not cover it while the user types.
- Generated content: meaningful text never lives in `content` (WCAG F87, keep it in the DOM). `content: url(x.svg) / "Save"` adds alt text only when the DOM does not already say "Save", else it reads twice. `content: "→" / ""` silences decorative text; never `/ ""` on an image, it is presentational already. Emoji alt only when it differs from the official name. Browsers without the `/` syntax drop the whole declaration, so put a single-value `content` line first. Support: not stated in the source (macro-rendered), recheck.
