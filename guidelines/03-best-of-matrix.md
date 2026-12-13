# 03 · Best-of matrix

What each shipped Nexora project contributes, restyled to the baseline aesthetic.

| Source project | Aspect borrowed | Supporting system / practice | Restyled for the baseline | Where it lives |
|---|---|---|---|---|
| Scooty XP marketing site | Separate journeys per audience (customers, vendors, riders, partners) | Polaris: *design for the merchant's job*; audience segmentation | Audience switcher as a segmented control at the top of FAQ and partner pages | `FaqAccordion`; Multi-audience archetype |
| Scooty XP marketing site | Conversion-focused "Become a Partner" page | GOV.UK: start pages; Fitts's law on the primary CTA | Hero → benefit `StatGrid` → steps → short form, with a sticky CTA on mobile | Partner/Join template |
| Scooty XP marketing site | FAQs grouped by audience, as accordions | WAI-ARIA accordion pattern; progressive disclosure | Disclosure buttons with `aria-expanded`, chevron rotation, deep-linkable `#faq-…` | `FaqAccordion` |
| Scooty XP marketing site | Tabbed policies hub (Privacy, Security, Acceptable Use) | WAI-ARIA tabs; GOV.UK plain English | Tabs on large screens, stacked accordion on small | Legal hub template |
| Scooty XP marketing site | Responsive mobile menu | Apple HIG navigation; WCAG 2.4.3 focus order | Full-screen sheet with focus trap, Esc to close, `overlay` scrim | `GlobalNav` |
| Scooty XP marketing site | Track Order and Live Chat entry points | Nielsen #7: flexibility and efficiency | Utility links in the global nav; chat launcher | `GlobalNav`, `ChatWidget` |
| Scooty XP vendor panel | Dense operational UI: orders, payouts, wallet | IBM Carbon data-table and dashboard guidance | `body-s` tables, `KpiTile` row, `space-16` density | Account/Portal template |
| Scooty XP vendor panel | Bulk CSV/JSON upload | Polaris: import flows; GOV.UK file upload | Drop zone → preview table → validation summary → confirm | Forms patterns (section 10) |
| Scooty XP vendor panel | Subscription-gated features | Polaris: upgrade prompts; Atlassian banners | Locked-state `Banner` with the plan name and an upgrade CTA | `Banner` |
| Scooty XP pricing model | Transparent formula (base + distance + time × surge × weather) | Nielsen #1: visibility of system status; pricing transparency | Generic estimator: inputs → itemised breakdown → total, live-updating, `aria-live` | `QuoteEstimator` |
| 1-grid website | Product landing pages | Apple product page structure; AIDA | Hero → highlights → features → `PricingTable` → FAQ → `CtaBand` | Product/Service template |
| 1-grid website | Separate Knowledge Base and Blog | Diátaxis (docs vs articles); GOV.UK content design | KB = support hub (search-first), Blog = editorial index | Support hub and Blog templates |
| 1-grid website | Pricing tables and trust signals | Polaris pricing guidance; anchoring | Three plans, middle highlighted, annual/monthly toggle, logo wall | `PricingTable` |
| 1-grid website | Dedicated Live Chat page | Service design: channel choice | Contact page with chat, email and phone, plus business hours | Contact template |
| 1-Grid Chat | AI → live-agent handoff; chat hours | Nielsen #3: user control; WCAG 4.1.3 status messages | Launcher → AI answers with citations → "Talk to a person" → hours-aware offline form | `ChatWidget`; section 11 |
| 1-grid mobile app | Mobile-first account patterns; app-store CTAs | Apple HIG; Material 3 navigation | Large touch targets, a bottom-anchored primary CTA on small screens, store badges | Account template; `CtaBand` |
| Personal Dashboard (stevie-portal) | Notion-style IA: a sidebar of modules, tabbed workspaces | Jakob's law (Notion familiarity); Carbon UI shell | Portal shell: left rail of modules, tabs per module, breadcrumbs | Account/Portal template |
| Personal Dashboard | AI "Ask" with citations and feedback | Trust through provenance; Polaris feedback | Answer bubbles with numbered sources and a "Helpful?" Yes/No control | `ChatWidget` |
| Notion clone | Block layouts, database table views | Atomic Design (blocks as organisms) | Content sections composed of blocks; table view for directory and portal lists | Page templates; `ListingCard` grid/table toggle |
| TBA website | Professional-services tone and real photography | Authenticity: real people over stock | Photo-led About and Team sections, art-directed crops | Imagery guidelines (section 12) |
| TBA website | Clean migration off WordPress | Redirect mapping; SEO continuity | 301 map, sitemap diff, Search Console checklist | Adoption playbook (section 16) |
| AbegFind | Directory search, listing cards, filters | Baymard faceted-search guidance; Carbon filter patterns | Search pill → filter chips → results count → `ListingCard` grid | Directory template; `ListingCard` |
| CEMEX Project Integrated | Premium dark black-and-gold palette | Material 3 tonal roles; luxury contrast | `noir` theme preset | Theme presets |
| CEMEX Project Integrated | Structured product catalogue pages | Schema.org Product; spec tables | Catalogue grid → detail page with a spec table and an enquiry CTA | Catalogue/Detail templates |
| Unified Inbox / Offline Assistant | Native-feeling, minimal, local-first UI | Apple HIG (macOS) | Product showcase tiles; device-frame-free screenshots on `bg-alt` | `PromoTile`; case-study template |
| Data work (Power BI, GA4/GTM, metrics automation) | KPI tiles, chart-led storytelling, event planning | IBM Carbon data-vis; GA4 recommended events | `KpiTile` with delta and sparkline; the event taxonomy in section 13 | `KpiTile`; case-study results; analytics |
