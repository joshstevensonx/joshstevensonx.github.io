# 14 · Quality gates

Every site passes all four gates before launch, and Lighthouse CI plus axe enforce them on every pull request after it.

## 1 · Accessibility: WCAG 2.2 AA

| Check | Criterion | How |
|---|---|---|
| Text contrast ≥ 4.5:1 (3:1 for 24px+ or 19px+ bold) | 1.4.3 | Tokens pre-checked; check client images with text overlays by hand |
| UI and graphics contrast ≥ 3:1 (borders, focus, icons, chart marks) | 1.4.11 | `border-strong`, `focus` |
| Keyboard: everything operable, no traps, logical order | 2.1.1, 2.1.2, 2.4.3 | Tab through every template |
| Visible focus, not hidden by sticky nav or cookie bar | 2.4.7, **2.4.11** | `scroll-padding-top: calc(var(--layout-nav-h) + var(--layout-localnav-h))` |
| Target size ≥ 24×24 CSS px (baseline: 44) | **2.5.8** | Button and link padding |
| Dragging has a single-pointer alternative | **2.5.7** | Carousels have buttons; sliders have inputs |
| Consistent help location | **3.2.6** | Chat launcher and contact link in the same place on every page |
| No redundant entry | **3.3.7** | Multi-step forms carry answers forward |
| Accessible authentication (no puzzle tests) | **3.3.8** | Paste allowed, passkeys, no CAPTCHA puzzles |
| Reflow at 320px, text resize 200% | 1.4.10, 1.4.4 | Fluid type with `rem` floors |
| Motion: pause control for anything moving > 5s; reduced motion respected | 2.2.2, 2.3.3 | Section 08 |
| Carousels: pause, prev/next buttons, `aria-roledescription="carousel"` | APG carousel | `HighlightsCarousel` |
| Landmarks, one `h1`, no skipped heading levels, skip link | 1.3.1, 2.4.1 | Template check |
| Status messages announced | 4.1.3 | `aria-live` on results counts, estimator totals, chat |
| Language set; alt text; captions | 3.1.1, 1.1.1, 1.2.2 | Content check |

**Tools:** axe DevTools / `@axe-core/playwright` in CI (zero violations), a manual keyboard pass, and a screen-reader pass on key flows (VoiceOver on macOS and iOS, NVDA on Windows, TalkBack on Android).

## 2 · Performance

| Metric | Target (p75, mobile) |
|---|---|
| LCP | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| TTFB | ≤ 0.8 s |
| Lighthouse Performance (lab, Moto G Power, throttled) | ≥ 90 |

**Budgets per page (compressed):** JS ≤ 150 KB on marketing pages (≤ 250 KB in app or portal views), CSS ≤ 50 KB, the LCP image ≤ 200 KB, fonts ≤ 100 KB (0 with the system stack), third-party scripts ≤ 3 (analytics, chat, consent), each loaded after interaction or idle. Heavy hero media still has to hit LCP: serve the poster image as the LCP element and start video after `load`.

For audiences in Nigeria and South Africa, test on a mid-range Android over throttled 4G (or "Fast 3G"), not desktop Wi-Fi.

## 3 · SEO baseline

- A unique `<title>` (≤ 60 chars: "Primary keyword: Brand") and meta description (≤ 155 chars) per page. Canonical URLs, an XML sitemap, robots.txt, hreflang if multi-locale.
- Open Graph and Twitter cards per page (1200×630).
- Semantic HTML: one `h1`, descriptive link text, `lang`.
- Core Web Vitals pass (gate 2), mobile-friendly, HTTPS, no intrusive interstitials.

**Schema.org by archetype**

| Archetype | Types |
|---|---|
| All | `Organization` (logo, sameAs), `WebSite` + `SearchAction`, `BreadcrumbList` |
| Service business | `LocalBusiness` / `ProfessionalService` (address, geo, openingHours), `Service`, `FAQPage`, `Review` |
| SaaS / product | `SoftwareApplication` (offers, aggregateRating), `FAQPage` |
| E-commerce / catalogue | `Product` + `Offer` + `AggregateRating`, `ItemList` |
| Directory | `ItemList` of `LocalBusiness`, `SearchAction` |
| Multi-audience app | `MobileApplication`, `FAQPage`, `HowTo` (partner steps) |
| Content | `Article` / `BlogPosting` (author, dates), `Person` |

**Local SEO:** a claimed Google Business Profile, consistent NAP (name, address, phone) everywhere, city landing pages only with real local content (e.g. Cape Town, Lagos), and `LocalBusiness` with `areaServed`.

## 4 · Privacy and consent

| Law | Where | Key requirements for a website |
|---|---|---|
| **POPIA** | South Africa | A lawful purpose and minimality; a privacy notice naming the responsible party and Information Officer; consent for direct marketing (opt-in); security safeguards; breach notification to the Information Regulator |
| **NDPA 2023** (succeeding the NDPR) | Nigeria | Consent or another lawful basis; a privacy notice; data-subject rights; the DPO and NDPC registration duties that apply to the organisation; cross-border transfer safeguards |
| **GDPR / UK GDPR** | EU and UK visitors | Prior consent for non-essential cookies; rights of access and erasure; a records-of-processing approach |

- **Cookie consent:** non-essential tags are blocked until the user opts in (Consent Mode v2 defaults to `denied`). "Reject all" is as prominent as "Accept all". Choices can be changed from the footer at any time. The banner never covers the focus target (2.4.11).
- **Forms:** a purpose statement at the point of collection, a link to the policy, a separate unticked marketing opt-in, and a retention period stated in the policy.
- **Legal hub:** privacy notice, cookie policy, terms, PAIA manual (South Africa), and contact details for data requests.

*This is a design and build checklist, not legal advice. Have each client's policies reviewed by a qualified practitioner.*
