# 05 · Site archetypes and IA

Pick the closest archetype, then trim. **Core** pages ship at launch; *optional* pages come when content exists. Navigation follows Jakob's law: the global nav holds 4–7 items, with utility items (search, account, chat) on the right.

## A · Service business / agency

```
Home
├── Services            (index) ── Service detail ×n
├── Work                (case-study index) ── Case study ×n
├── Pricing / Get a quote
├── About               ── *Team*  ── *Careers*
├── *Insights*          (blog) ── Article
├── Contact             (form, chat, map)
└── Legal hub           (privacy, terms, cookies)
```
- **Global nav:** Services · Work · Pricing · About · *Insights* · [Get a quote]
- **Local nav:** on each service detail page (Overview · Process · Pricing · FAQ · [Get a quote])
- **Typical theme:** `light` or `mono`. Sources: Nexora, TBA.

## B · SaaS / product

```
Home
├── Product             (overview) ── Feature ×n
├── Pricing             ── Compare plans
├── Customers           ── Case study ×n
├── Resources           ── Blog ── Docs/Knowledge base ── *Changelog*
├── Company             ── About ── *Careers* ── Contact
├── Sign in / Start free
└── Legal hub
```
- **Global nav:** Product (flyout) · Pricing · Customers · Resources (flyout) · [Start free]
- **Local nav:** on product and feature pages
- **Typical theme:** `light` + `dark`. Sources: 1-grid, the Unified Inbox showcase.

## C · E-commerce / catalogue

```
Home
├── Category ×n         ── Listing (filters) ── Product detail
├── Compare
├── *Deals*
├── Support             ── Order tracking ── Returns ── FAQ
├── Cart ── Checkout
├── Account             ── Orders ── Addresses
└── Legal hub
```
- **Global nav:** categories (flyout) · Support · [Search] [Cart]
- **Typical theme:** `light`, or `noir` for premium goods. Sources: the CPIL catalogue, Scooty XP vendor items.

## D · Marketplace / directory

```
Home (search-first)
├── Browse              ── Category ── Listing results ── Listing detail
├── For businesses      (list your business, pricing)
├── How it works
├── Help                ── FAQ (by audience)
├── Sign in / Join
└── Legal hub
```
- **Global nav:** Browse · For businesses · How it works · [Search] [Sign in]
- **Typical theme:** `ember` or `light`. Source: AbegFind.

## E · Multi-audience platform

```
Home (audience switcher in hero)
├── For customers       ── Download app ── Track order
├── For partners        (vendors / riders / providers) ── Become a partner
├── How it works · Pricing explainer
├── Help centre         ── FAQ (tabbed by audience) ── Live chat
├── About · Blog
├── Sign in / Sign up
└── Policies hub        (privacy · security · acceptable use · terms)
```
- **Global nav:** a [Customers | Partners] switch, then How it works · Help · [Download]
- **Typical theme:** `ember`. Source: Scooty XP.

## F · Content / knowledge site

```
Home (featured + latest)
├── Topics ×n           ── Article
├── Guides              (long-form, local nav)
├── Search
├── About · Newsletter
└── Legal hub
```
- **Global nav:** Topics (flyout) · Guides · About · [Search] [Subscribe]
- **Typical theme:** `light` or `mono`. Sources: the 1-grid KB/blog and the personal dashboard KB.

## Rules for every archetype

- **Breadcrumbs** on every page deeper than level 2 (`body-s`, `ink-subtle`, `nav aria-label="Breadcrumb"`, with BreadcrumbList schema).
- **The footer** mirrors the full sitemap. The global nav carries only the top tasks.
- **URLs** are lowercase and hyphenated, one level per IA level, with no dates in evergreen pages.
- **Validate the IA** with an open card sort for new content (5–15 participants), then a tree test (aim for ≥ 80% task success) before building templates.
