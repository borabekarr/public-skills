---
name: gridlines
description: "Measured edge-alignment pass for React + Tailwind UI: draw guide lines, find every item that misses its line, fix container padding so sidebars, toolbars, panels, menus, dialogs and tables share a few edges. Use when asked to align, fix padding or margins, polish spacing across pages, or when a layout 'looks off' and the cause is edges. Triggers: gridlines, guide lines, margin exercise, alignment pass, edges don't line up, padding is off, sidebar alignment, toolbar alignment, icon column."
---
# Gridlines

Draw the lines first, then move the items. An alignment pass by eye drifts 2 to 4px per panel and nobody can say which edge was meant. With guides, each container ends up with two or three named lines and every item either sits on one or has a written reason not to.

Scope: horizontal edges and the vertical centre of rows. Row height, hit areas, type size, colours and radii are other skills' jobs and never change in this pass. `better-layout` § 3 states the principle; this skill measures it.


## Before you start

1. Read the project's recorded edge lines (design policy, design system docs or tokens). If it names "text sits 16px in, controls 8px in", those values are the target. Never re-derive them or change them without the owner.
2. Check the lock. If the project marks some design-system paths as locked or read-only, those are report-only: list the misses and stop. Edits there need the owner's approval.
3. Use real data. Empty and logged-out states hide most misaligned rows. If only empty states are reachable, say so in the report.

## Process

#### 1. Draw

Run the probe in one headless browser session: open one context, navigate, add `probe.js` from this folder as a script tag, then evaluate `window.__gridlines()`. It returns `{ report, containers }`; read `report`, it is plain text.

Measure at 1440px and 390px. Open every overlay the page owns (menus, selects, popovers, dialogs, sheets, command palette) before probing it. Screenshot at high DPI only after the text report, one image per container that has a miss, parent element not the viewport. `window.__gridlines.clear()` removes the guide overlays; the probe changes nothing else.

The probe measures ink, not boxes: a text run's glyph bounds, an icon's `<svg>` box (which includes viewBox padding, so check icon glyphs by eye or with `getBBox()` on the path), a boxed control's box (fill, full border or shadow). Per container it reports the **text line** and **label line** (first ink in text rows, first text after a leading icon), the **box line**, the **icon-column centre**, the **trailing line** and the **trailing centre**.

#### 2. Read

For each container write down its lines, then list every `MISS` row: item, edge (`leading`, `label`, `icon-column`, `trailing`, `vertical-centre`), pixels off, line it belongs on. The probe groups rows by vertical centre and can mis-assign an item, so confirm each miss in the capture before acting.

#### 3. Decide the lines

```
Does the project policy name this container's lines?
├── Yes → use them. Stop.
└── No
    ├── Does it share an edge with a neighbour (stacked panels, toolbar over table)?
    │   └── Yes → take the neighbour's line.
    └── No → take the line most rows already sit on. Move the minority.
```

Then classify each row as edge-positioned or centred. A row is never in between: 3px off-centre and 5px off the edge belongs to neither and reads as a mistake.

#### 4. Fix

- Move the outlier, never the majority. Nine rows at 8px and a tab strip at 20px: the tab strip moves.
- Fix in the container: its padding, or a shared inset variable the rows and header both read. Never a one-off margin (`ml-[3px]`); the next row added will miss again.
- Use the project's spacing tokens. A line that needs an off-scale value means the container's padding is wrong, not the scale.
- Remove a padding someone chose on purpose (a comment explains it) only after updating the comment.

#### 5. Re-draw

Probe the same states again. Pass: every item within 1px of its line (the 1px is the glyph's side bearing; 2px is a miss). Check 390px did not break: wrapped toolbars still end on the trailing line.

#### 6. Record and report

Record any new line in the policy next to the existing edge rules, with date and owner. Report one table per page (where, before, after), the capture, and a "not covered" list: states you could not reach, gaps left on purpose.

## The rules

**Two leading lines per container: text and box.** One text line (labels, headings, values, bare icons) and at most one box line (buttons, selects, inputs, pills). A boxed control at the edge is inset so its own label lands on the text line: box line = text line minus the box's horizontal padding (16px text line, 8px button padding: box at 8px). Readers track text, not boxes.

**Sidebars and lists.** Icons share one column (left-align on the box line or centre on one vertical line; icons of different widths centre on the column). Labels start on one text line after the icon column plus gap: nav items, switcher, favourites, teams alike. Section headers start on the icon column's leading edge, not on the label line. Nested items indent exactly one column: the child's icon sits where the parent's label starts; a child without an icon starts its label on the child text line. A logo larger than the icon column starts on the box line and still puts its name on the text line. Trailing badges and counts sit on the trailing line or its centre line, the same one the toolbar buttons above use.

**Top bars and toolbars.** Every item centres on one horizontal line (measure centres, not tops: a 24px button and a 16px icon share a centre). In a desktop shell that line is the window controls' centre. The first item starts on the text or box line; the last ends on the trailing line or centres on the trailing centre line. A toolbar is a row of the panel below it, not its own grid. Trailing controls of different widths centre on one vertical line; same-width controls align their trailing edge.

**Panels and the frame.** Panels sharing an edge share the line (table-toolbar filters end under the trailing edge of the panel above). The window frame gets its own line from the window edge, shared by the first and last item of every frame bar. Inside one product area every panel uses one text line; areas may differ when the policy says so.

**Optical corrections.**
- Align content, not affordance: when a select's label must end on a trailing line, put its chevron before the label.
- A transparent 1px border offsets the label by 1px; take it back with a -1px margin on that side.
- Icon viewBox padding counts: a 24px icon drawn in a 20px area sits 2px in. Measure the glyph, correct with icon size or the column, never per row.
- Tabs align their label ink, not their hit area: drop the tab list's padding so the first label's ink sits on the text line.
- Round shapes overhang a line by about 1px against a square; a play triangle centres on its visual mass. Other icon centring rules: `make-interfaces-feel-better` § Optical Alignment.
- Text side bearing is 0 to 1px; never correct per glyph.

**Shapes.** Buttons and fields in one container are all rounded rectangles or all pills. Mix only for one special control (a single compose button) and say why in the policy.

## Common mistakes

- Fixing by eye; moving the majority to the outlier; per-item nudges.
- Measuring boxes instead of ink (a box at 8px with its label at 16px is correct, not a miss).
- Auditing empty states only and calling the page aligned.
- Centring a top bar on the bar when the window controls sit higher or lower than the bar's middle.

## Checklist

- [ ] Policy's recorded lines read first, lock checked
- [ ] Guides at 1440px and 390px, overlays opened, text report read before any image
- [ ] Every container has a named text line, box line and trailing line
- [ ] Every row is edge-positioned or centred
- [ ] Fixes in container padding or shared inset variables
- [ ] Re-probed: every item within 1px; new lines recorded; "not covered" listed
