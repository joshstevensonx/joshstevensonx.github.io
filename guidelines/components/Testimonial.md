# Testimonial

A single large quote from a real client, set as a statement rather than a card.

**Anatomy:** quote (`title` size, semibold, ≤ 28ch, centred) · attribution (`body`, `ink-muted`: name, role, company) · optional portrait (64px circle) or company logo.

**Rules:** real, attributable quotes only, with the client's written permission; never invented names. Use one per section; for several, use a `HighlightsCarousel` of quotes.

**ARIA:** `<figure>` + `<blockquote>` + `<figcaption>`; no decorative quote-mark glyphs read aloud.

**Consumer provides:** quote, name, role, company, optional photo.

- **Do** pick a quote with a specific outcome.
- **Don't** use star ratings without a source, or stock headshots.
