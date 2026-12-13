# 10 · Forms and conversion

The visual style follows this system; the behaviour follows the GOV.UK Design System.

## Field rules

- A visible `<label>` above every field. Placeholders are never labels.
- Hint text sits under the label, linked with `aria-describedby`.
- Mark optional fields, not required ones. Ask only for what you need (each removed field lifts completion).
- Use the right `type`, `inputmode` and `autocomplete` (`email`, `tel`, `given-name`, `postal-code`, `one-time-code`) so autofill works (WCAG 1.3.5).
- Inputs are at least 44px tall, at `body` (17px) size, which also stops iOS zoom on focus.
- Validate on submit, then live once a field has been corrected. Never validate while someone is still typing their first attempt.

## Errors

1. On submit with errors, show an **error summary** at the top: `role="alert"`, a heading "There's a problem", one link per error that focuses its field. Move focus to the summary.
2. On each field, show an `error` message above the input, with the input border in `error` and `aria-invalid="true"`.
3. Prefix the page `<title>` with "Error: ".

## Flows

| Flow | Pattern | Source |
|---|---|---|
| Lead capture (contact, quote request) | 4–5 fields on one page: name, email, topic (`select`), message, optional phone. Success state on the same page, with focus moved to it | Nexora sites, 1-grid contact |
| Quote | `QuoteEstimator` → "Send me this quote" → a 2-field form (name, email) with the estimate attached | Scooty pricing formula |
| Partner application | One thing per page on mobile (GOV.UK question pages): about you → business → documents → check your answers → confirmation | Scooty "Become a Partner" |
| Sign-up | Email → verify (`one-time-code` autocomplete) → profile, with a progress indicator "Step 2 of 3" | 1-grid app |
| Checkout | Guest checkout default; address lookup; order summary sticky on large screens, collapsible on small; payment via provider-hosted fields | Baymard checkout guidance |
| Bulk upload | Drop zone + file button → parse → preview table with row errors → "Import 148 rows (3 skipped)" → result summary | Scooty vendor panel |

## Conversion basics

- One primary CTA per view, repeated at the end of the page (`CtaBand`).
- Trust next to the ask: logo wall, testimonial or guarantee within one scroll of the form.
- No dark patterns: no pre-ticked marketing consent, no confirmshaming, no hidden costs. Totals include VAT and fees before the final step.
- Measure each step as a GA4 funnel (section 13 events) and A/B test one variable at a time.

## Spam and security

- A honeypot field plus a server-side rate limit first. An invisible challenge (Cloudflare Turnstile) only if spam persists. Never a puzzle CAPTCHA for the user to solve (WCAG 2.2 SC 3.3.8).
- Validate on the server too; client-side checks are UX only.
