# 17 · Open questions

Decide each of these once, so they apply to every site built on the baseline.

| # | Decision | Options | Baseline default until decided |
|---|---|---|---|
| 1 | Default framework for new builds | Next.js · Astro · WordPress block theme | Next.js for anything with auth or data; Astro for brochure sites |
| 2 | Default CMS | Sanity · Payload · WordPress · Notion-as-CMS | Sanity |
| 3 | A Nexora house webfont, or the system stack | Licensed face · open-source face · system stack | System stack |
| 4 | Hosting standard | Vercel · Cloudflare Pages · SA-hosted (1-grid) | Cloudflare Pages (edge in Johannesburg and Lagos) |
| 5 | Chat provider | 1-Grid Chat architecture · Freshchat · Crisp · none | None unless the client has a support team |
| 6 | Consent platform | Custom banner + Consent Mode · Cookiebot · CookieYes | Custom banner (`CookieConsent`) + Consent Mode v2 |
| 7 | Where the starter repo lives | `joshstevensonx` GitHub · a Nexora org | `joshstevensonx` |
| 8 | Figma library | Build the Figma counterpart now · later | Later: the code and this page lead |
| 9 | Default theme for Nexora's own site | `mono` (matches the black/white logo) · `light` | `mono` |
| 10 | Analytics standard | GA4 + GTM · Plausible/Fathom (privacy-first) · both | GA4 + GTM with Consent Mode |
| 11 | Should `dark` follow `prefers-color-scheme` by default? | Auto · manual toggle · both | Both: auto, with a toggle in the footer |
| 12 | Support for older Android browsers (no `backdrop-filter`, no scroll-driven animations) | Progressive enhancement only · polyfills | Progressive enhancement only |
