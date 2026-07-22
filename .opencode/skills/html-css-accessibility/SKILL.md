---
name: html-css-accessibility
description: Use when editing HTML structure, CSS, Tailwind styles, responsive layouts, forms, tables, dialogs, or accessibility behavior.
---

# HTML, CSS, and Accessibility

Use semantic HTML and preserve the established product visual language.

- Prefer `button`, `a`, `nav`, `main`, `section`, `table`, and form elements over clickable `div` elements.
- Every control needs an accessible name and a visible keyboard focus state.
- Keep heading order logical and use labels for form controls.
- Use ARIA only when native semantics are insufficient; keep dialog and menu keyboard behavior complete.
- Do not communicate meaning through color alone; preserve adequate contrast and readable text sizes.
- Support keyboard navigation, reduced motion, zoom, narrow mobile widths, and touch targets.
- Avoid fixed widths that cause horizontal scrolling; test long labels and empty states.
- Reuse existing tokens, spacing, borders, shadows, and breakpoints before adding new styles.
- Keep responsive behavior intentional at desktop, tablet, and mobile widths.

For visual changes, inspect both light and dark states if supported and verify keyboard and screen-reader
landmarks where interaction was changed.
