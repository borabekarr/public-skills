---
name: better-accessibility
description: "Global web-a11y reference (focus, keyboard, ARIA, forms, screen readers, hit areas, reduced motion). Use building/reviewing UI, modals, menus, forms, widgets, or user says \"make this accessible\"."
---
# Accessibility Engineering

Accessibility is the floor for interface craft, not a compliance checkbox bolted on at the end. Most of it is free if you use the platform: native elements ship with keyboard support, real labels announce themselves, and a visible focus ring is one CSS rule. Apply these principles when building or reviewing UI code, matching the project's existing styling system.

When reviewing, walk the interface as a keyboard-only user first (every flow must complete without a mouse), then as a screen-reader user: does each control announce a name, a role, and its state? When unsure, prefer the platform default over a custom rebuild, and remove ARIA rather than add it.

Deeper material: read `references/accessibility-rules.md` when checking a component against the legal floor of accessibility by jurisdiction (WCAG, ADA, EN 301 549).

Criterion-level recipes (focus not obscured 2.4.11, dialogs and `inert`, SPA route changes, timers 2.2.2, hit-area exceptions, drag alternatives 2.5.7, announcement ladder, disabled and pending controls): read `wcag-recipes.md` in this folder. A finding cites a WCAG 2.2 A or AA criterion or a task a user cannot finish, anything else is a recommendation and never HIGH.

Rendered-pair contrast measurement and color remediation are covered by `better-colors`; visual text sizing and iOS input zoom by `better-typography`; spatial RTL layout by `better-layout`.

## Core Principles

### 1. Native Elements First

Don't use ARIA when a native element exists. `<button>` for actions, `<a href>` for navigation (must support Cmd/Ctrl/middle-click), never `<div onClick>`. No ARIA is better than bad ARIA.

### 2. Visible Focus Rings

Style `:focus-visible`, not bare `:focus`, so keyboard users get a ring and mouse users usually don't. Prefer the browser's unmodified focus indicator. If the design needs a custom ring, use a project focus token or another explicit color and verify the complete indicator against every adjacent color it crosses; `currentColor` is acceptable only after the same check. Use at least a 2px solid perimeter or an equivalent visible area. Never use `outline: none` without a verified replacement, and preserve system colors in forced-colors mode.
When a widget must know the input mode, keep a flag: set `data-keyboard` on the widget on `keydown` and remove it only on `pointerdown` (clearing it on pointer movement hides the ring whenever the mouse brushes past). Under the flag, key-driven changes land at once with transitions off, since a held key repeats faster than any motion. WebKit stops matching `:focus-visible` after arrow keys move focus between radios, so also show the ring for `[data-keyboard] :focus`. Never style bare `:focus` alone: Chrome and Firefox focus a radio on click.

### 3. Full Keyboard Support

Every pointer interaction needs a keyboard path, following the ARIA APG patterns: Escape closes overlays, arrow keys move within composite widgets (tabs, menus, listboxes), Tab moves between widgets, Enter and Space activate. Only `tabindex="0"` (join the natural tab order) and `tabindex="-1"` (programmatic focus), never positive values. Composite widgets use roving tabindex: the active item is `0`, all others `-1`.

- Prove reach from keys pressed in the running page, never from the markup. Send trusted key events (Playwright `keyboard.press`, not a dispatched `KeyboardEvent`, which never moves focus), Tab from the top until focus leaves the page, Shift+Tab back, and log each stop as role and name from `document.activeElement`. A stop not pressed is "Not verified".
- Compare the stops with what the page shows. A clickable element the walk never lands on is a finding, however minor the control. Focus landing inside a closed drawer or hidden panel means that panel needs `inert`.
- After removing something by keyboard (delete a row, dismiss a toast, collapse a section, submit a form), focus lands on a neighbour, the container or the result. Focus left on `body` is a finding.
- Cite each finding by stop number and the key that failed, for example "stop 12, Space does nothing on Notifications".
### 4. Trap and Restore Focus

Modals set `inert` on background content, move focus inside on open, and return focus to the trigger on close. Add `overscroll-behavior: contain` so background content doesn't scroll.

### 5. Minimum Hit Area

WCAG 2.5.8 Level AA baseline is a 24x24 CSS-pixel target or one of its defined exceptions. For easier activation, aim for 44x44px in touch contexts and 40x40px in desktop interfaces when density permits. Extend with a pseudo-element if the visible element should stay smaller. Never let extended hit areas overlap.
### 6. Label and Type Every Control

Every input gets a `<label for>` or wrapping `<label>`; a placeholder is never a label, and label and control share one hit target. Add `autocomplete` with a meaningful `name`, and the correct `type`/`inputmode`. On phones also set `enterKeyHint` (`send`, `search`, `done`) so the return key says what it does, and `autoCapitalize="none"` with `autoCorrect="off"` on usernames and codes (React casing). Never block paste; users paste passwords and one-time codes.

### 7. Errors That Announce

Validation timing and message rules: `references/form-validation.md`.

Keep submit enabled until the request starts, then disable with a spinner while keeping the original label. Validate on submit: mark failing fields `aria-invalid="true"`, point `aria-describedby` at the inline error text, focus the first invalid field. Use `aria-disabled="true"` only when retaining focusability is intentional, then block pointer/keyboard/form behavior explicitly.

