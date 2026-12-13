# FeatureCard

A compact card that names one feature or topic with an icon, a short title and one sentence.

**Anatomy:** icon (Lucide, 40px, `link`) · title (`subhead` semibold) · body (`body`, `ink-muted`, 1–2 sentences) · optional `TextLink`.

**Variants:** `alt` (on `bg-alt`, no border; default on `bg`) · `outlined` (`surface` + `border`; on `bg-alt` sections) · `media` (16:10 image instead of icon) · support-hub topic tile (whole card is one link).

**Layout:** 3 columns ≥ `bp-large`, 2 at medium, 1 on small; gap `space-16`; padding `space-24`; `radius-lg`.

**States:** if the whole card links, hover raises to `shadow-md` and the title underlines; focus ring on the card's link.

**ARIA:** `<article>` with a heading; one link per card (stretch it rather than nesting links).

**Consumer provides:** icon, title, body, optional link.

- **Do** keep grids to 3, 6 or 9 cards.
- **Don't** use emoji as icons, or coloured left-border accents.
