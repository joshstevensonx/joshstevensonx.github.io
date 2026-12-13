# LocalNav

A sticky product or service sub-nav that keeps the page name, its sections and the primary CTA in reach on long pages.

**Anatomy:** page title (`subhead`) · 3–5 section links (`caption`, `ink-muted`; current = `ink`) · primary `Button` `sm`.

**Behaviour:** sits under the global nav and sticks at `top: 0` once the global nav scrolls away (`z-sticky`); gains `shadow-md` when stuck (IntersectionObserver on a sentinel). Section links scroll-spy and set `aria-current="true"`. Below `bp-medium`, section links collapse into a disclosure button beside the title; the CTA stays.

**ARIA / keyboard:** `<nav aria-label="{page name}">`; native links to `#section` ids; set `scroll-padding-top` so focused and targeted sections are not hidden under it (WCAG 2.4.11).

**Primitive:** none (native), Radix `Collapsible` for the mobile disclosure.

**Consumer provides:** title, sections `[{label, id}]`, CTA.

- **Do** use on pages longer than about three screens.
- **Don't** duplicate global navigation items here.
