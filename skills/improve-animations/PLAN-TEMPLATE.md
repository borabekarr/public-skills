# Plan Template

Every plan written by `improve-animations` follows this structure. The executor may be a less capable model with zero context and zero taste, so the plan should be self-contained -- avoid references to "the audit above" or "the easing we discussed." Plans live in `animation-plans/`, not `plans/` (that directory belongs to the /planning + /execute workflow and its lint hook). Checked by eval: eval-motion-craft.

```markdown
# NNN: <Short imperative title>

- **Status**: TODO
- **Commit**: <output of `git rev-parse --short HEAD` when this plan was written>
- **Severity**: HIGH | MEDIUM | LOW
- **Category**: <audit category>
- **Estimated scope**: <n files, rough size>

## Problem

What is wrong, where, and why it matters to how the product feels. Cite every
location as `path/to/file.tsx:123` and include the current code verbatim:

​```css
/* src/components/dropdown.css:14, current */
.dropdown { transition: all 400ms ease-in; }
​```

## Target

The exact end state. Every value spelled out: curves, durations, spring
configs, media queries. Never "use a nicer easing":

​```css
/* target */
.dropdown {
  transition: transform 200ms var(--ease-out), opacity 200ms var(--ease-out);
  transform-origin: var(--radix-dropdown-menu-content-transform-origin);
}
​```

## Repo conventions to follow

How this codebase already does it, with one exemplar the executor should
imitate (token names, file placement, prop patterns):

- Easing tokens live in `src/styles/tokens.css`; add new curves there, e.g. `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);`
- <exemplar file:line that already does this correctly>

## Per-transition checklist

One row per transition this plan touches, pulled from the state-transition inventory table
(`references/state-transition-inventory.md`). Every field is mandatory,
never leave a token cell blank or approximated:

| Component | From State | To State | Target Easing Token | Target Duration Token | Live-Probe Criterion | Reduced-Motion Assertion |
| --- | --- | --- | --- | --- | --- | --- |
| `<Component>` | `<from>` | `<to>` | `--ease-out` | `--duration-state` (150ms) | computed-style read of `transform`/`opacity` at the state flip (or a Playwright transition assertion) confirms the token resolves and the transition fires; grep for a `transition`/`@keyframes` declaration never counts | `prefers-reduced-motion: reduce` emulated, movement dropped, opacity/color feedback kept |

The Live-Probe Criterion column must name an executable check (a DevTools computed-style
read at the exact flip, or a Playwright assertion), never a static-code inspection. The
Reduced-Motion Assertion column is required on every row, including transitions that look
purely decorative; if a transition legitimately has no reduced-motion variant, state why.

## Steps

1. <One concrete edit per step: file, what changes, resulting code.>
2. …

A plan whose fix is delete or reduce only subtracts: no new motion, no retuned easing. Before each deletion the step checks what depends on the animation:

- A hidden start state (`opacity: 0` in the keyframe or `initial`, a reveal class that starts at zero) is removed together with the animation, or the element stays invisible.
- Waits sized to the motion go too: `onAnimationEnd`, `transitionend`, `onExitComplete`, timeouts equal to a duration, and focus moved in an animation callback (it moves at once now).
- An `AnimatePresence` exit that held the unmount is gone, so whatever ran in `onExitComplete` moves to where the component closes.
- A `layout` or FLIP animation may hide a layout shift: remove it, look for the jump, and if it appears keep the animation and report the shift as a finding.
- Tests or selectors that wait for animation classes or durations change in the same step.
- Markup exception: § Boundaries below says motion properties only; for a delete step, turning a `motion.div` with no motion props left into a plain `div` is allowed and overrides that boundary for this step only.

The last steps delete what the removals orphaned (unreferenced `@keyframes` and animation utilities, `motion.div` with no motion props becomes `div`, empty wrappers and unused variants, now-unused motion imports, token or Tailwind entries with zero references) and then grep every removed name to confirm nothing still uses it. Removing the motion dependency itself is proposed to the user, never done inside the plan. Animations that stay but are badly built are left untouched and listed for a separate improve plan.

## Boundaries

- Do NOT touch <files/components out of scope>.
- Do NOT change markup/structure: motion properties only (unless a step says otherwise).
- Do NOT add new dependencies.
- If a step doesn't match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification

- **Mechanical**: <exact commands (typecheck, lint, build) with expected outcome>.
- **Feel check**: run the UI, trigger <interaction>, and confirm:
  - <observable check, e.g. "the dropdown scales from its trigger, not from center">
  - <e.g. "spamming the toggle never restarts the animation from zero">
  - In DevTools, set playback to 10% (Animations panel) and confirm <detail>.
  - Toggle `prefers-reduced-motion` (Rendering panel) and confirm movement is dropped but opacity feedback remains.
- **Done when**: <machine- or eye-checkable completion criteria>.
```

## Notes for the plan author

- One plan per finding. If two findings share every file and the same fix pattern (e.g. the same easing token swap across components), they may merge into one plan.
- Pull every value from [AUDIT.md](AUDIT.md); never approximate from memory.
- The feel check is not optional. Motion can be mechanically correct and still feel wrong; give the executor (or the human reviewing the executor's diff) concrete things to watch for in slow motion.
- After writing plans, create or update `animation-plans/README.md` with: a table of plans (number, title, severity, status), the recommended execution order, and any dependencies between plans.
