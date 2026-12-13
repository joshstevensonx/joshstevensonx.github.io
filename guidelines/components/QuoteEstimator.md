# QuoteEstimator

An interactive price estimator that shows the formula as an itemised breakdown, generalised from the Scooty XP delivery formula `D = (B + R_d·d + R_t·t) × S × W`.

**Anatomy:** inputs (range sliders with a numeric readout, selects, checkboxes) · output panel (`bg-alt`, `radius-lg`): line items (`body-s`, tabular), total (`title`, `<output aria-live="polite">`), caveat (`body-s`), primary CTA ("Book", "Send me this quote").

**Rules:** every multiplier is visible as a line; caveats name what can change the final price (demand, weather); show minimum fee and caps if they apply; currency via `Intl.NumberFormat`; VAT stated.

**States:** invalid input → inline error, total shows "—" · out-of-range (e.g. beyond service area) → `Banner` warning with an alternative · loading (if server-priced) → skeleton total.

**ARIA / keyboard:** native form controls with labels; sliders always paired with a visible value (and ideally a number input, WCAG 2.5.7); the total announces politely, debounced 300ms.

**Primitive:** Radix `Slider`, `Select`, `Checkbox`.

**Consumer provides:** input schema, pricing function, currency, caveat copy, CTA.

- **Do** show the breakdown, not just a total.
- **Don't** present an estimate as a final price.
