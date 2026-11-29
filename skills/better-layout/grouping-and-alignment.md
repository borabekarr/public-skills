# Grouping, alignment and direction recipes

Detail behind `SKILL.md`. Read the section the finding touches.

## Logical properties

| Physical | Logical |
| --- | --- |
| `margin-left` | `margin-inline-start` |
| `padding-right` | `padding-inline-end` |
| `left: 0` | `inset-inline-start: 0` |
| `text-align: left` | `text-align: start` |
| `border-right` | `border-inline-end` |
| `float: left` | `float: inline-start` |
| `border-top-left-radius` | `border-start-start-radius` |

Tailwind: `ms-4 pe-6 text-start`, never `ml-4 pr-6 text-left`. Flex rows and grid columns mirror on their own under `dir="rtl"`, physical values inside them do not, and neither do `translateX`, `background-position` or anything hand-positioned with `left` and `right`.

Where order encodes progression (star ratings, step indicators, progress bars) the sequence mirrors in RTL: stars fill from the leading edge. Digits inside a number never reverse.

## Alignment and separators

- Numbers in tables take `text-align: end`, text takes `text-align: start`.
- Where a separator is needed keep it a low-contrast hairline, and never pair it with a large gap that already did the job.
- A control styled like the static text beside it does not read as a control (give it an underline, shape or zone). The inverse holds: a non-clickable badge shaped like the buttons beside it collects dead clicks.
- Typical stray edges: an icon 2px off the text edge, a card padded unlike its neighbor. Deeper nesting repeats the same spacing step.

## Primary action and hidden content

- One primary action per view. Once a view has more than 3 secondary actions, put them behind a menu. A short view that links deeper beats a long one that shows everything.
- Never bury the one number the user came for under secondary detail: primary fact first, detail in collapsed sections, tabs or a detail view.
- A truncated value the user needs has a route to the full text: an expand control, a detail view, or a tooltip that also opens on keyboard focus. A hover-only `title` does not count.

## Wide tables on a phone
- The frame scrolls sideways inside a focusable labelled region. Columns hug their widest cell, header included, and cells never wrap. Show a cue that more columns exist (an edge fade or a peeking column).
- The first column stays sticky unless that would leave under 88px beside it. At rest its edge is a hairline; once scrolled, add a short shadow on that edge in light mode (the hairline alone in dark).
- Scrolled to the end, the last column fills the remaining width. The whole row opens the item (rows at least 44px, with a pressed state). Dates drop their time zone. The pager's count gets its own line, Previous and Next half and half. Chart axes stay fixed while the bars scroll.

## Placement, matching and phone behaviour
- Actions go above the data they act on; paging goes below it, outside its card (count left, Previous and Next right). A section's actions sit right of its title; on a phone they stack under it at full width. A control that sets something sits next to what it sets.
- Desktop button pairs: secondary first, primary last at the far right; dialog and footer buttons hug their labels, never full width. Phone: pages stack with the primary on top; dialogs and flows stack with the confirm on top (the iOS alert order). Previous and Next stay side by side.
- Match the neighbour: one control height per surface (input = button = toggle = selector), siblings share height, padding, radius and text size, and a height is line height plus twice the padding. An unmatched sibling is a bug. Remove a line, border or container before adding one.
- No double borders: a nested element inside a bordered parent follows concentric radius (inner = outer minus the inset; `make-interfaces-feel-better` SKILL.md principle 1). Menu and drawer separators run edge to edge with equal space above and below. A sticky header's bottom line appears only once content scrolls under it.
- Amount of data: a full list page shows about the rows that fit one viewport, rounded to 10, 20, 25 or 50; skeleton rows equal the page size, at most 10; a summary list stops at 5 or 6 rows, then a pager or "View all". Gate by state: hide sections that are empty, finished or not yet relevant, and never show fake data to users.
- Filters stay on one row beside the toggles and never wrap; on a phone the row scrolls sideways under edge fades. A phone toolbar's search comes first, full width.
- Phone: no information only on hover (info tips open on tap), a disabled control says why in text beside it, and key-shortcut chips are hidden on coarse pointers. A bottom sheet keeps its max-height 24px clear of the top safe area, joins related rows into one card with full-width 44px buttons below it (never inside), and its drag handle has a hit area of at least 88 by 44px labelled Close. A phone menu panel stays mounted and `inert` while closed, so dialogs opened from it survive. Publish a fixed bottom bar's height as a CSS variable and place fixed items above `max(bar height, safe area)`.
