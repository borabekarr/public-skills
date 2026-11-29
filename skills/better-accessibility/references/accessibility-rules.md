# Accessibility rules

Universal rules for the legal floor of accessibility plus the craft
commitments that go beyond it. The active design system decides brand
appearance; this file decides which rules a component or page must clear
before it ships.

Grounded in: WCAG 2.2, ISO/IEC 40500:2025, ADA Title II 2024 + 2026 IFR,
EN 301 549 v3.2.1, WAI-ARIA 1.3 + AccName 1.2, WebAIM Million 2026 (Feb 2026).

---

## Legal floor by jurisdiction

| Jurisdiction | Standard | Floor |
|---|---|---|
| EU (EAA, live 2025-06-28) | EN 301 549 v3.2.1 | WCAG 2.1 AA |
| US public sector (ADA Title II) | 2024 final rule | WCAG 2.1 AA |
| US federal IT procurement (Section 508) | Revised 508 | WCAG 2.0 AA |
| US private sector (ADA Title III) | No federal standard | WCAG 2.1 AA de facto |

**Practical rule:** target **WCAG 2.2 AA**, it clears WCAG 2.1 AA legal floors in both jurisdictions and prepares for EN 301 549 v4.1.1.

---

## Touch targets

| Bar | SC | Size |
|---|---|---|
| AA (legal floor) | 2.5.8 Target Size (Minimum) | **24×24 CSS px** |
| AAA (craft commitment) | 2.5.5 Target Size (Enhanced) | 44×44 CSS px |

The Spacing exception (24 px exclusion circle around target doesn't intersect adjacent ones) is what icon-button toolbars rely on. Don't use the other exceptions to justify undersized primary actions.

---

## Focus visibility

Removing the focus outline via CSS is a **triple failure**: 1.4.11 Non-text Contrast, 2.4.7 Focus Visible, and 2.4.13 Focus Appearance (AAA).

- Use `:focus-visible` for keyboard users; suppress for mouse clicks only when an alternative non-color affordance exists.
- AAA (2.4.13): indicator area ≥ 2 CSS px perimeter of the component, contrast ≥3:1 between focused and unfocused states. A 1-px outline at 3:1 doesn't qualify.

---

## Form inputs

Default form-error wiring (WCAG 2.2 + ARIA APG):

```html
<label for="email">Email</label>
<input id="email" type="email" required
       aria-describedby="email-hint email-error"
       aria-invalid="true">
<span id="email-hint">Used for receipts only.</span>
<span id="email-error" role="alert">Email must include @ and a domain.</span>
```

- `aria-describedby` is the production default; `aria-errormessage` has incomplete screen-reader support as of 2026-05: treat as progressive enhancement.
- WCAG 3.3.7 Redundant Entry is **Level A**: re-asking for data already entered in the same process fails unless the site auto-populates.
- WebAIM Million 2026: 51% of top 1M home pages have at least one missing form-input label. Don't contribute to this.

---

## Keyboard operability and semantic structure

- **Tab reachability** (2.1.1, Level A): every interactive element reachable and operable via keyboard. `tabindex="-1"` removes from tab order; `tabindex` >0 breaks document order: don't use.
- **Activation keys** (2.1.1): `<button>` activates on Enter and Space; `<a href="…">` on Enter. Bare `<a>` without `href` is not focusable: use `<a href="…">` for navigation, `<button>` for actions.
- **No keyboard trap** (2.1.2, Level A): focus must leave any component via standard keys. Modal dialogs trap focus until Escape/close: that's correct, not a violation.
- **Focus order** (2.4.3, Level A): tab order follows meaningful reading order. Fix the DOM, don't use positive `tabindex`.
- **Native control first** (anchored on 4.1.2 Level A): `<button>` is keyboard-operable, focusable, name-resolvable, announced as a button: for free. `<div role="button" tabindex="0">` requires re-implementing all of that.
- **Document language** (3.1.1, Level A): `<html lang="...">` required.
- **Heading hierarchy** (1.3.1, 2.4.6 Level AA): one `<h1>` per page, don't skip levels. Visual size and heading level are independent.
- **Landmarks** (1.3.1, 2.4.1 Level A): use `<header>` `<nav>` `<main>` `<aside>` `<footer>`. A page with no landmarks is a wall of divs.
- **Text alternatives** (1.1.1, Level A): `<img alt="...">` for content images, `alt=""` for decorative; `aria-label` on icon-only buttons.

---

## ARIA discipline

WebAIM Million 2026: ARIA pages average **59.1 errors** vs 42 on non-ARIA pages. Deployment outpaces correctness. Never invent ARIA.

---

## Common mistakes (lint these)

- "Target Size 44×44 is the AA bar": 44×44 is AAA (2.5.5). AA is **24×24** (2.5.8).
- "18 px = large text": threshold is 18 *pt* regular (~24 px) or 14 pt bold (~18.5 px).
- "EAA = WCAG 2.2 AA": EN 301 549 v3.2.1 references WCAG 2.1, not 2.2.
- "Section 508 = WCAG 2.1 AA": Revised 508 still references WCAG 2.0 AA as of 2026-05.
- "Tabindex fixes focus order": `tabindex` >0 almost always makes it worse. Fix the DOM.
- "Modal trapping focus = keyboard trap": modal focus trap until Escape/close is correct.
- "Heading size = heading level": visual and semantic hierarchy are independent.
- "Adding ARIA improves accessibility": empirically the opposite (WebAIM Million 2026).
- Bare `<a>` with click handler: not focusable, not keyboard-operable. Use `<button>`.
- `outline: none` without replacement: triple failure: 1.4.11, 2.4.7, 2.4.13.
- Placeholder text as the only label: fails 1.3.1 and 3.3.2.
- `<div role="button">` without keyboard handling, focus, or `aria-pressed`.
