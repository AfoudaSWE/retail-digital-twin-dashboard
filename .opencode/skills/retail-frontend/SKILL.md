---
name: retail-frontend
description: Use when editing React pages, components, routes, styling, responsive behavior, charts, or Digital Twin UI in this RetailTwin workspace.
---

# Retail Frontend

Preserve the established Retail product language: white surfaces, orange primary actions, near-black
navigation and typography, existing card borders and shadows, current spacing, and responsive shell
behavior.

## Implementation rules

- Inspect the nearest existing page or component before creating a new pattern.
- Reuse the existing shell, page header, cards, controls, charts, loading states, and empty states.
- Keep Supermarket content in Supermarket pages or configuration instead of branching protected Retail pages.
- Keep route definitions explicit and preserve existing workflow routes.
- Use accessible labels, keyboard interaction, semantic buttons, and visible focus states.
- Verify desktop, tablet, and narrow mobile layouts for layout changes.
- Avoid adding dependencies for patterns already supported by the repository.
- Do not use heavy DOM trees for high-frequency Digital Twin markers when canvas or SVG is more suitable.

## Before finishing

Check route rendering, loading and error states, responsive overflow, browser console errors, and the
affected application build.
