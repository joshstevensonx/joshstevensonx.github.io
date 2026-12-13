# FaqAccordion

Frequently asked questions as an accordion, optionally filtered by audience tabs (customers, vendors, riders), from the Scooty XP FAQ.

**Anatomy:** optional audience tabs (segmented, `radius-pill`) · question rows (`subhead` semibold, `border` top hairline, + icon rotating to ×) · answer panel (`body`, `ink-muted`, `layout-text` width).

**Behaviour:** multiple panels may be open; deep link `#faq-{slug}` opens and scrolls to a question; on large screens the Legal hub uses the same tabs, on small screens tabs become a stacked accordion.

**States:** expanded/collapsed (`dur-base`, `ease-out`; no height animation under reduced motion) · focus ring on the question button.

**ARIA / keyboard:** APG accordion: `<h3><button aria-expanded aria-controls>` + panel `role="region" aria-labelledby`; Enter/Space toggles. APG tabs: `role="tablist"`, roving `tabindex`, Left/Right arrows move, Home/End optional.

**Primitive:** Radix `Tabs` + `Accordion` (type="multiple").

**SEO:** emit `FAQPage` JSON-LD for the default audience's questions.

**Consumer provides:** audiences, `[{question, answer, audience}]`.

- **Do** answer in the first sentence.
- **Don't** put critical terms only inside an FAQ, or exceed ~10 questions per audience.
