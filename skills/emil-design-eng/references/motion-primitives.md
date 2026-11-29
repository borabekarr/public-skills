# Motion Primitives

Four canonical entrance/transition patterns. Build these first before composing choreography.

## A) Fade + Rise (Default Entrance)

Use for: text blocks, cards, modals.

- Opacity: 0 -> 1
- Y: 12-24px -> 0
- Duration: 300-700ms depending on size

```css
.entering {
  opacity: 0;
  transform: translateY(16px);
  animation: fadeRise 400ms cubic-bezier(0.23, 1, 0.32, 1) forwards;
}

@keyframes fadeRise {
  to { opacity: 1; transform: translateY(0); }
}
```

## B) Scale + Fade (Micro Emphasis)

Use for: popovers, toasts, selected states.

- Scale: 0.98 -> 1
- Opacity: 0 -> 1

```css
.entering {
  opacity: 0;
  transform: scale(0.98);
  animation: scaleFade 200ms cubic-bezier(0.23, 1, 0.32, 1) forwards;
}

@keyframes scaleFade {
  to { opacity: 1; transform: scale(1); }
}
```

Don't start from `scale(0)`. Nothing in the real world appears from nothing.

## C) Slide (Navigation)

Use for: drawers, step transitions.

- Use `transform: translate`. Avoid animating layout properties.

```css
/* Drawer sliding in from right */
.drawer {
  transform: translateX(100%);
  transition: transform 300ms cubic-bezier(0.32, 0.72, 0, 1);
}
.drawer.open {
  transform: translateX(0);
}
```

## D) Morph / Shared Element (High Craft)

Use for: tab indicators, expanding cards.

- Requires consistent geometry and measured layout.
- Use `useSpring` or FLIP technique for cross-element transitions.

```jsx
// Tab indicator morph with Framer Motion layout animation
<motion.div layoutId="tab-indicator" className="tab-underline" />
```

## Stagger Animations

When multiple elements enter together, stagger their appearance:

```css
.item {
  opacity: 0;
  transform: translateY(8px);
  animation: fadeIn 300ms ease-out forwards;
}

.item:nth-child(1) { animation-delay: 0ms; }
.item:nth-child(2) { animation-delay: 50ms; }
.item:nth-child(3) { animation-delay: 100ms; }
.item:nth-child(4) { animation-delay: 150ms; }

@keyframes fadeIn {
  to { opacity: 1; transform: translateY(0); }
}
```

Keep stagger delays short (30-80ms between items; 40-90ms per element for text lines/cards; smaller on mobile). Stagger is decorative -- never block interaction while stagger plays.

## Duration Defaults

| Context | Range |
|---|---|
| Micro (hover/press) | 120-200ms |
| UI state change (toggle, select) | 180-260ms |
| Small transitions (popover, toast) | 220-320ms |
| Page section entrance | 400-800ms |
| Hero sequences | 800-1600ms (with internal beats) |

UI animations should stay under 300ms for UI elements. A 180ms dropdown feels more responsive than a 400ms one.
