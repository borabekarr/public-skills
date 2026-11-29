# gridlines

A measured edge-alignment pass for React + Tailwind UI. A browser probe draws guide lines, reports every item that misses its line, and the skill fixes container padding so sidebars, toolbars, panels, menus, dialogs and tables share a few edges.

## What it does

- Measures ink, not boxes: text glyph bounds, icon boxes, control boxes.
- Per container, reports the text line, label line, box line, icon-column centre and trailing line.
- Measures at 1440px and 390px, with every overlay opened.
- Fixes padding at the container, not one item at a time.

## When to use

- "Align this", "padding is off", "edges don't line up", or a layout that looks off because of its edges.

## Install

Copy the `gridlines` folder into the skills directory your harness reads. It needs a headless browser (for example Playwright) to run `probe.js`. Copy only: if a skill with the same name already exists, keep it and ask the owner. Never delete anything to make room.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | Before-you-start checks, draw, read, fix |
| `probe.js` | The browser probe: `window.__gridlines()` returns a text report |
| `LICENSE` | Upstream MIT license for the probe |

## Credits

Based on pritamux/gridlines (MIT). See NOTICE.md.
