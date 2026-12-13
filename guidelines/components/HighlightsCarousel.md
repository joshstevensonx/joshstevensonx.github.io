# HighlightsCarousel

A swipeable row of 3–6 highlight slides that lets visitors skim a dense feature set.

**Anatomy:** track (CSS scroll-snap, next slide peeking) · slides (`radius-xl`, `bg-alt`, a bold line + muted continuation in `subhead`, optional media) · controls (previous/next 44px round buttons, progress dots in a pill).

**Behaviour:** no auto-advance by default. If auto-advance is required, add a visible Pause/Play button, pause on hover and focus, and disable under `prefers-reduced-motion` (WCAG 2.2.2). Smooth scrolling is turned off under reduced motion.

**ARIA / keyboard:** `<section aria-roledescription="carousel" aria-label>`; each slide `role="group" aria-roledescription="slide" aria-label="n of N"`; buttons have labels; the track is focusable and scrolls with arrow keys; drag/swipe always has the button alternative (WCAG 2.5.7).

**Primitive:** none (native scroll-snap); Embla Carousel only if looping is required.

**Consumer provides:** slides `[{title, detail, media}]`.

- **Do** keep each slide to one idea.
- **Don't** hide essential information in later slides, or use more than 6.
