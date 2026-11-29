# Output Format -- Add Stripe/Linear-Style Animation

When asked to add product-grade animation, return these five sections in order.

## 5-Section Output Format

### 1. Motion Goals

What the animation communicates: hierarchy, feedback, continuity.

Example: "The card expansion communicates that the detail view is a child of the list item (hierarchy), the scale+fade confirms selection (feedback), and the shared layout transition maintains spatial context (continuity)."

### 2. Motion Tokens

Durations, easing curves, and offsets chosen from defaults in `references/motion-primitives.md` and `references/choreography-patterns.md`.

Example:
```
duration-enter: 320ms
duration-exit: 200ms  (exit faster than enter)
easing: cubic-bezier(0.23, 1, 0.32, 1)
offset-y: 12px
stagger: 40ms per item
```

### 3. Choreography Plan

Timeline beats: which element moves first, second, third.

Example:
```
0ms   : container scales from 0.98 + fades in (the lead move)
80ms  : CTA button fades in (one support beat; heading and body ride the container)
```

One entrance per container: a lead move, or a lead plus one support beat. Do not stagger heading, body and CTA after the container's own scale-in.

### 4. Implementation Notes

Performance constraints and reduced-motion fallback.

Example:
- Animate only `transform` and `opacity` -- skip layout properties
- Hardware-accelerate: on `motion` before 14.2 use `transform: "translateX()"` not the `x` prop under load
- Reduced-motion: `@media (prefers-reduced-motion: reduce) { transition-duration: 0ms; }`
- Exit path: mirror the entry path at about 60% of enter duration, all parts together (no reverse stagger)

### 5. Code Recipe

CSS transitions or GSAP/Framer snippet depending on stack.

```css
/* CSS transitions approach */
.card {
  opacity: 0;
  transform: translateY(12px) scale(0.98);
  transition:
    opacity 320ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 320ms cubic-bezier(0.23, 1, 0.32, 1);

  @starting-style {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
}
.card.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
```

```jsx
// Framer Motion approach
<motion.div
  initial={{ opacity: 0, y: 12, scale: 0.98 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  exit={{ opacity: 0, y: 8, scale: 0.98 }}
  transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
/>
```
