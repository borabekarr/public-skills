# Form validation rules

Checked by eval: eval-design-principles.

Validation lifecycle, error wiring, and schema-as-contract for React forms.
Visual styling lives in the design system; this file covers *when* to show
errors, *how* to wire them to assistive tech, and *where* validation rules live.

Grounded in: WHATWG HTML Living Standard, CSS Selectors L4 (`:user-invalid`),
WCAG 2.2 SC 3.3.x, ARIA APG forms patterns, Standard Schema spec, Baymard 2024
inline-validation research, WebAIM Million 2026.

---

## Input state machine

Drive error chrome off the state, not off raw `:invalid` or focus/blur booleans.

| State | Meaning | UI |
|---|---|---|
| `pristine` | User has not interacted | No error chrome, no green check |
| `dirty` | User has typed but not committed (still focused) | No error chrome yet |
| `touched` | User has blurred at least once after editing | Field-level constraint runs |
| `invalid-after-touched` | Constraint failed after blur | Show error, link via `aria-describedby` |
| `invalid-after-submit` | Submit attempted, field still invalid | Same + focus management to summary or first invalid field |
| `recovering` | User editing an already-invalid field | Re-validate on `input`, not on next blur |
| `submitting` | Action in flight | Disable submit, announce status via polite live region |
| `server-error` | Server returned field error | Use server's message text; treat as `invalid-after-submit` |

Errors appear on transition into `invalid-after-touched`, clear on any valid transition, never appear from `pristine` or plain `dirty`. CSS `:user-invalid` matches `invalid-after-touched`/`invalid-after-submit` states for free.

---

## Validation timing

Baymard 2024: **31% of sites have no inline validation; most of the rest fire too early.**

Four rules:

1. **First blur after edit** runs the field-level constraint. Not on focus, not on first keystroke.
2. **Once a field is invalid, switch to `input`-event re-validation**: error clears the moment input becomes valid. Don't make the user blur again to dismiss.
3. **On submit**, run the schema parse. Move focus to the error summary (heading-led, `tabindex="-1"`) or to the first invalid field. Don't move focus on every keystroke.
4. **Async checks**: *background preflight* (uniqueness, address lookup) debounces 250–500 ms, announces via polite live region, never gates typing. *Authoritative server validation* is different: the submit path awaits the server's response and surfaces field errors from it. Don't conflate.

Use `:user-invalid` not `:invalid` for CSS timing, baseline 2023 (Chrome 119, Firefox 88, Safari 16.5).

---

## WHATWG Constraint Validation API

Native HTML constraints are not an alternative to JS validation, they are the substrate.

```html
<input type="email" name="email" required>
```

Use declaratively for every field: `required`, `type` (email, url, number, tel), `pattern`, `min`/`max`, `minlength`/`maxlength`, `step`. Cross-field rules go through `setCustomValidity()` on both `input` and `change` events.

Rules:

- **Empty string clears `setCustomValidity`.** Not `null`, not no-arg.
- **`form.requestSubmit()` honors validation; `form.submit()` skips it.** Never call the second.
- `disabled` controls are barred from validation and not submitted.
- `inputmode` is a virtual-keyboard hint, not validation. For ZIPs/OTPs/card numbers: `<input type="text" inputmode="numeric" pattern="[0-9]*">`. Don't use `type="number"` for these: it adds spinners, strips leading zeros, applies locale-decimal handling.

---

## Error wiring

Default pattern (`<label>` + `aria-describedby` + `aria-invalid` + `role="alert"`) covers WCAG 3.3.1/3.3.2, see `accessibility-rules.md`. Three additions for real forms:

**Adaptive error messages.** Baymard 2023: 98% of audited sites use generic catch-all errors ("Provide a valid phone number") rather than the specific subrule. Ship 4–7 distinct messages per high-traffic complex field (email, phone, card, postal code).

**Error summary at the top, on submit only:**

```html
<div id="form-errors" tabindex="-1">
  <h2>2 problems</h2>
  <ul>
    <li><a href="#email">Email is required</a></li>
    <li><a href="#dob">Date of birth must be in the past</a></li>
  </ul>
</div>
```

The container uses `tabindex="-1"` (no `role="alert"`), render it into the DOM *then* `.focus()` it. `role="alert"` on a focus target causes double-announcement. Reserve `role="alert"` for inline per-field errors that appear without focus moving.

**Preserve user input on error.** Baymard 2024: 34% of audited checkouts wipe the credit-card field on unrelated error reload. Direct abandonment cause. Field-level-validate non-sensitive fields first, or split the payment step.
**Pre-interaction ARIA (CSS-driven validation).** When the error look comes from `:user-invalid` (Tailwind `user-invalid:`), the ARIA state flips at the same moment, never earlier:

