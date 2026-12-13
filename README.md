# Nexora Baseline

A brand-neutral website design system that every Nexora site starts from. Its look is inspired by apple.com (big type, generous white space, soft tiles, one accent colour), and its patterns come from Nexora's shipped projects. Every decision is backed by an established system: Apple HIG, Material 3, IBM Carbon, Shopify Polaris, GOV.UK and WCAG 2.2.

**Live preview:** https://joshstevensonx.github.io/

| Page | What it shows |
|---|---|
| [Overview](https://joshstevensonx.github.io/) | The system at a glance and the five theme presets |
| [Example homepage](https://joshstevensonx.github.io/example/) | A full homepage built only from baseline components |
| [Example product page](https://joshstevensonx.github.io/example/product.html) | Sticky local nav, scroll story, pricing, compare, estimator, validated form |
| [Components](https://joshstevensonx.github.io/components/) | All 22 components, plus modal, toast, tooltip, breadcrumb, skeleton and empty state |
| [Tokens and styles](https://joshstevensonx.github.io/tokens/) | Colour roles for each theme, ramps, type, spacing, radius, shadow, motion, icons |
| [Guidelines](https://joshstevensonx.github.io/docs/) | 17 sections, from the Apple pattern study to the adoption playbook |

The example content uses **Ndlela**, a fictional brand made up for the demo.

## Start a new client site

Use [`prompts/adapt-baseline.md`](prompts/adapt-baseline.md): fill in the company details and paste it into a new chat. It walks through the adoption playbook, from audit through tokens, page plan, copy, build and quality gates.

## Use it

```html
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/components.css">
<html data-theme="light">  <!-- light | dark | ember | noir | mono -->
```

With Tailwind:

```js
// tailwind.config.js
module.exports = { presets: [require('./exports/tailwind.preset.js')] };
```

## What's in the repo

```
assets/css/tokens.css        CSS custom properties for all 5 themes (generated from tokens.json)
assets/css/components.css    reference component styles (nb- prefix)
assets/css/site.css          page shells and example-site helpers
assets/js/site.js            progressive enhancement: theme, nav, tabs, accordion, carousel, estimator, chat, consent
tokens/tokens.json           source of truth
exports/tokens.dtcg.json     W3C DTCG format, three tiers (primitive → semantic → component)
exports/tailwind.preset.js   Tailwind preset; every utility maps to a CSS variable
exports/contrast-report.md   200 colour pairs checked against WCAG 2.2 AA, all pass
prompts/adapt-baseline.md    prompt for adapting the baseline to a given company
guidelines/                  the guidelines and each component's README, as Markdown
docs/, components/, tokens/, example/   the preview site (static HTML, no build step)
```

## Themes

| `data-theme` | Name | Use it for |
|---|---|---|
| `light` | Neutral light (default) | Most sites |
| `dark` | Neutral dark | Dark mode |
| `ember` | Bright accent | Consumer apps, delivery, marketplaces |
| `noir` | Premium dark | Industrial, luxury, high-ticket B2B |
| `mono` | Mono | Agencies, portfolios, editorial |

## Notes

- Fonts: the system font stack. Apple's SF Pro isn't embedded, because its licence limits it to Apple platforms.
- Icons: [Lucide](https://lucide.dev) (MIT).
- Motion respects `prefers-reduced-motion`, and nothing moves on its own without a pause control.
- The site has no build step: GitHub Pages serves this folder as it is.
- Every page links to every other page: a preview bar sits above the example site, and every page ends with a site map.
- The previous contents of this repo (the Scooty XP landing page) are kept on the `backup-scooty-landing` branch.
