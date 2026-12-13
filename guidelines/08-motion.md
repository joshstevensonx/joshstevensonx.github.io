# 08 · Motion and scroll storytelling

Motion explains change and paces a story. It never decorates. It follows Apple HIG (*purposeful motion*) and Material 3 motion tokens, and it is always optional (WCAG 2.3.3, 2.2.2).

## Tokens

| Use | Duration | Easing |
|---|---|---|
| Hover, focus, colour | `dur-fast` 200ms | `ease-standard` |
| Menus, accordions, tab panels | `dur-base` 320ms | `ease-out` in, `ease-in` out |
| Modals, flyouts, mobile menu, carousel slide | `dur-slow` 500ms | `ease-emphasized` |
| Scroll reveal (time-based fallback) | `dur-story` 800ms | `ease-out` |
| Press feedback | `dur-instant` 100ms | `ease-standard` |

## Scroll interactions

| Interaction | Use for | Build |
|---|---|---|
| **Fade-up reveal** | Headlines and tiles entering the viewport | `animation-timeline: view()`, `animation-range: entry 0% cover 30%`: `opacity 0→1`, `translateY(24px→0)` |
| **Pin + swap** | A chapter where the media stays and the copy changes | `position: sticky` media; copy blocks scroll past; IntersectionObserver toggles the active state |
| **Scale-in media** | A hero product image growing to full bleed | `animation-timeline: scroll()` on `transform: scale(0.85→1)` and `border-radius: radius-xl→0` |
| **Video scrub** | A product rotating as you scroll | Frames to `<canvas>` (an image sequence, ≤ 60 frames, WebP) driven by scroll progress. Never scrub an `<video>`'s currentTime on mobile |
| **Parallax** | Rarely: one depth layer per page at most | `translateY` at 0.9× scroll. Off on small screens |
| **Counter roll** | `stat` numbers | Count up once on entry, ≤ 800ms. The final value is in the HTML for no-JS users and screen readers |

### Implementation order

1. **CSS scroll-driven animations** (`animation-timeline`), wrapped in `@supports (animation-timeline: view())`.
2. **IntersectionObserver** fallback adds an `.is-visible` class that triggers a CSS transition.
3. **GSAP ScrollTrigger** only for complex pinned sequences that 1 and 2 can't express. Load it lazily, on that page only.

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
    @keyframes reveal { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
  }
}
```

## Performance rules

- Animate **only `transform` and `opacity`**. Never `top`, `height`, `width`, `margin` or `box-shadow` (fade a pseudo-element's opacity to animate a shadow instead).
- Reserve space for every animated element (aspect-ratio boxes) so nothing shifts: CLS ≤ 0.1.
- Lazy-load media below the fold. The hero media is `fetchpriority="high"` and is never lazy.
- `will-change` goes on only while animating; remove it afterwards.
- Keep scroll handlers off the main thread: no `scroll` event listeners, so INP ≤ 200ms holds.

## Reduced motion and user control

- `prefers-reduced-motion: reduce` removes all translation, scaling, parallax, scrubbing and auto-advance. Content appears in place, with an optional fade of `dur-fast` or shorter.
- Anything that moves for more than 5 seconds (carousels, background video) has a visible **pause** control (WCAG 2.2.2).
- Background video: muted, `playsinline`, poster frame, paused under reduced motion, and never carrying essential information.
- Nothing flashes more than 3 times per second (WCAG 2.3.1).
