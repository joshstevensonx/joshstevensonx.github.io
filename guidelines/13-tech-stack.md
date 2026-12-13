# 13 · Reference tech stack

## Default and alternatives

| Option | Choose when | Strengths | Watch-outs |
|---|---|---|---|
| **Next.js (App Router) + Tailwind + shadcn/ui** (default) | Product, SaaS, e-commerce, multi-audience, anything with auth, a portal or dynamic data | SSG/ISR for speed, `next/image`, React Server Components, shadcn on Radix for accessibility | Hydration cost: keep client components small; check INP |
| **Static Tailwind site** (Astro, or a vanilla SPA like Scooty's) | Brochure and service sites under ~20 pages, no auth | Near-zero JS, cheap hosting, very fast | Client-side routing hurts SEO unless pre-rendered: prefer Astro's static output over a hash router |
| **WordPress (block theme)** | The client must edit content themselves and already knows WP; content-heavy blogs and KBs (the 1-grid KB/Blog) | Familiar editor, huge plugin ecosystem | Plugin bloat and security upkeep: a block theme built on these tokens (`theme.json`), at most 10 plugins, managed updates |

## Layers

| Layer | Default | Alternatives |
|---|---|---|
| Styling | Tailwind + `exports/tailwind.preset.js` + `tokens.css` | Vanilla CSS with custom properties |
| Components | shadcn/ui (copied into the repo) on Radix primitives | Headless UI; plain HTML from the previews |
| Icons | `lucide-react` / Lucide SVG sprite | n/a |
| CMS | Sanity or Payload (structured content, previews) | WordPress (block theme), Notion as a CMS for small sites, MDX in the repo |
| Docs / component workshop | Storybook with the a11y addon; tokens synced from `tokens.dtcg.json` via Style Dictionary | This design system page |
| Forms | React Hook Form + Zod, a server action or API route, Resend/Postmark for email | Formspree for static sites |
| Search | Pagefind (static) or Algolia/Meilisearch (dynamic) | n/a |
| Chat | 1-Grid Chat architecture (Cloudflare Workers AI plus a live-agent console), or Freshchat / Crisp | n/a |
| Hosting / CI | Vercel or Cloudflare Pages; GitHub Actions: lint, typecheck, unit tests, Playwright e2e, Lighthouse CI, axe | Netlify; a South African host for data-residency needs |
| Images | `next/image` or Cloudflare Images (AVIF/WebP) | Sharp at build time |
| Fonts | System stack; `next/font` for self-hosted client fonts | n/a |
| Monitoring | Sentry (errors), Vercel or Cloudflare Web Analytics (RUM Core Web Vitals) | n/a |

## Analytics event taxonomy (GA4 via GTM)

Use GA4's recommended event names where they exist; custom events are `snake_case` verb_object.

| Event | When | Parameters |
|---|---|---|
| `page_view` | Automatic | `page_type` (home, product, pricing, article…), `archetype` |
| `select_content` | Tile, card or carousel item clicked | `content_type` (hero_tile, promo_tile, feature_card), `item_id`, `position` |
| `cta_click` | Any primary/secondary CTA | `cta_text`, `cta_location` (hero, local_nav, cta_band), `destination` |
| `generate_lead` | Lead form submitted successfully | `form_id`, `lead_type` (contact, quote, partner), `value`, `currency` |
| `form_start` / `form_error` | First interaction / validation failure | `form_id`, `field` (error only) |
| `quote_estimate` | Estimator produces a total | `estimate_value`, `currency`, `inputs_hash` |
| `search` / `view_search_results` | Site or directory search | `search_term`, `results_count` |
| `filter_apply` | Listing filter changed | `filter_name`, `filter_value` |
| `chat_open` / `chat_handoff` / `chat_feedback` | Chat lifecycle | `mode` (ai, agent, offline), `helpful` (yes/no) |
| `view_item` / `add_to_cart` / `begin_checkout` / `purchase` | E-commerce | GA4 e-commerce schema |
| `sign_up` / `login` | Auth | `method` |
| `consent_update` | Cookie choice saved | `analytics`, `marketing` (granted/denied) |

- Use **Consent Mode v2**: default to `denied` until the user chooses (section 14).
- Keep the `dataLayer` contract documented in the repo. GTM tags read from it, never by scraping the DOM.
- Mark `generate_lead`, `purchase` and `sign_up` as key events.