- Start each field at `aria-invalid="false"` and set `"true"` only once the field is touched and invalid (blur, `change`, and the `invalid` event after a failed submit). An unset attribute is not enough: the source says Firefox and Safari expose an empty `required` field as invalid from page load, and Chromium keeps an empty `required` field valid in the accessibility tree after interaction unless `aria-invalid="true"` is set. In React: `aria-invalid={touched && !valid}`.
- Never name an always-rendered error element in `aria-describedby` in the markup: text a described-by id points at is read even when hidden. Add the id only while the field is invalid (conditional render or conditional id).
- Announce an error that appears on blur through one page-level polite live region, written about 500 ms after the blur so it does not talk over the next field's label. A per-field `role="alert"` works only when the node is inserted or its text changes; toggling `hidden` or `display` on an existing region is unreliable. After a failed submit, move focus to the first invalid field (or the summary above) instead of announcing.
- Required marker: show `*` in the label and explain it once above the form ("Fields marked * are required."). Wrap the asterisk in `<span aria-hidden="true">`, because `required` already makes screen readers say "required". Keep the submit button enabled: a click runs `:user-invalid` on every empty required field and focuses the first.
- Error cue beyond color: error text shows with the error style. Start each message with an icon that has a text alternative ("Error"), or word every message as an error ("Name is required."), and use one approach for the whole form.

---

## Schema as cross-stack contract

One schema, server-authoritative, validator hot-swappable via Standard Schema's `~standard` interface.

```ts
const Signup = z.object({
  email: z.email(),        // Zod 4 top-level form
  password: z.string().min(12),
});
// Same schema parses on the Server Action and on the Conform client.
```

Three rules:

- **Server is the truth, client is the optimization.** Same schema runs in both. Return `{ errors }` from the action: don't throw. Throwing routes to the Error Boundary and loses form data.
- **Standard Schema is the contract, not Zod.** Prefer libraries that accept `~standard`-compliant validators over per-validator resolver shims (`zodResolver`, `valibotResolver`).
- **`novalidate` on `<form>` doesn't mean skip validation.** It means "let the form library repaint errors." Safe pattern: render `<form>` without `novalidate` server-side; have the library set `form.noValidate = true` after hydration. The no-JS user keeps native validation; the JS user gets library chrome.

---

## WCAG 3.3.x

| SC | Level | Rule |
|---|---|---|
| 3.3.3 Error Suggestion | AA | When the fix is determinable, suggest it in text. "Date must be MM/DD/YYYY. You entered 5-3-26. Did you mean 05/03/2026?" |
| 3.3.4 Error Prevention | AA | For legal/financial/data-modifying submissions: provide reversibility, a server-side check + correction step, or a confirm-summary screen before commit. |
| 3.3.7 Redundant Entry | A | Don't re-ask for data already entered in the same process. Allow paste; validate the single field instead of "confirm email" patterns. |
| 3.3.8 Accessible Authentication | AA | Auth steps must not require a cognitive function test without an alternative. Never block paste on password/verification-code fields. |

---

## Silent auto-correction for unambiguous slips
Distinct from 3.3.3 Error Suggestion above: suggestion still shows an error and asks the user to accept a fix. When the input is unambiguously a slip and there is exactly one plausible intended value, skip the error entirely and correct it silently instead. Things 3 takes a date typed as June 31st -- a date that does not exist, and a common typo for July 1st or June 30th -- and just corrects it to July 1st with no error, no warning, no confirmation step.

Reserve this for the narrow case where ambiguity is absent: a nonexistent date rolling to the nearest valid one, a stray leading/trailing space, a clearly transposed but unambiguous digit pair. If more than one correction is plausible, this collapses back to 3.3.3 (show the error, suggest the fix, let the user confirm) rather than guessing silently.

---

## Common mistakes (lint these)

- Styling off `input:invalid` instead of `input:user-invalid`: red borders on page load.
- Validating on every keystroke: fires before the user has finished typing.
- Generic catch-all errors ("Invalid input") when the server already knows the subrule.
- Throwing from a Server Action on validation failure. Return `{ errors }` instead.
- `role="alert"` on the error-summary container that focus moves to: double-announces.
- `aria-busy="true"` on the submit button. Use `disabled` + polite live-region status.
- Email-confirm fields ("retype your email"): 3.3.7 redundant entry. Allow paste, validate once.
- Per-validator resolver shims on a 2026 stack. Accept Standard Schema `~standard`.
- Wiping the credit-card field when an unrelated field errors.
- `setCustomValidity(null)` to clear. Pass empty string.
- `novalidate` from the server without a no-JS fallback: drops native validation for non-JS users.
- Format hint or rule list rendered below the input: the mobile keyboard and the autofill popover cover it while the user types. Put it above and link it with `aria-describedby`.
- Collapsing a hint or rule list on blur: the layout shift moves the submit button between mousedown and mouseup and the click is lost. Hide with `visibility: hidden` or reserve the space.
- A `pattern` that matches only part of the value: native `pattern` is a full match with implied anchors, so write the whole string.

