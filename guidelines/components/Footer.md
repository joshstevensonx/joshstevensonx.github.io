# Footer

The sitemap footer on every page: footnotes, link columns, legal row and region selector.

**Anatomy:** footnotes (`caption`, numbered, linked from claims) · hairline · 3–6 link columns (heading `caption` semibold `ink`, links `caption` `ink-subtle`) · legal row (copyright, policy links, region/language selector, "Cookie settings").

**Behaviour:** ground `bg-alt`; below `bp-medium` columns become disclosure groups (`<details>`), headings become the summaries.

**ARIA:** `<footer>` landmark; region selector is a native `select` or a link to a locale page; "Cookie settings" reopens `CookieConsent`.

**Consumer provides:** footnotes, column tree, legal entity name, locales.

- **Do** mirror the full sitemap and keep help in the same place on every page (WCAG 3.2.6).
- **Don't** add newsletter popups or social feeds here.
