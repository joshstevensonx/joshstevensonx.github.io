# 12 · Imagery and media

The Apple lesson: the product or subject is the colour, and the interface stays neutral around it.

## Art direction

- **Real over stock.** Photograph the client's actual people, places and products (the TBA approach). Where you must use stock, choose candid and specific shots, never handshake clichés.
- **One subject per frame,** on a clean ground. Consistent light direction and colour temperature across a site.
- **Product shots** sit on `bg` or `bg-alt`, with the background matched in the photo so the edge disappears.
- **Screens** (apps, dashboards): real UI, flat, without heavy device frames, at a 2x pixel density, in a `radius-lg` crop on `bg-alt`.
- No AI-generated people. Illustrations only when the brand has an illustration system.

## Aspect ratios

| Slot | Large | Medium | Small |
|---|---|---|---|
| Hero tile media | 21:9 | 16:9 | 4:5 |
| Promo tile (2-up) | 4:3 | 4:3 | 4:5 |
| Feature card | 16:10 | 16:10 | 16:10 |
| Listing card | 4:3 | 4:3 | 4:3 |
| Case-study cover | 16:9 | 16:9 | 1:1 |
| Team portrait | 4:5 | 4:5 | 4:5 |
| Open Graph | 1200×630 | n/a | n/a |

## Markup

```html
<picture>
  <source media="(min-width: 1069px)" type="image/avif" srcset="hero-l.avif 1440w, hero-l@2x.avif 2880w" sizes="100vw">
  <source media="(min-width: 735px)"  type="image/avif" srcset="hero-m.avif 1068w, hero-m@2x.avif 2136w" sizes="100vw">
  <source type="image/avif" srcset="hero-s.avif 734w, hero-s@2x.avif 1468w" sizes="100vw">
  <img src="hero-m.jpg" alt="Rider handing a food order to a customer at their door"
       width="1440" height="617" fetchpriority="high" decoding="async">
</picture>
```

- AVIF first, then WebP, with JPEG as the `img` fallback. Use an image CDN or a build step (`next/image`, Sharp). Don't hand-export.
- Always set `width` and `height` (or `aspect-ratio`) so nothing shifts.
- Below the fold: `loading="lazy"`. The LCP image is never lazy and gets `fetchpriority="high"`.
- Budgets: hero ≤ 200 KB on mobile, tiles ≤ 120 KB, thumbnails ≤ 30 KB.

## Video

- H.264 MP4, plus a VP9 or AV1 WebM where it's worth it. Muted, `playsinline`, a `poster` image, and `preload="none"` below the fold.
- Hero loops ≤ 8 seconds and ≤ 2 MB on mobile. Serve a still image on `Save-Data` or a slow connection (`navigator.connection.effectiveType`).
- A pause control on anything that plays for more than 5 seconds. Captions for any video with speech (WCAG 1.2.2).

## Alt text

- Describe what matters in context in ≤ 125 characters. Don't start with "Image of".
- Text in an image is repeated in the alt (better: don't put text in images).
- Decorative or redundant images get `alt=""`. Logos get the company name.
