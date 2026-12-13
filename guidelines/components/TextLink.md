# TextLink

A text CTA ("Learn more ›") or inline link that navigates; the quiet partner to a primary `Button`.

**Anatomy:** label in `link` + a trailing chevron (`›`) for standalone CTAs; underline for inline links in prose.

**Variants:** `cta` (chevron, no underline until hover) · `inline` (always underlined inside paragraphs, WCAG 1.4.1).

**States:** hover underline (3px offset) · focus-visible ring · visited is not styled (marketing sites) · on dark tiles use `inverse-ink` with underline.

**ARIA / keyboard:** native `<a href>`. The link text must make sense out of context (WCAG 2.4.4); add `aria-label` such as "Learn more about Business hosting" when several links read "Learn more". Mark external links with an icon and "(opens in a new tab)" in visually hidden text if they open a new tab.

**Primitive:** native `<a>` (Next.js `Link`).

- **Do** use for navigation; use `Button` for actions.
- **Don't** colour-only inline links, or chain more than two CTAs in a tile.
