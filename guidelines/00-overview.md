A brand-neutral baseline for every website Nexora builds. Start each new site here: pick a theme preset, swap the `brand-*` ramp and the fonts, then assemble pages from the templates and components. The look follows the restraint of product-led sites like apple.com: big type, lots of white space, soft tiles, one accent, and the content (product, photo, number) as the hero. The patterns come from Nexora's own shipped projects. Every rule here is backed by an established system: Apple HIG, Material 3, IBM Carbon, Shopify Polaris, GOV.UK, WCAG 2.2.

The numbered sections after this one hold the full breakdown: Apple pattern analysis, the best-of matrix, site archetypes, page templates, motion, content, forms, chat, imagery, stack, quality gates, governance and the adoption playbook.

## Principles

1. **Content is the hero.** The interface defers. Each section says one thing: a headline, one line of support, at most two actions and one visual. (HIG: deference. Nielsen #8: aesthetic and minimalist design.)
2. **Type does the layout.** Size contrast between `display-*`, `subhead` and `body` builds the hierarchy. Boxes, borders and colour don't. (HIG: hierarchy.)
3. **Calm by default, one accent.** Surfaces stay neutral (`bg`, `bg-alt`). `accent` appears once per view for the main action, and `link` marks text CTAs. Colour comes from the imagery.
4. **Accessible and fast or it doesn't ship.** Every pair in every theme meets WCAG 2.2 AA. Motion is always optional. Core Web Vitals budgets apply to every page.
5. **Tokens, not values.** Nothing is hard-coded. A client re-brand changes `tokens.json` only. (DTCG three-tier tokens.)

## Colour

- Set the page on `bg` and alternate full-width sections between `bg` and `bg-alt`. That soft band replaces dividers.
- Set text in `ink`, subheads and secondary copy in `ink-muted`, and captions, footnotes and footer links in `ink-subtle`. Every one of these passes 4.5:1 on `bg`, `bg-alt`, `surface` and `surface-raised` in all five themes.
- Use `accent` with `on-accent` for the one primary button per view, and `accent-hover` for its hover and pressed state. Never put body text in `accent`.
- Set text links and "Learn more ›" CTAs in `link`. Underline inline links in paragraphs. Standalone CTA links carry a chevron instead.
- Use `highlight` with `on-highlight` for eyebrows, badges and big decorative fields. It is decoration, never an action.
- Use `inverse-bg` with `inverse-ink` for the closing CTA band and toasts.
- Draw dividers and card outlines in `border`, which is decorative. Control boundaries (inputs, checkboxes, outline buttons) use `border-strong` (≥ 3:1).
- The global and local nav use `nav-bg` with `backdrop-filter: saturate(180%) blur(20px)`. Fall back to `bg` when `backdrop-filter` is unsupported.
- `success`, `warning` and `error` always come with a word or an icon, never colour alone.
- Primitive ramps (`gray-*`, `brand-*`, `ember-*`, `navy-*`, `gold-*`, `stone-*`, status ramps) are tier 1. Components never reference them directly.

### Theme presets

Set the theme with `<html data-theme="…">`. Each preset passes AA. The full report is in `exports/contrast-report.md`.

| Theme id | Name | Use it for | Source |
|---|---|---|---|
| `light` | Neutral light (default) | Most sites; product and service businesses | Apple-style restraint |
| `dark` | Neutral dark | Dark mode for any site; media-heavy pages | `prefers-color-scheme: dark` |
| `ember` | Bright accent | Consumer apps, delivery, marketplaces | Scooty XP orange and navy |
| `noir` | Premium dark | Industrial, luxury, high-ticket B2B | CPIL black and gold |
| `mono` | Mono | Agencies, portfolios, editorial | Nexora black and white logo |

On `ember` the bright orange (`ember-500`) is the `highlight` fill. White text fails on it, so it always carries `on-highlight` (near-black). The button `accent` is the darker `ember-700`, which passes with white.

## Typography

- Use the system font stack (`--font-sans`). It renders the platform's native UI face, so it is fast, has no licensing cost and feels native. Don't embed Apple's SF Pro: its licence restricts it to Apple-platform software. To give a client its own face, add it to `type.fonts` and put it first in `--font-sans`. Choose a face with good optical sizes and tabular figures.
- Display styles (`display-jumbo`, `display-xl`, `display-l`, `display-m`, `headline`) tighten letter-spacing as size grows. Use the fluid `clamp()` values given in each style's usage note. Each page gets one `display-jumbo` or `display-xl`.
- Body copy is `body` (17px) and long reads are `body-l` (19px), held to `layout-text` (692px). Paragraphs never go smaller than `body`.
- The scale is a major third (1.25) from 17px, rounded to whole pixels: 14 · 17 · 21 · 26 · 33 · 41 · 52 · 64 · 80, with 96 reserved for `display-jumbo`.
- Headlines and buttons are sentence case. `eyebrow` is sentence case too, never all caps.
- Numbers in `stat`, KPI tiles and pricing use `font-variant-numeric: tabular-nums`.

## Spacing and layout

- Use the 8px rhythm with 4px half-steps (`space-4` … `space-160`). Names are the pixel value.
- Section padding is `space-80` on small screens, `space-96` on medium and `space-128` on large. Tile inner padding is `space-40` on small and `space-48` from medium up.
- Content sits in `layout-content` (1040px). Full-bleed tiles stop at `layout-wide` (1440px). Gutters are `layout-gutter` (24px) on small screens and `space-40` from medium up.
- Breakpoints: small ≤ 734px, medium from `bp-medium` (735px), large from `bp-large` (1069px), xlarge from `bp-xlarge` (1441px). Build mobile-first with `min-width` queries.
- The grid has 4 columns on small, 8 on medium and 12 on large (IBM Carbon 2x grid), with a 24px gap.

## Shape, depth, motion

- Radii: `radius-xl` (28px) for promo and hero tiles, `radius-lg` for cards and modals, `radius-md` for dropdowns and chat bubbles, `radius-sm` for inputs, and `radius-pill` for buttons, segmented controls and the search field.
- Depth comes from colour bands and imagery first. `shadow-sm` is for cards resting on `bg-alt`, `shadow-md` for hover and the stuck local nav, and `shadow-lg` for modals, the flyout menu and the chat panel only.
- Motion uses `dur-fast` with `ease-standard` for state changes, `dur-base` with `ease-out` for menus and accordions, and `dur-slow` with `ease-emphasized` for modals. Animate only `transform` and `opacity`. Under `prefers-reduced-motion: reduce`, remove movement and keep only fades of `dur-fast` or shorter.

## Focus and states

- Focus is a 2px solid `focus` outline with a 2px offset, on `:focus-visible` only. It passes 3:1 on every surface in every theme. Never remove an outline without replacing it.
- Every interactive component defines default, hover, focus-visible, active, disabled, loading and, where it applies, empty and error states. Disabled is shown with `ink-subtle` text and `border`, never opacity alone on text.
- Touch targets are at least 44×44px (HIG), which also covers WCAG 2.2's 24×24px minimum.

## Content fundamentals

- Write short, confident, benefit-led headlines of 2 to 6 words, then one subhead line with the specific detail. Example: "Every order, tracked." followed by "Live rider location from kitchen to door."
- Speak to the reader as "you", and to the business as "we" only where it adds trust.
- CTAs start with a verb, in sentence case, and say what happens: "Get a quote", "Track an order", "Learn more ›". Never "Click here" or "Submit".
- Use no exclamation marks in UI copy, no emoji, and no filler statistics. Numbers must be real and sourced.
- Aim for a grade-8 reading level. Plain English beats jargon (GOV.UK).

## Iconography

- Use Lucide, a 24px grid with a 1.5px stroke, as the default icon set. It is MIT-licensed and already used on Scooty XP. Icons sit at 20px inline with `body` and 24px in feature cards.
- Icons take `currentColor` and inherit `ink`, `ink-muted` or `link`. An icon-only button needs an `aria-label`.
- This baseline ships no logo. Each site adds its own under `assets/Logos/`. Until then, set the business name in `title-s` as a plain wordmark.

## Components

The components under `components/` are HTML/CSS reference implementations styled by `components/bundle.css`, with live previews. Each README gives anatomy, variants, states, the ARIA pattern, the keyboard map, the Radix or shadcn primitive to build it on in React, and do/don't. Sections 07 and 16 list which components each site archetype needs.

## Exports

- `tokens.css`: CSS custom properties for every theme. Load it first.
- `exports/tokens.dtcg.json`: the same tokens in W3C DTCG format, three tiers (primitive → semantic → component), for Style Dictionary, Figma Tokens or Tokens Studio.
- `exports/tailwind.preset.js`: a Tailwind preset that maps every utility to a CSS variable, so themes switch at runtime.
- `exports/contrast-report.md`: every text, border and focus pair in every theme, with its ratio.
