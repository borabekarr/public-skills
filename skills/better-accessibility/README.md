# better-accessibility

A web accessibility reference for building and reviewing UI: focus, keyboard, ARIA, forms, screen readers, hit areas and reduced motion.

## What it does

- Checks focus order, focus visibility and keyboard paths for modals, menus and widgets.
- Uses native elements first and ARIA only where native falls short.
- Covers form labels, errors and validation timing.
- Includes WCAG recipes and a short legal-floor guide (WCAG, ADA, EN 301 549).

## When to use

- Building or reviewing modals, menus, forms or widgets, or "make this accessible".

## Install

Copy the `better-accessibility` folder into the skills directory your harness reads. It needs no other files. Copy only: if a skill with the same name already exists, keep it and ask the owner. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | The rules and review format |
| `wcag-recipes.md` | Copyable patterns for common widgets |
| `references/form-validation.md` | Validation timing and message rules |
| `references/accessibility-rules.md` | Legal floor by jurisdiction |
| `references/review-severity.md` | Severity scale |

## Credits

Adapted from the better-accessibility skill in jakubkrehel/skills (MIT). Other credited sources are listed in NOTICE.md.
