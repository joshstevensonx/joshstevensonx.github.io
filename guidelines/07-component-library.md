# 07 · Component library

Organised by Atomic Design. Each component has a live preview and a README (anatomy, variants, states, ARIA, keyboard, primitive, do/don't). In React, build on **Radix UI primitives** (or their **shadcn/ui** wrappers) and style them with the tokens. Without React, the HTML in each preview is the reference.

| Level | Component | Radix / shadcn primitive | ARIA pattern (APG) | Used in |
|---|---|---|---|---|
| Atom | `Button` | `Slot` (asChild) | button | Everywhere |
| Atom | `TextLink` | (native `<a>`) | link | Tiles, cards |
| Molecule | `FormField` | `Label`, `Form` | (native inputs), error summary | Forms |
| Molecule | `FeatureCard` | none | (landmark-free card) | Product, About, Support |
| Molecule | `ListingCard` | none | link inside an article | Listing, Directory |
| Molecule | `KpiTile` | none | figure + caption | Portal, Case study |
| Molecule | `Banner` | none (or `Toast` for toasts) | status / alert | Gated features, notices |
| Molecule | `Testimonial` | none | figure / blockquote | Home, Case study |
| Organism | `GlobalNav` | `NavigationMenu`, `Dialog` (mobile) | disclosure navigation | Every page |
| Organism | `LocalNav` | none | navigation landmark | Product pages |
| Organism | `HeroTile` | none | none | Home, Product |
| Organism | `PromoTile` | none | none | Home |
| Organism | `HighlightsCarousel` | none (scroll-snap) | carousel (tabbed or basic) | Product |
| Organism | `StatGrid` | none | list | Product, Case study |
| Organism | `CompareTable` | `Select` | table + listbox | Compare |
| Organism | `PricingTable` | `ToggleGroup` | radio group (billing) | Pricing |
| Organism | `QuoteEstimator` | `Slider`, `Select`, `RadioGroup` | form + live region | Pricing, Partner |
| Organism | `FaqAccordion` | `Tabs` + `Accordion` | tabs + accordion | FAQ, Product |
| Organism | `ChatWidget` | `Dialog` / `Popover` | dialog + log + live region | Every page |
| Organism | `CtaBand` | none | none | Every page end |
| Organism | `Footer` | `Collapsible`, `Select` | disclosure | Every page |
| Organism | `CookieConsent` | `Dialog` (non-modal) | dialog (non-modal) | Every page |

**Covered by guidance rather than their own preview:** `Modal` (Radix `Dialog`: focus trap, `aria-modal`, Esc, focus returns to the trigger, `shadow-lg`, `radius-lg`, on an `overlay` scrim); `Tabs` (Radix `Tabs`, arrow-key roving focus; see `FaqAccordion`); `Table` (native `<table>` with `<caption>`, `scope`, a sticky `thead`, `body-s` in dense mode); `LogoWall` (a grey-scaled logo row, `alt` = company name, 4/3/2 per row); `Toast` (Radix `Toast`, `inverse-bg`, 5s, pauses on hover and focus, never the only place an error appears); `Tooltip` (Radix `Tooltip`, supplementary text only, never required information).

## Shared state model

| State | Treatment |
|---|---|
| Default | Tokens as specified |
| Hover | `dur-fast` fill or underline change. Pointer devices only (`@media (hover: hover)`) |
| Focus-visible | 2px `focus` outline, 2px offset |
| Active / pressed | `scale(0.98)` on buttons and tiles, `dur-instant` |
| Disabled | `ink-subtle` text, `border` outline, `cursor: not-allowed`, `aria-disabled` when it should stay focusable |
| Loading | Label kept, spinner added, `aria-busy="true"`, width locked to avoid layout shift |
| Empty | Polaris empty state: an illustration-free sentence, why it's empty, one action |
| Error | `error` text and an icon, a message saying what to do, `aria-invalid`, linked with `aria-describedby` |
