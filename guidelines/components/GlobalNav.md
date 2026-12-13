# GlobalNav

The slim, translucent top bar on every page; categories open a full-width flyout on large screens and a full-screen sheet on small.

**Anatomy:** wordmark/logo (left) · 4–7 category links (`body-s`, `ink-muted`) · utilities (search, cart or account, chat) as 44px icon buttons · flyout panel (`surface-raised`, `shadow-lg`) with one large-type column (`title-s`) and two small columns.

**Behaviour:** height `layout-nav-h` (48px), fill `nav-bg` + `backdrop-filter: saturate(180%) blur(20px)`, bottom hairline `border`. Flyout opens on hover (150ms intent delay) **and** on click/Enter; closes on Esc, on mouse-out (300ms grace), or on focus leaving. Below `bp-medium`: links hide, a menu button opens a full-screen sheet (`z-modal`, `overlay` scrim) with links in `title-s`, focus trapped, Esc closes, focus returns to the button.

**States:** link hover → `ink` · open category → `ink` + `aria-expanded="true"` · current section → `aria-current="page"`.

**ARIA / keyboard:** `<nav aria-label="Main">`; disclosure-navigation pattern (APG): category buttons with `aria-expanded`/`aria-controls`, Tab moves through links, Esc closes. Include a "Skip to content" link before the nav.

**Primitive:** Radix `NavigationMenu` (desktop) + Radix `Dialog` (mobile sheet).

**Consumer provides:** logo, link tree (max 2 levels), utility actions, current path.

- **Do** keep top-level labels to one word where possible.
- **Don't** nest a third level, auto-open on page load, or hide search inside the menu on large screens.
