# 16 · Adoption playbook

How to start any new site from the baseline.

## 1 · Collect brand inputs (kick-off)

| Input | Format | If missing |
|---|---|---|
| Logo (primary, mono, favicon) | SVG | Set the name as a plain wordmark in `title-s` and flag it |
| Brand colours | Hex or Pantone | Start from the closest theme preset |
| Fonts and licences | Web licence + WOFF2 | System stack |
| Voice samples (existing copy, tone words) | Docs | Baseline voice (section 09) |
| Photography | Originals | Shoot brief, or curated stock as a stopgap |
| Audiences, markets, languages | Workshop | Ask; it drives IA and privacy law |
| Primary goal + KPIs | Workshop | Leads by default |
| Existing site + analytics access | URLs, GA/GSC access | n/a |

## 2 · Pick the archetype and theme

- Choose the archetype (section 05) that matches the main goal. Mixed sites take the primary archetype's IA and borrow templates from others.
- Choose the closest theme preset, then swap `brand-*` and re-run the contrast check (section 04).

## 3 · Swap the tokens

1. `brand-50…950` replaced with the client ramp.
2. `accent`, `link`, `on-accent`, `highlight`, `on-highlight`, `focus` re-pointed per theme until every pair passes.
3. Client font added (or the system stack kept).
4. Spacing, radius and motion untouched unless the brand demands it, with any change noted in the site README.

## 4 · Choose pages and components

Tick the core pages from the archetype, then map each to a template (section 06). The component list falls out of the templates. Don't add components the templates don't call for.

| Component | A Service | B SaaS | C Commerce | D Directory | E Multi-audience | F Content |
|---|---|---|---|---|---|---|
| GlobalNav, Footer, CtaBand, Button, TextLink, FormField, CookieConsent | ● | ● | ● | ● | ● | ● |
| HeroTile, PromoTile | ● | ● | ● | ○ | ● | ○ |
| LocalNav | ○ | ● | ○ | ○ | ○ | ○ |
| HighlightsCarousel, StatGrid | ○ | ● | ○ | ○ | ● | ○ |
| FeatureCard | ● | ● | ○ | ● | ● | ● |
| PricingTable | ○ | ● | ○ | ● | ○ | n/a |
| QuoteEstimator | ● | ○ | n/a | n/a | ● | n/a |
| CompareTable | n/a | ● | ● | n/a | n/a | n/a |
| ListingCard | ○ | n/a | ● | ● | ○ | ● |
| FaqAccordion | ● | ● | ● | ● | ● | ○ |
| ChatWidget | ○ | ● | ● | ○ | ● | n/a |
| KpiTile | ○ (case studies) | ○ | n/a | n/a | ○ | n/a |
| Testimonial | ● | ● | ○ | ○ | ○ | n/a |
| Banner | ○ | ● | ● | ● | ● | ○ |

● core · ○ optional · n/a rarely used

## 5 · Migration (redesigns)

Crawl the old site (Screaming Frog), build a 301 redirect map for every URL with traffic or backlinks, keep the URLs that rank, diff the sitemap, back up the old site in full, set up Search Console on the new domain or property, and monitor 404s and rankings for 4 weeks. This is the TBA WordPress → new site playbook.

## 6 · Launch checklist

- [ ] All four quality gates pass (section 14): axe at zero, CWV at target, schema validated, consent working
- [ ] Every form tested end to end (delivery, autoresponder, spam protection)
- [ ] GA4 key events firing in DebugView, and Consent Mode verified
- [ ] 301s live and tested; sitemap submitted; robots allow indexing
- [ ] Favicon, OG images, 404 and 500 pages styled
- [ ] Legal hub published and reviewed by the client
- [ ] Backups, uptime monitor and error tracking on
- [ ] Client CMS training done, with a handover document in Notion

## 7 · Roadmap template

| Phase | Scope | Deliverables | Estimate (small site, ~10 pages) | Estimate (large, 25+ pages) |
|---|---|---|---|---|
| 0 · Discovery | Inputs, audit, analytics review, IA card sort | Brief, sitemap, content inventory | 1 week | 2 weeks |
| 1 · Foundations | Tokens swapped, theme chosen, type tested | Client token set; contrast report | 2–3 days | 1 week |
| 2 · Templates | Wireframes → hi-fi for each template on the Design canvas | Approved designs for home + 2 key templates | 1 week | 2–3 weeks |
| 3 · Build | Repo from the starter, components, CMS, forms | Staging site | 2 weeks | 4–6 weeks |
| 4 · Content | Copy to section 09 rules, photography, alt text | Content loaded | 1 week (parallel) | 2–3 weeks (parallel) |
| 5 · QA | Four gates, cross-device, UAT | QA report, fixes | 3–5 days | 1–2 weeks |
| 6 · Launch | Migration, redirects, monitoring | Live site | 1 day + 4-week watch | 2 days + 4-week watch |
| 7 · Grow | A/B tests, SEO content, CRO | Monthly report | Ongoing | Ongoing |

The estimates assume one full-time designer-developer. Scale them by the hours actually available each week.
