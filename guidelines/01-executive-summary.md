# 01 · Executive summary

## What this is

The Nexora Baseline is the starting point for every website Nexora builds. It holds one set of tokens with five theme presets, 22 reference components, page templates for six site archetypes, and the quality gates that every launch must pass. A new site adopts it by swapping tokens and content. Nobody redesigns from scratch.

The **aesthetic** follows the restraint of apple.com: product-first, type-led, generous white space, soft tiles. The **substance** comes from patterns Nexora has already shipped: Scooty XP, 1-grid, the personal dashboard, TBA, AbegFind and CPIL. Every decision cites an established system.

## Design principles

| # | Principle | In practice | Backed by |
|---|---|---|---|
| 1 | **Content is the hero** | One idea per section: headline, subhead, at most two CTAs, one visual | Apple HIG: *deference*; Nielsen #8 |
| 2 | **Type does the layout** | Hierarchy comes from the size jump between `display-*`, `subhead` and `body`, not from boxes | Apple HIG: *hierarchy*; Material 3 type scale |
| 3 | **One accent, calm surfaces** | `bg` and `bg-alt` bands; `accent` once per view | Polaris: *one primary action*; Von Restorff effect |
| 4 | **Accessible and fast by default** | AA in every theme, optional motion, Core Web Vitals budgets | WCAG 2.2 AA; web.dev CWV |
| 5 | **Tokens, not values** | Three-tier DTCG tokens; a re-brand touches tokens only | W3C DTCG; Atlassian token naming |

## When to deviate

- **Data-dense screens** (dashboards, vendor panels, client portals): drop the display sizes, use `body-s` tables, `space-16` gaps and Carbon's dense layout. The Apple feel belongs to marketing pages, not to operational UI.
- **A text-heavy site with no strong imagery** (legal, consultancy): don't fake product tiles. Use the editorial template (section 06) and the `mono` theme.
- **A client with an established brand system**: their tokens replace the primitives, and this baseline keeps only structure, components and quality gates.
- Any other deviation gets one line in the project's README: what changed and why.
