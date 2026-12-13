# KpiTile

A dashboard tile showing one metric, its change and a sparkline, for portals and case-study results.

**Anatomy:** label (`body-s`, `ink-muted`) · value (`title`, tabular numerals) · delta (`body-s` semibold; `success` = good, `error` = bad, **with arrow and words**) · sparkline (`link` stroke, decorative).

**Rules (IBM Carbon data-vis):** the delta's colour follows *good/bad*, not up/down (a falling delivery time is good). Always state the comparison period. Sparklines have no axes; provide the full chart elsewhere.

**States:** loading skeleton · no data ("No orders yet this week") · error ("Couldn't load. Retry").

**ARIA:** `<figure>` + `<figcaption>`; the sparkline is `aria-hidden`; the delta text carries the meaning.

**Consumer provides:** label, value, formatted delta, direction (`good`/`bad`), series.

- **Do** keep a row to 3–4 tiles.
- **Don't** rely on red/green alone, or show more than 2 decimals.
