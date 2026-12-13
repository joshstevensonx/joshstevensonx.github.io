# HeroTile

The full-width opening tile: one headline, one line of support, two CTAs and a single large visual.

**Anatomy:** optional eyebrow (`eyebrow`) · headline (`display-l` in tiles, `display-xl`/`display-jumbo` for the page hero, fluid `clamp()`) · subhead (`subhead`, `ink-muted`) · CTAs (`Button` primary + `TextLink`) · media (image, video or product render; art-directed crops 21:9 / 16:9 / 4:5).

**Variants:** `media-below` (default) · `media-behind` (text over image; requires a scrim that keeps 4.5:1) · `text-only` (no strong asset) · ground `bg` or `bg-alt` (alternate with the next section) · `dark` (`inverse-bg`).

**Spacing:** top `space-48`–`space-128`, headline → subhead `space-8`, subhead → CTAs `space-24`, CTAs → media `space-32`.

**States:** media loading reserves its aspect ratio (no CLS); video has a poster and pause control.

**ARIA:** `<section aria-labelledby>`; the page hero headline is the page's only `h1`; decorative media `alt=""`, meaningful media described.

**Consumer provides:** headline, subhead, CTAs, media + alt, ground.

- **Do** keep the headline to 2–6 words.
- **Don't** add a carousel of heroes, more than two CTAs, or text baked into the image.
