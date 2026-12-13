# ChatWidget

An AI-first support chat with cited answers, a handoff to a person, and business-hours awareness, from 1-Grid Chat and the personal dashboard's "Ask".

**Anatomy:** launcher (56px circle, `accent`, bottom-right, `z-toast`, unread count in its label) · panel (`surface-raised`, `radius-lg`, `shadow-lg`, 360×600 max; full-screen sheet below `bp-medium`) · header (title, status dot + word, close) · log (bot bubbles `bg-alt`, user bubbles `accent`/`on-accent`, citations as numbered links + source list in `caption`) · "Helpful?" control · input (pill) + send.

**Behaviour:** see section 11. Online/away comes from configured hours and timezone; away shows "back at 08:00 SAST" and an offline form. Handoff on "No", repeated failures or trigger keywords. Never auto-opens; no sounds by default.

**States:** typing indicator (not announced) · sending · failed message ("Not sent. Retry") · agent joined (system line) · offline · AI disabled (live-agent-only mode).

**ARIA / keyboard:** non-modal `role="dialog"` with `aria-labelledby`; log `role="log" aria-live="polite"`; each message carries a hidden speaker label; focus to input on open, back to launcher on close; Esc closes.

**Primitive:** Radix `Dialog` (modal on mobile) or `Popover` (desktop).

**Consumer provides:** hours + timezone, AI endpoint and source index, handoff provider, privacy note link.

- **Do** label the AI as AI and cite sources.
- **Don't** answer without a source, or collect personal data before handoff.
