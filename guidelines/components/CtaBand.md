# CtaBand

The closing call to action on `inverse-bg`, repeating the page's primary action before the footer.

**Anatomy:** headline (`headline`, `inverse-ink`) · one sentence (`subhead`) · primary button (inverted: `inverse-ink` fill, `inverse-bg` label, `lg`) + optional `TextLink` (underlined).

**Layout:** `radius-xl` inset band within `layout-content`, or full-bleed; padding `space-64`–`space-96`. On small screens the button goes full width.

**ARIA:** `<section aria-labelledby>`.

**Consumer provides:** headline, sentence, CTA(s).

- **Do** repeat the same primary action as the hero.
- **Don't** introduce a new offer here, or add a form (link to it).
