# 06 · Page templates

Each template lists its sections top to bottom. **Source**: A = Apple pattern (section 02), P = a Nexora project (section 03). Mobile behaviour applies below `bp-medium` (735px).

## Home: tile grid

| # | Section | Purpose | Component | Source | Heuristic / system | Mobile |
|---|---|---|---|---|---|---|
| 1 | Global nav | Orientation and top tasks | `GlobalNav` | A | Jakob's law | Menu button → full-screen sheet |
| 2 | Hero tile | The one main message | `HeroTile` (image or video) | A | Hick's law | Headline `clamp()`, CTAs stack, mobile crop |
| 3 | Secondary hero (optional) | A second priority | `HeroTile` on `bg-alt` | A | Serial position | Same |
| 4 | Promo grid | Remaining offers, 2-up | `PromoTile` ×2–6 | A + P (1-grid products) | Gestalt similarity | One column, `space-12` gap |
| 5 | Proof | Trust | `StatGrid` or `LogoWall` / `Testimonial` | P (1-grid trust) | Social proof | 2-column stats |
| 6 | Highlights (optional) | Skimmable features or work | `HighlightsCarousel` | A | Progressive disclosure | Swipe, with a visible next card peeking |
| 7 | Closing CTA | Convert | `CtaBand` on `inverse-bg` | A | Peak-end rule | Full-width button |
| 8 | Footnotes | Qualify claims | `caption` list | A | Honesty | Same |
| 9 | Footer | Sitemap, legal | `Footer` | A | Jakob's law | Disclosure groups |

## Product / Service: sticky sub-nav and a scroll story

| # | Section | Component | Source | Notes |
|---|---|---|---|---|
| 1 | Global nav + `LocalNav` | `LocalNav` | A | Local nav: name · Overview · Features · Pricing · FAQ · [CTA] |
| 2 | Hero | `HeroTile` (`display-xl`) | A | One sentence of value |
| 3 | Highlights | `HighlightsCarousel` | A | 3–6 slides |
| 4 | Scroll story ×3–5 chapters | Section 08 spec | A | One claim per chapter; media pins on large screens only |
| 5 | Feature grid | `FeatureCard` ×3–6 | P (1-grid) | 3 columns on large, 1 on small |
| 6 | Numbers | `StatGrid` | A + P (data work) | Sourced figures only |
| 7 | Pricing | `PricingTable` or `QuoteEstimator` | P (1-grid, Scooty) | Link to Compare |
| 8 | FAQ | `FaqAccordion` | P (Scooty) | FAQPage schema |
| 9 | CTA band, footer | `CtaBand`, `Footer` | A | |

## Compare

The local nav comes first. Model or plan pickers (a `select` for each column, 2–3 columns) feed a `CompareTable` with grouped rows (Overview, Performance, Support, Price). Column headers stick on scroll. On mobile, show 2 columns with a picker per column; never scroll the table horizontally without a visible cue.

## Pricing

Hero (`headline` + `subhead`) → billing toggle (segmented control, `radiogroup`) → `PricingTable` (3 plans, the recommended one marked with `highlight`) → a "Compare all features" link → `QuoteEstimator` for custom work → FAQ → CTA band.

## Listing / catalogue (+ directory)

Search pill → filter chips and a "Filters" sheet button on mobile → a results count (`aria-live="polite"`) → sort `select` → grid/table toggle (from the Notion clone) → `ListingCard` grid (3/2/1 columns) → pagination ("Show more" + page links, never infinite scroll alone). Empty state: "No results for 'x'", with a link to clear filters and suggestions.

## Detail (product or listing)

Breadcrumb → a media gallery (`radius-lg`, thumbnails, keyboard arrows) next to a summary (title, price or rating, primary CTA, key specs). On mobile, the summary comes below the gallery and the CTA sticks to the bottom. Then the spec table, description, related items, and Product or LocalBusiness schema.

## Case study

A hero (client, one-line outcome, hero image) → a `StatGrid` of results (3 KPIs, each with its baseline and period) → Problem → Approach → Build (screens on `bg-alt` tiles) → Results (a `KpiTile` row and a chart) → `Testimonial` → next case study → CTA band.

## About

A photo-led hero (real team, from the TBA approach) → mission in `display-m` → values as 3 `FeatureCard`s → the team grid → a timeline (optional) → CTA band.

## Blog index and article

- **Index:** a featured article tile, then a topic filter (chips), then a card grid of 3 columns with dates and reading time.
- **Article:** `headline` title, meta in `body-s` / `ink-subtle`, then `body-l` within `layout-text`. In-page contents for articles over 1,500 words. Then the author, related articles, and Article schema.

## Support hub and knowledge base

A search-first hero (a `radius-pill` search field with typeahead, `combobox` pattern) → topic tiles (`FeatureCard` with icon) → popular articles → contact options (chat, email, phone, with hours) → `ChatWidget` launcher. KB article: breadcrumb, `layout-text`, a "Was this helpful?" control, related articles.

## Contact / Live chat

Hero → three channel cards (Chat now: shows online/offline from business hours; Email; Phone) → a short form (name, email, topic, message) following section 10 → a map (lazy-loaded, with a static image fallback) → hours.

## Auth (sign in / sign up)

A single centered column of 400px max on `bg-alt`, the logo, one form, passkey or social options above the email form, and a "Forgot password" link. Show/hide password; never block paste (WCAG 2.2 SC 3.3.8, accessible authentication).

## Account / Portal

A Notion-style shell (from the personal dashboard): a left rail of modules (collapsing to a bottom tab bar on small screens), tabs within each module, breadcrumbs, a `KpiTile` row, dense tables at `body-s`. This template switches to the data-dense rules in section 01.

## Partner / Join

Audience switcher → hero → a benefits `StatGrid` → "How it works" in 3 numbered steps → requirements → the application form (one thing per page on mobile) → FAQ filtered to that audience. Source: Scooty XP "Become a Partner".

## Legal hub

Tabs (Privacy · Terms · Cookies · Security · Acceptable use), stacked as an accordion on small screens. Each policy is in `layout-text`, with its last-updated date, an in-page contents list and plain-language summaries at the top of each section. Source: the Scooty XP policies hub.
