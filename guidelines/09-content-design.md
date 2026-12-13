# 09 · Content design

Voice follows Polaris content guidelines and GOV.UK style. The cadence is Apple-like: a short, confident headline, then the detail in the subhead. Each client tunes the dials below; the rules stay.

## Voice dials (set per brand)

| Dial | Baseline default | Range |
|---|---|---|
| Formality | Conversational professional | Casual (consumer apps) ↔ formal (legal, finance) |
| Energy | Calm, confident | Upbeat (Scooty-style) ↔ understated (premium) |
| Technicality | Plain English, grade 8 | Expert terms allowed only on developer and B2B pages |
| Humour | None in UI | Light, in marketing headlines only |

## Headline formula

- **Headline (2–6 words):** a benefit or a sharp claim. "Every order, tracked." / "Hosting that stays up."
- **Subhead (one sentence, up to ~15 words):** the specific how or what. "Live rider location from kitchen to your door."
- **Body:** proof, detail, numbers. Front-load the key words (F-pattern scanning).
- Don't stack two clever headlines. If the headline is figurative, the subhead must be literal.

## CTA rules

- Start with a verb, in sentence case, 1–3 words: "Get a quote", "Start free", "Track an order", "Book a call".
- The primary `Button` says what happens. The secondary `TextLink` reads "Learn more ›" or names the destination ("See pricing ›").
- Don't use "Click here", "Submit", "Learn more" without context in body text (WCAG 2.4.4: link purpose), or "Buy now!".
- Pair labels the same way across a site: if one tile says "Learn more / Get a quote", all of them do.

## Microcopy

| Situation | Pattern | Example |
|---|---|---|
| Field error | What's wrong + how to fix, no blame | "Enter an email address like name@example.com" |
| Required field | Mark the optional fields instead (GOV.UK) | "Company (optional)" |
| Empty state | What this is + why it's empty + one action | "No saved quotes yet. Quotes you save appear here. [Get a quote]" |
| No results | Echo the query + how to widen it | "No results for 'solar 20kva'. Try fewer filters or [clear all]." |
| Success | Confirm what happened + the next step | "Quote sent. We'll reply by email within one working day." |
| System error | Plain cause + what to do + a fallback channel | "We couldn't send your message. Try again, or email hello@…" |
| Loading | Say what's happening if it takes over 1 second | "Calculating your price…" |
| Offline chat | Hours + an alternative | "We're back at 08:00 SAST. Leave a message and we'll email you." |
| Destructive confirm | Name the object + the consequence | "Delete 'Q3 report'? This can't be undone. [Delete report] [Cancel]" |

## Mechanics

- Sentence case for everything except proper nouns.
- Numerals for all numbers (Polaris). Currency is prefixed and localised (`R 1 299`, `₦12,500`) through `Intl.NumberFormat`.
- Dates in the format "13 Dec 2026", with times in the 24-hour clock plus the zone where it matters ("08:00–17:00 SAST").
- Use the Oxford comma, no exclamation marks, and no emoji in UI.
- Alt text describes function or content, not "image of". Decorative images get `alt=""`.

## Readability targets

- Grade 8 (Flesch–Kincaid) for marketing and help content. Check with Hemingway or `readability` in CI on the Markdown sources.
- At most 25 words per sentence and 4 sentences per paragraph on marketing pages.
- Measure: 45–75 characters per line (`layout-text`).
