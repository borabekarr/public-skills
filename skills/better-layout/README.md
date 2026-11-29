# better-layout

A reference skill for layout structure: grouping, alignment, reading order, progressive disclosure, breakpoints and right-to-left layout with logical properties.

## What it does

- Checks that related items group and unrelated ones separate, with spacing that says so.
- Fixes alignment and reading order so the eye lands on the primary action first.
- Covers hidden content, breakpoints, and RTL via CSS logical properties.
- Returns findings on a fixed severity scale.

## When to use

- Building or reviewing a layout: spacing, alignment, grouping, whitespace, RTL.

## Install

Copy the `better-layout` folder into the skills directory your harness reads. It needs no other files. Copy only: if a skill with the same name already exists, keep it and ask the owner. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | The layout rules and review format |
| `grouping-and-alignment.md` | Grouping, alignment and table detail |
| `references/ui-micro-tips.md` | CSS and HTML details: scroll pinning, overlays, shadow borders, scrollbars |
| `references/progressive-blur-rule.md` | Fading scroll edges instead of hard clipping |
| `references/review-severity.md` | Severity scale |

## Credits

Adapted from the better-layout skill in jakubkrehel/skills (MIT). Other credited sources are listed in NOTICE.md.
