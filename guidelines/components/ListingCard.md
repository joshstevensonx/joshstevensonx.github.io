# ListingCard

A card for one item in a directory, catalogue or search result, with search and filter chips above the grid.

**Anatomy:** image (4:3, `bg-alt` placeholder) · optional badge (`highlight`/`on-highlight`) · title link (`body` semibold, `ink`) · meta (`body-s`, `ink-subtle`: category · place · rating) · optional price.

**Around it:** search pill (`radius-pill`) → filter chips (`aria-pressed` toggles; on mobile a "Filters" button opens a sheet) → results count in `aria-live="polite"` → sort select → grid/table toggle.

**States:** hover `shadow-md` · focus ring on the title link (its `::after` stretches the hit area over the card) · loading skeleton (same aspect ratio) · empty ("No results for 'x'" + clear filters).

**ARIA / keyboard:** `<article>` per card, one link per card; filter chips are toggle buttons; results count announces changes; never infinite scroll alone (add "Show more" + pagination).

**Primitive:** none; Radix `Dialog` for the mobile filter sheet, `ToggleGroup` for chips.

**Consumer provides:** image + alt, title, href, meta fields, badge, price.

- **Do** show the result count and active filters.
- **Don't** put more than one action on a card, or truncate titles to one line on mobile.
