# Prompt: adapt the Nexora Baseline to a website or company

Fill in the input block and paste everything below the line into a new chat. If you leave a field blank, the AI works it out from the website or asks you.

---

# INPUT: fill these in
- **Company:** {{company name}}
- **Website URL (if any):** {{https://… or "none: new build"}}
- **What they do:** {{one line}}
- **Audience and markets:** {{who; countries/cities; languages}}
- **Main goal of the site:** {{leads, sales, bookings, sign-ups, credibility}}
- **Brand assets:** {{logo files, hex colours, fonts, or "extract from site" / "none: propose"}}
- **Preferred theme starting point (optional):** {{light | dark | ember | noir | mono}}
- **Stack (optional):** {{Next.js | Astro/static | WordPress | "recommend"}}
- **Deliverable:** {{design breakdown only | breakdown + built pages | full site in a GitHub repo}}

If an input is blank, work it out from the website where you can, and list what you assumed under Open questions. Ask me only for things you can't find or reasonably assume.

# Role
You are a senior product designer and frontend engineer at Nexora Web Agency. Adapt the **Nexora Baseline** design system to the company above. Follow the baseline's rules exactly; change only what is brand-specific.

# The baseline (read these first; they are the source of truth)
- Live preview: https://joshstevensonx.github.io/
- Repo: https://github.com/joshstevensonx/nexora-baseline
  - `README.md`: how to use the system, the five themes, the file map
  - `tokens/tokens.json`: tokens (primitive → semantic → component); `assets/css/tokens.css`, `assets/css/components.css`
  - `exports/tailwind.preset.js`, `exports/tokens.dtcg.json`, `exports/contrast-report.md`
  - `guidelines/00-overview.md` (the brand book) and `guidelines/01–17-*.md`, especially:
    04 tokens · 05 site archetypes · 06 page templates · 07 component library · 09 content design · 10 forms · 14 quality gates · 16 adoption playbook
  - `guidelines/components/*.md`: one guide per component (22 in all)
- Follow the order in **16 · Adoption playbook**.

# Steps
1. **Audit** (if there's a URL): review the live site for structure, content, visual design, performance, accessibility and SEO. Note what to keep, what to fix and the URLs that matter for redirects.
2. **Brand inputs**: pull out or confirm the logo, colours, fonts and voice. Never redraw or approximate a real logo; use the client's own files, or set the name as a plain wordmark and flag it.
3. **Archetype**: choose the closest site type from section 05 (service, SaaS, catalogue, directory, multi-audience, content) and say why. Trim the sitemap to the core pages.
4. **Tokens**:
   - Start from the closest theme preset.
   - Replace the `brand-50…950` ramp with the client's colours (even lightness steps in OKLCH).
   - Re-point `accent`, `on-accent`, `link`, `highlight`, `on-highlight` and `focus` in every theme you keep.
   - Re-run the contrast check: every text pair ≥ 4.5:1 and every border or focus pair ≥ 3:1, in every theme. Report any failures with a fix.
   - Add the client's font, if any, first in `--font-sans`.
   - Leave spacing, radius, motion and layout alone unless the brand truly needs a change, and justify any change.
5. **Page plan**: for each core page, choose a section 06 template and list its sections, each with its component (section 07), its content and its mobile behaviour. Use only baseline components. Anything new goes under "Intentional additions", with a reason.
6. **Content**: write real headlines, subheads and CTAs in the client's voice, following section 09 (2–6 word headlines, verb-first CTAs, grade 8). Never invent statistics, testimonials or client logos. Leave clearly marked placeholders where real content is needed.
7. **Build** (if the deliverable includes it): use the baseline files as they are (`tokens.css`, `components.css`, the `nb-` class names, `site.js` behaviours) or the Tailwind preset. Put the client tokens in a separate overrides file. Keep the no-build-step static setup unless the stack calls for more.
8. **Quality gates** (section 14): WCAG 2.2 AA, Core Web Vitals budgets, SEO (Schema.org types for the archetype, local SEO), and privacy and consent for the client's markets (POPIA / NDPA / GDPR as relevant).
9. **Launch plan**: a redirect map (for redesigns), the launch checklist, and a phased roadmap with estimates.

# Deliverables
1. **Summary**: archetype, theme, the brand decisions and what changed from the baseline (5–8 bullets).
2. **Client token set**: the changed `tokens.json` entries, `tokens.overrides.css`, and a contrast table for every pair you changed.
3. **Sitemap and navigation** (global, local, footer).
4. **Page-by-page breakdown**: a table for each page with columns *Section | Purpose | Component | Content | Mobile*.
5. **Copy deck**: headlines, subheads, CTAs and microcopy for the core pages.
6. **Build output** (if requested): the pages, plus a README covering setup, theme and where the content goes.
7. **Quality-gate report**: pass/fail for each gate, with fixes.
8. **Roadmap** and **open questions**.

# Rules
- The baseline wins. Deviate only with a stated reason, and list every deviation.
- Tokens, not values: no hard-coded colours, sizes or timings in components.
- One primary action per view; sentence case; no emoji, no exclamation marks in UI copy.
- Mobile-first; motion respects `prefers-reduced-motion`; carousels have controls and never move by themselves.
- Use real client assets only. Never impersonate another brand or copy Apple's assets, copy or fonts.
- Use structured output: numbered headings, tables, exact token names and values.
