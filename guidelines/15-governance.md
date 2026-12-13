# 15 · Design-system governance

## Naming

- **Tokens:** lowercase kebab case. Primitives are `[ramp]-[step]` (`brand-600`) or `[kind]-[value]` (`space-24`). Semantics are `[role]-[variant]` (`ink-muted`, `accent-hover`). Every fill that carries text has an `on-[role]` partner.
- **Components:** PascalCase nouns (`PricingTable`). Variants are props (`variant="secondary"`, `size="lg"`), never new components.
- **CSS classes** (non-React builds): the `nb-` prefix, BEM-lite (`nb-tile`, `nb-tile__media`, `nb-tile--dark`).

## Versioning (SemVer)

| Change | Version bump | Examples |
|---|---|---|
| Breaking | **Major** | Rename or remove a token or component, change a prop's meaning |
| Additive | **Minor** | New token, component, variant or theme |
| Fix | **Patch** | Value tweak that keeps the role (contrast fix), docs |

Each release has a changelog entry (Keep a Changelog format) and a migration note for majors. Client sites pin a version and upgrade on purpose.

## Contribution process

1. **Propose:** a GitHub issue with the problem, where it shows up (at least 2 client sites, or a Nexora-wide need), and evidence (screens, analytics).
2. **Check:** does an existing component plus a variant solve it? (Most proposals end here.)
3. **Design:** a Figma component using variables bound to tokens, with all states, both light and dark, and the a11y notes.
4. **Build:** the component, a Storybook story with an a11y check, a preview and README here, and tests (unit plus Playwright visual).
5. **Review:** design and engineering sign-off. The axe and contrast checks pass.
6. **Release:** a version bump, changelog, and an announcement in the Nexora workspace.

Anything used on only one site stays in that site's repo as a local component until a second site needs it.

## Figma ↔ code

- Figma variables mirror `tokens.dtcg.json` through Tokens Studio, or Figma's variables import via Style Dictionary. Modes = themes (`light`, `dark`, `ember`, `noir`, `mono`).
- Component names and prop names match between Figma and code one-for-one.
- Use **Figma Code Connect** (or Storybook links in Figma's Dev Mode) so each Figma component shows its real code snippet.
- Code is the source of truth for behaviour. Figma is the source of truth for exploration. Tokens flow code → Figma after a release, never by hand-editing both.

## Documentation

- This page holds the tokens, components, guidelines and exports.
- Storybook in each implementation repo holds props, live states and a11y results.
- Every component README follows the same shape: summary, anatomy, variants, states, ARIA and keyboard, primitive, do/don't, what the consumer provides.

## Health metrics (review quarterly)

Adoption (the share of client sites on the current major), detached or overridden instances, a11y violations in CI, and Core Web Vitals pass rate across client sites.
