# 02 · Apple pattern breakdown

The patterns below are studied on apple.com (homepage, product pages, the compare page, the Store, Support and the footer) and rebuilt as original, brand-neutral patterns. We take **principles and layout patterns only**: no Apple logos, imagery, copy, icons, fonts or trade dress.

| Pattern | Where on apple.com | Why it works | Baseline implementation | When not to use it |
|---|---|---|---|---|
| Full-width hero tile | Top of the homepage: headline, one line, two CTAs above a large image | One focal point (Hick's law); the image carries the emotion and the copy carries the claim | `HeroTile`: `display-l` headline, `subhead`, `Button` + `TextLink`, media below, `bg` or `bg-alt` | No strong visual asset: use the text-only hero variant |
| Stacked promo tiles, then a 2-up grid | Homepage promos after the hero | Scannable, so each product gets equal weight; the grid reads as "more" (Gestalt proximity and similarity) | `PromoTile` in a 2-column grid from `bp-medium`, `radius-xl`, 12px gap | Fewer than 3 offers: use full-width tiles only |
| Paired CTAs ("Learn more" + "Buy") | Every promo tile | Serves both browsing and ready visitors without a second decision point | Primary `Button` (pill) + `TextLink` with chevron | Only one action exists: don't invent a second |
| Slim global nav with flyout | Top bar; menus expand on hover and focus | Jakob's law (familiar), low visual weight, the whole catalogue one hover away | `GlobalNav`: 48px, `nav-bg` with blur, flyout on hover and click, full-screen menu on mobile | Sites with 3 to 5 pages: no flyout, plain links |
| Sticky local sub-nav | Product pages: product name, section links, primary CTA | Keeps orientation and the buy action in reach on long pages (Fitts's law) | `LocalNav`: sticks below the global nav, gains `shadow-md` once stuck | Pages shorter than about 3 screens |
| Scroll-driven storytelling | Product pages: pinned media, reveals, scrubbed video | Pacing: one claim per scroll step improves comprehension | Section 08 spec: CSS scroll-driven animations with an IntersectionObserver fallback | Content-led pages, low-end markets on slow data (gate behind `prefers-reduced-data` and connection checks) |
| Highlights carousel | "Get the highlights" on product pages | Lets a dense feature set be skimmed | `HighlightsCarousel`: scroll-snap track with pause control and dots | More than 6 slides, or content people must not miss |
| Big-number spec grid | Product pages: chips and numbers with short labels | Numbers are scannable proof (picture superiority) | `StatGrid`, `stat` style, tabular numerals | Numbers that aren't real or sourced |
| Compare page | The compare page: models side by side, consistent spec rows | Reduces the memory load of comparing (recognition over recall, Nielsen #6) | `CompareTable` with sticky column headers and model pickers | A single product |
| Support hub | Support: search first, topic tiles below | Most visitors arrive with a task, so search answers it fastest | Support template (section 06): search pill, topic `FeatureCard`s, chat entry | Sites without a knowledge base |
| Sitemap footer | Global footer: link columns, locale selector, legal row | A predictable last resort for navigation; satisfies legal needs | `Footer`: columns collapse to disclosure groups below `bp-medium` | Never: every site gets it, scaled to its page count |
| Footnotes above the footer | Numbered footnotes for claims | Keeps claims clean and still honest | `caption` in `ink-subtle`, numbered, linked both ways | Sites with no qualified claims |
| Art-directed responsive images | Separate crops for each breakpoint | The subject stays framed at every width | `<picture>` with an art-directed `source` per breakpoint (section 12) | Decorative images: one `srcset` is enough |
| Restrained micro-interactions | Subtle hover fills and smooth easing | Feedback without spectacle (HIG: *feedback*) | `dur-fast` with `ease-standard`, transform and opacity only | Never animate layout properties |

## Typography and spacing study

- Headlines are very large and tightly tracked. Subheads run about 40% of the headline size in a lighter weight and colour. The baseline encodes this as `display-l` (64px, −0.018em) over `subhead` (21px, `ink-muted`).
- Sections breathe: roughly 100–130px of vertical padding on desktop. The baseline uses `space-128` on large screens and `space-80` on small.
- The palette is near-white, near-black and soft grey bands, with colour coming from the product photography. The baseline encodes this as `bg` / `bg-alt` / `ink` and a single `accent`.

## Boundaries

- Fonts: the system stack shows the platform's own face. We don't embed SF Pro, because its licence restricts it to Apple-platform software.
- No Apple product shapes, icon styles or copy patterns ("Pro. Beyond.") get reproduced. Headlines are written in each client's voice.
- With a client's theme applied, the result has to read as that client's brand. If it reads as "an Apple clone", the imagery and voice are doing too little work. Fix those, not the tokens.
