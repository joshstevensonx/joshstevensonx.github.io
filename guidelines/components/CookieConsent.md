# CookieConsent

A non-blocking consent banner that keeps non-essential tags off until the visitor chooses, for POPIA, NDPA and GDPR.

**Anatomy:** title (`subhead`) · purpose sentence + policy link (`body-s`) · actions: Accept all (primary), Reject all (secondary, **equal prominence**), Choose cookies (opens a panel with per-category switches: Essential (locked), Analytics, Marketing).

**Behaviour:** bottom-left on large screens, bottom sheet on small; `z-toast`; never covers the focused element (WCAG 2.4.11) or blocks reading. Choice stored 12 months; "Cookie settings" in the footer reopens it. Wire to Google Consent Mode v2 (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization` default `denied`).

**ARIA / keyboard:** non-modal `role="dialog"` with `aria-labelledby`; reachable early in tab order; switches are Radix `Switch` with labels.

**Consumer provides:** categories, policy URL, consent callback.

- **Do** make Reject as easy as Accept.
- **Don't** pre-tick categories, use "cookie walls", or load tags before consent.
