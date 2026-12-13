# CompareTable

A side-by-side comparison of 2–3 products or plans with consistent rows, modelled on product compare pages.

**Anatomy:** caption · column headers (`subhead`, sticky) with a model/plan `select` above each on mobile · row groups (Overview, Performance, Support, Price) · row headers (`body-s`, `ink-muted`) · cells (`body`).

**Rules:** same row order for every column; ✓ / — always paired with visually hidden "Included / Not included"; highlight differences, not similarities (optional "Show differences only" toggle).

**Mobile:** show 2 columns with a picker per column; never rely on horizontal scrolling without visible cues.

**ARIA / keyboard:** native `<table>` with `<caption>`, `scope="col"`/`scope="row"`; pickers are Radix `Select` (listbox pattern).

**Consumer provides:** items, attribute groups, values.

- **Do** end with each column's CTA.
- **Don't** compare more than 3 at once, or use icons without text alternatives.
