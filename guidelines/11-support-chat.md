# 11 · Support and chat

Generalised from 1-Grid Chat (AI support with live-agent handoff and chat hours) and the personal dashboard's "Ask" (answers with citations).

## Flow

```
Launcher (bottom-right, 56px, z-toast)
  └─ Panel opens (dialog, shadow-lg, radius-lg, 380×600 max; full-screen sheet on small)
       ├─ Greeting + 3 suggested questions (chips)
       ├─ AI answer ── numbered sources [1][2] linking to KB articles
       │                └─ "Helpful?" Yes / No  → No ⇒ offer a person
       ├─ "Talk to a person"
       │     ├─ within business hours → queue position, then the agent joins (name shown)
       │     └─ outside hours → "We're back at 08:00 SAST" + offline form (email, message)
       └─ Transcript emailed on request
```

## Configuration (per site)

| Setting | Default | Notes |
|---|---|---|
| `hours` | Mon–Sun 08:00–17:00 | Stored as rules plus exceptions (public holidays) |
| `timezone` | `Africa/Johannesburg` | IANA zone; show its abbreviation (SAST) in the UI |
| `aiEnabled` | true | false = live agents only (1-grid's live-agent mode) |
| `handoffTriggers` | "No" on Helpful, 2 failed answers, keywords (billing, cancel, complaint) | |
| `sources` | KB, FAQ, policies | Answers only from indexed site content, always cited |

## Status

- Header shows **Online** (a `success` dot plus the word) or **Away · back at 08:00 SAST** (an `ink-subtle` dot plus the words). Never colour alone.
- The launcher badge shows the unread count, with `aria-label="Chat, 2 unread messages"`.

## Accessibility

- The panel is `role="dialog"` with `aria-labelledby` naming the header. Focus moves to the input on open and returns to the launcher on close. Esc closes.
- The message list is `role="log"` with `aria-live="polite"`, so new messages are announced. Typing indicators are not announced.
- Every message has a visually hidden sender label ("Assistant said:", "You said:").
- Text inherits user zoom. Bubbles reflow at 320px width (WCAG 1.4.10).
- Never auto-open the panel, and never play sounds unless the user enables them.

## Trust and privacy

- Label the AI plainly: "Assistant (AI)". Say when a human joins.
- Each answer cites its sources. If there's no source, say "I'm not sure" and offer a person.
- Show a one-line privacy note before the first message, linking to the policy. Don't collect personal data until handoff, and keep only what the policy allows (POPIA/NDPR/GDPR, section 14).
