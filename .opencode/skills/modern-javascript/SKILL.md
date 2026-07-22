---
name: modern-javascript
description: Use when writing or refactoring JavaScript, TypeScript, modules, async code, state logic, or data transformations in this workspace.
---

# Modern JavaScript

Write clear, small, testable ES modules that match the repository's existing JavaScript style.

- Prefer `const`, pure transformations, named exports, and early returns.
- Use `async` and `await` consistently; handle rejected promises at the application boundary.
- Validate external data before using it and preserve explicit domain shapes.
- Avoid hidden mutation, global state, magic values, and duplicated business formulas.
- Use stable IDs and deterministic inputs for mock data and simulations.
- Keep browser-only APIs out of domain and data-generation modules.
- Use TypeScript types where the surrounding project supports them; do not introduce broad type casts to silence errors.
- Preserve null, empty, and unavailable states instead of converting them into misleading defaults.
- Prefer small focused functions over generic utility layers with one caller.

Before finishing, check error paths, zero-length inputs, duplicate records, date/time boundaries, and
the affected lint and test targets.
