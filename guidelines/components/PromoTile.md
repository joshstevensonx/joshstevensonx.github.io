# PromoTile

A soft-cornered promo tile used in a 2-up grid after the hero, one offer per tile.

**Anatomy:** headline (`headline`) · subhead (`subhead`) · CTAs (`Button` `sm` + `TextLink`) · media anchored to the bottom edge.

**Layout:** `radius-xl`, padding `space-48` top, grid gap `space-12` with `space-12` outer margin; 2 columns from `bp-medium`, 1 below. Tile height is set by the tallest in the row (min 300px, typically 500–580px on large screens).

**Variants:** ground `bg-alt` (default) · `dark` (`inverse-bg` / `inverse-ink`; CTAs invert) · `highlight` (`highlight` / `on-highlight`) · full-width (spans both columns).

**States:** whole-tile hover is off by default (two CTAs inside); if the tile has a single destination, make the headline the link and stretch its hit area.

**ARIA:** each tile is a `<section aria-labelledby>`; heading level follows the page outline (usually `h2` or `h3`).

**Consumer provides:** headline, subhead, CTAs, media, variant.

- **Do** keep every tile in a grid to the same structure.
- **Don't** mix more than two tile grounds in one grid.
