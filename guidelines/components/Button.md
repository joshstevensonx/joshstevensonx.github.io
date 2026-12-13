# Button

A pill-shaped button that triggers an action; use **primary** once per view for the thing the page is for.

**Anatomy:** container (`radius-pill`, min height 44px) · optional leading icon (20px) · label (`body`, sentence case, verb first).

| Variant | Tokens | Use |
|---|---|---|
| `primary` | `accent` fill, `on-accent` label, `accent-hover` | The one main action per view |
| `secondary` | transparent, `border-strong` outline, `ink` label | Alternatives of equal weight ("Book a call") |
| `ghost` | `link` label, no fill | Low-emphasis actions in toolbars; prefer `TextLink` for navigation |

Sizes: `sm` (32px, 14px label; inside tiles only on large screens), `md` (44px, default), `lg` (52px, semibold; hero and CTA band).

**States:** hover (`accent-hover` / `bg-alt`, `dur-fast`) · focus-visible (2px `focus` ring, 2px offset) · active (`scale(0.98)`) · loading (spinner + label kept, `aria-busy="true"`, width locked) · disabled (`bg-alt`, `ink-subtle`, `aria-disabled="true"` so it stays focusable and can explain why).

**ARIA / keyboard:** native `<button>` (Enter, Space). If it navigates, render an `<a>` styled as a button. Icon-only buttons need `aria-label`.

**Primitive:** shadcn/ui `Button` with Radix `Slot` (`asChild` for links).

**Consumer provides:** label, `variant`, `size`, `onClick` or `href`, optional icon.

- **Do** write the outcome: "Get a quote", "Track an order".
- **Do** pair a primary `Button` with a `TextLink` ("Learn more ›") in tiles.
- **Don't** put two primary buttons side by side, use all caps, or say "Submit" or "Click here".