### 8. Accessible Names Everywhere

Icon-only buttons need a descriptive `aria-label` (, not new content). Visible label text must appear in the accessible name. Decorative elements get `aria-hidden="true"`, never on a focusable element.

### 9. Don't Rely on Color Alone

Status needs a redundant cue: icon, text, or underline alongside color. Determine the applicable WCAG contrast requirement, then hand the rendered foreground/background pair to `better-colors` to measure. Report a failing pair and the requirement it misses; do not change project colors unless asked.

### 10. Honor prefers-reduced-motion

Wrap motion in `@media (prefers-reduced-motion: no-preference)`. Under reduced motion, replace slides and scales with opacity crossfades; kill parallax and autoplay entirely. Independent of the preference: autoplaying media needs a visible pause control, and toasts carrying actions or errors stay until dismissed.

### 11. Announce Dynamic Content

Use `aria-describedby` for field-specific validation, a polite live region (`role="status"`) for non-urgent updates not tied to a control, and `role="alert"` only for urgent errors not tied to a control. For reliable repeated polite announcements, render a stable empty region before updating its text; test with target screen readers.

### 12. Alt Text by Purpose

Decorative images get `alt=""`, informative images describe the meaning, functional images describe the action: a search icon button is `alt="Search"`, not `alt="magnifying glass"`.

### 13. Structure Is Navigation

Use headings that describe their sections and form a coherent outline. Expose one visible primary `<main>` landmark. When repeated navigation or chrome precedes it, make a "Skip to content" link the first focusable element.

Find-in-page is navigation too: collapsed content must stay searchable. Prefer native `<details>`, which browsers auto-open on a find match. For a custom accordion, keep closed panels mounted (Radix/shadcn: `forceMount`) and hide them with `hidden="until-found"` instead of unmounting or `display: none`; listen for the `beforematch` event to flip your open state so the trigger's `aria-expanded` stays true. React 18 treats `hidden` as a boolean, so set the value through a ref (`el.setAttribute('hidden', 'until-found')`) and attach `beforematch` with `addEventListener`. Until revealed, the content is findable but not read by screen readers, and browsers without support simply keep it hidden, so this is progressive enhancement.

### 14. Survive Zoom and Text Resize

The page must work at 200% zoom and reflow at 320px width without horizontal scrolling. Use `min-height` instead of fixed `height` on text containers, prefer `rem` breakpoints where they fit the codebase's conventions, and never use `user-scalable=no` or `maximum-scale=1`.

## Common Mistakes

| Mistake | Fix |
| --- | --- |
| `outline: none` to remove the focus ring | Style `:focus-visible` instead; mouse clicks won't show it |
| Custom focus color assumed to work everywhere | Verify the full indicator against every adjacent color and in forced-colors mode |
| `<div onClick>` for a button or link | `<button>` for actions, `<a href>` for navigation |
| Placeholder used as the only label | Add a visible `<label for>`; placeholders disappear on input |
| Positive `tabindex` to fix focus order | Fix the DOM order; only use `0` and `-1` |
| `assertive` live region for a routine toast | Use `polite`; reserve `assertive` for errors |
| `aria-hidden="true"` on a focusable element | Remove it or make the element non-focusable |
| Functional icon alt describes the picture | Describe the action: `alt="Search"`, not `alt="magnifying glass"` |
| `maximum-scale=1` to stop iOS input zoom | 16px input font on mobile (see `better-typography`); never block zoom |
| Closed accordion panels unmounted or `display: none`, so Cmd/Ctrl+F misses them | Native `<details>`, or keep mounted with `hidden="until-found"` (see Structure Is Navigation) |
| Submit disabled until the form is valid | Keep it enabled; validate on submit and focus the first error |
## Review Output Format

Use this format only when the user asks for a standalone accessibility review. When an orchestrating skill provides its own output format, let that take precedence and supply domain findings to it instead.

Severity ladder and verdict guard (never `Approve` coverage you did not inspect): `references/review-severity.md`.

Present the review in two parts.

### Findings

Group confirmed findings by principle. Use a markdown table with **Severity**, **Location**, **Before**, **After**, and **Why** columns.

- **Severity**: `HIGH` prevents a task, hides content from assistive technology, or is a systemic failure; `MEDIUM` makes an interaction meaningfully harder; `LOW` is isolated polish.
- **Location**: cite `path/to/file:line`. If no source files exist, cite the exact screen and component instead.
- **Before / After**: current implementation and an actionable replacement.
- **Why**: name the violated principle and its user impact.

Consolidate a repeated systemic issue into one row and list every affected location. Omit principles with no findings.

Example row:

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| HIGH | `src/button.css:12` | `button:focus { outline: none; }` | `button:focus-visible { outline: 2px solid; outline-offset: 2px; }` | Keyboard users cannot see focus |

### Verification and Verdict

1. **Verification**: list the exact checks run and their observed results (keyboard traversal, accessible-name inspection, screen-reader or automated checks). If a check was not run, state what still needs verification.
2. **Verdict**: `Block` if any `HIGH` finding remains, `Needs changes` if only `MEDIUM`/`LOW` findings remain, `Approve` only when no actionable findings remain.

When there are no findings, state "No actionable accessibility findings", report verification, and end with `Approve`.
