# FormField

A labelled input with hint and error message, following GOV.UK form patterns styled with this system's tokens.

**Anatomy:** label (`body` semibold, above) · hint (`body-s`, `ink-muted`) · error message (`body-s` semibold, `error`, icon) · control (48px, `radius-sm`, `border-strong`, `surface`).

**Variants:** text, email, tel, number (`inputmode`), textarea, `select`, checkbox and radio groups (`fieldset` + `legend`), search (`radius-pill`).

**States:** default · focus-visible (`focus` ring) · invalid (2px `error` border, `aria-invalid="true"`, message above the control) · disabled (avoid; explain instead) · read-only.

**Error summary:** on submit, render the summary at the top with `role="alert"`, one link per error that focuses its field, and prefix the page title with "Error: ".

**ARIA / keyboard:** `<label for>` always; hint and error joined in `aria-describedby`; `autocomplete` tokens for personal data (WCAG 1.3.5). Never use placeholder as label.

**Primitive:** shadcn/ui `Form` (React Hook Form + Zod) with Radix `Label`.

**Consumer provides:** `label`, `name`, `type`, optional `hint`, `error`, `autocomplete`, `optional` flag.

- **Do** mark optional fields, not required ones.
- **Don't** validate while the user types their first attempt, or clear the field on error.
