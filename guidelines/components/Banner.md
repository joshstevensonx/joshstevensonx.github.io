# Banner

An inline message about the page or account state: info, warning, error or success, also used for subscription-gated features.

**Anatomy:** icon (20px, status colour) · title (`body` semibold) · message (`body-s`, `ink-muted`) · optional action link · optional dismiss.

**Variants:** `info` (`link` icon) · `warning` (`warning`) · `error` (`error`) · `success` (`success`) · `locked` (warning + plan name + upgrade link, from the Scooty vendor panel). Ground is always `bg-alt` with a `border` hairline; status is carried by icon **and** title text, never colour alone.

**Toast** (transient): same content on `inverse-bg`, bottom-centre, 5s, pauses on hover/focus, never the only place an error appears.

**ARIA:** errors that need attention now `role="alert"`; everything else `role="status"`. Dismiss button labelled "Dismiss message".

**Primitive:** none; Radix `Toast` for toasts.

**Consumer provides:** variant, title, message, action, dismissible.

- **Do** say what to do next.
- **Don't** stack more than two banners, or use a banner for marketing.
