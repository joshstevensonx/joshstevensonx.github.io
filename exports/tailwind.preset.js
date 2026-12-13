/* Nexora Baseline — Tailwind CSS v3/v4-compatible preset. Generated from tokens.json.
   Load project/tokens.css first; every value points at a CSS variable, so switching
   <html data-theme="..."> re-themes the whole site without a rebuild. */
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    screens: { md: '735px', lg: '1069px', xl: '1441px' },
    extend: {
      colors: {
        'bg': 'var(--bg)',
        'bg-alt': 'var(--bg-alt)',
        'surface': 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',
        'ink': 'var(--ink)',
        'ink-muted': 'var(--ink-muted)',
        'ink-subtle': 'var(--ink-subtle)',
        'border': 'var(--border)',
        'border-strong': 'var(--border-strong)',
        'accent': 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'on-accent': 'var(--on-accent)',
        'link': 'var(--link)',
        'highlight': 'var(--highlight)',
        'on-highlight': 'var(--on-highlight)',
        'inverse-bg': 'var(--inverse-bg)',
        'inverse-ink': 'var(--inverse-ink)',
        'focus': 'var(--focus)',
        'success': 'var(--success)',
        'warning': 'var(--warning)',
        'error': 'var(--error)',
        'nav-bg': 'var(--nav-bg)',
        'overlay': 'var(--overlay)'
      },
      spacing: {
        '4': 'var(--space-4)',
        '8': 'var(--space-8)',
        '12': 'var(--space-12)',
        '16': 'var(--space-16)',
        '24': 'var(--space-24)',
        '32': 'var(--space-32)',
        '40': 'var(--space-40)',
        '48': 'var(--space-48)',
        '64': 'var(--space-64)',
        '80': 'var(--space-80)',
        '96': 'var(--space-96)',
        '128': 'var(--space-128)',
        '160': 'var(--space-160)'
      },
      borderRadius: {
        'xs': 'var(--radius-xs)',
        'sm': 'var(--radius-sm)',
        'md': 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
        'xl': 'var(--radius-xl)',
        'pill': 'var(--radius-pill)'
      },
      fontFamily: { sans: 'var(--font-sans)', mono: 'var(--font-mono)' },
      fontSize: {
        'display-jumbo': ['96px', { lineHeight: '1.04', letterSpacing: '-0.022em', fontWeight: '700' }],
        'display-xl': ['80px', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-l': ['64px', { lineHeight: '1.06', letterSpacing: '-0.018em', fontWeight: '700' }],
        'display-m': ['52px', { lineHeight: '1.08', letterSpacing: '-0.015em', fontWeight: '600' }],
        'headline': ['41px', { lineHeight: '1.1', letterSpacing: '-0.012em', fontWeight: '600' }],
        'title': ['33px', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '600' }],
        'title-s': ['26px', { lineHeight: '1.2', letterSpacing: '-0.006em', fontWeight: '600' }],
        'subhead': ['21px', { lineHeight: '1.3', letterSpacing: '-0.003em', fontWeight: '500' }],
        'body-l': ['19px', { lineHeight: '1.47', letterSpacing: '-0.004em', fontWeight: '400' }],
        'body': ['17px', { lineHeight: '1.47', letterSpacing: '-0.01em', fontWeight: '400' }],
        'body-strong': ['17px', { lineHeight: '1.47', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-s': ['14px', { lineHeight: '1.43', letterSpacing: '-0.006em', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '1.34', letterSpacing: '0', fontWeight: '400' }],
        'eyebrow': ['14px', { lineHeight: '1.3', letterSpacing: '0.02em', fontWeight: '600' }],
        'stat': ['56px', { lineHeight: '1', letterSpacing: '-0.02em', fontWeight: '600' }],
        'code': ['14px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }]
      },
      maxWidth: { text: 'var(--layout-text)', content: 'var(--layout-content)', wide: 'var(--layout-wide)' },
      boxShadow: { sm: 'var(--shadow-sm)', md: 'var(--shadow-md)', lg: 'var(--shadow-lg)' },
      transitionTimingFunction: { standard: 'var(--ease-standard)', out: 'var(--ease-out)', emphasized: 'var(--ease-emphasized)' },
      transitionDuration: { fast: '200ms', base: '320ms', slow: '500ms' },
      zIndex: { sticky: '100', nav: '200', dropdown: '300', overlay: '400', modal: '500', toast: '600' },
    },
  },
};
/* Fluid display sizes (use in CSS, or as arbitrary values):
   .display-jumbo { font-size: clamp(3.5rem, 2rem + 6vw, 6rem); }
   .display-xl { font-size: clamp(3rem, 1.8rem + 5vw, 5rem); }
   .display-l { font-size: clamp(2.5rem, 1.6rem + 3.8vw, 4rem); }
   .display-m { font-size: clamp(2.25rem, 1.5rem + 3vw, 3.25rem); }
   .headline { font-size: clamp(2rem, 1.5rem + 2vw, 2.5625rem); }
*/
