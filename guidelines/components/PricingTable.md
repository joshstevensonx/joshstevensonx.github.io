# PricingTable

Three plan cards with a billing toggle, the recommended plan marked, prices including VAT.

**Anatomy:** billing segmented control (radio group) · plan cards (`radius-lg`): optional badge, name (`title-s`), one-line audience, price (`headline`, tabular, period in `body-s`), CTA, feature list with ✓ in `success`.

**Rules:** 3 plans (anchoring); the recommended plan gets a 2px `accent` border + "Most popular" badge and the only primary button; prices show currency, period and whether VAT is included; a "Compare all features" link leads to `CompareTable`.

**States:** toggle changes prices with an `aria-live="polite"` announcement ("Showing yearly prices") · sold-out/unavailable plan uses disabled CTA with reason.

**ARIA / keyboard:** billing toggle is a `fieldset` + radios (arrow keys); each plan an `<article aria-labelledby>`.

**Primitive:** Radix `ToggleGroup` / `RadioGroup`.

**Consumer provides:** plans `[{name, audience, price: {monthly, yearly}, features, cta, recommended}]`, currency, VAT flag.

- **Do** list the same features in the same order across plans.
- **Don't** hide fees until checkout, or pre-select the most expensive plan.
