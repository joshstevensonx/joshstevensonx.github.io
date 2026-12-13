# 04 · Design tokens

## Architecture (W3C DTCG, three tiers)

| Tier | What | Examples | Who references it |
|---|---|---|---|
| 1 · Primitive | Raw values with no meaning | `gray-50`, `brand-600`, `space-24`, `radius-xl`, `dur-fast` | Semantic tokens only |
| 2 · Semantic | A role, resolved per theme | `bg`, `ink-muted`, `accent`, `on-accent`, `focus`, `border-strong` | Components and pages |
| 3 · Component | One component's decisions | `button.primary.background → accent`, `tile.radius → radius-xl` | That component only |

- **Source of truth:** `tokens.json`, which this page edits. `tokens.css` and the files in `exports/` are generated from it.
- **Interchange:** `exports/tokens.dtcg.json` uses the DTCG format (`$type`, `$value`, aliases like `{primitive.color.brand.600}`), with theme values under `$extensions.theme`. Feed it to Style Dictionary or Tokens Studio for Figma.
- **Naming** follows Atlassian's role-first idea, flattened for CSS: `[role]-[variant]`, e.g. `ink-muted`, `accent-hover`, `on-accent`. An `on-*` token is always the text that sits on its partner fill.

## Colour roles mapped to Material 3

| Baseline | M3 role | Notes |
|---|---|---|
| `bg` | surface | Page ground |
| `bg-alt` | surface-container-low | Alternating band, tiles |
| `surface` / `surface-raised` | surface-container / surface-container-high | Cards / popovers |
| `ink` / `ink-muted` | on-surface / on-surface-variant | |
| `ink-subtle` | (no M3 equivalent) | Captions; still ≥ 4.5:1 |
| `border` / `border-strong` | outline-variant / outline | Decorative / control |
| `accent` / `on-accent` | primary / on-primary | |
| `highlight` / `on-highlight` | primary-container / on-primary-container | |
| `inverse-bg` / `inverse-ink` | inverse-surface / inverse-on-surface | |
| `error` | error | `success` and `warning` are extensions |

## Contrast

Every text token passes **4.5:1** on `bg`, `bg-alt`, `surface` and `surface-raised` in all five themes. `on-accent`, `on-highlight` and `inverse-ink` pass on their fills. `border-strong` and `focus` pass **3:1** on every ground. That is 200 pairs checked, with no failures; the full table is in `exports/contrast-report.md`.

Re-run the check whenever you swap the `brand-*` ramp. A light brand colour (yellow, orange, lime) usually needs `on-accent` set to a dark ink, and `accent` moved two steps darker than the brand fill. The `ember` theme shows the pattern.

## Fluid type

Display sizes scale with the viewport. The static value in `tokens.json` is the desktop size, and the CSS uses `clamp()`:

```css
.display-jumbo { font-size: clamp(3.5rem, 2rem + 6vw, 6rem); }
.display-xl    { font-size: clamp(3rem, 1.8rem + 5vw, 5rem); }
.display-l     { font-size: clamp(2.5rem, 1.6rem + 3.8vw, 4rem); }
.display-m     { font-size: clamp(2.25rem, 1.5rem + 3vw, 3.25rem); }
.headline      { font-size: clamp(2rem, 1.5rem + 2vw, 2.5625rem); }
```

`rem`-based minimums respect the user's browser font size (WCAG 1.4.4). Text must still reflow at 400% zoom (WCAG 1.4.10).

## Font loading

- Default: the system stack. No font files, no layout shift and no network cost.
- With a client webfont: self-host WOFF2, subset to Latin and Latin Extended, `font-display: swap`, `<link rel="preload">` for the one display weight above the fold, and `size-adjust` / `ascent-override` on the fallback `@font-face` to stop CLS. Allow at most 2 families and 4 files.

## Using the tokens

```html
<link rel="stylesheet" href="/tokens.css">
<html data-theme="light">  <!-- light | dark | ember | noir | mono -->
```

```css
.card { background: var(--surface); color: var(--ink); border-radius: var(--radius-lg); padding: var(--space-24); }
@media (prefers-color-scheme: dark) { :root:not([data-theme]) { /* apply the dark block */ } }
```

For Tailwind, add `exports/tailwind.preset.js` to `presets: []`. Utilities such as `bg-bg-alt`, `text-ink-muted`, `rounded-xl` and `p-48` resolve to the CSS variables, so a theme switch is a single attribute change.

## Swapping a brand

1. Replace the `brand-50` … `brand-950` hex values. Generate an 11-step ramp at even lightness intervals in OKLCH, so it is perceptually even.
2. Re-run the contrast check. Adjust `accent`, `link` and `on-accent` per theme until all pairs pass.
3. Add the client's font to `type.fonts` and put it first in `--font-sans`.
4. Leave spacing, radius, motion and layout alone unless the brand truly demands otherwise.
