# StatGrid

A row of big, sourced numbers with short labels that work as scannable proof.

**Anatomy:** number (`stat`, tabular numerals) · label (`body`, `ink-muted`, ≤ 8 words) · optional footnote marker linking to the source.

**Layout:** 3 or 4 columns ≥ `bp-medium`, 2 on small; gap `space-32`. Optional count-up on first view (≤ 800ms, off under reduced motion; final value always in the HTML).

**ARIA:** a `<ul>`; numbers and labels read together; units spelled out in the label if ambiguous.

**Consumer provides:** `[{value, label, source}]`.

- **Do** state the period and baseline in the footnote ("vs. previous 90 days").
- **Don't** publish a number you can't source, or round in a misleading way.
