---
name: nx-monorepo
description: Use when adding projects, libraries, targets, aliases, tags, affected commands, or build configuration in the Nx workspace.
---

# Nx Monorepo

Follow the repository's existing Nx project conventions instead of generating an unrelated layout.

- Inspect `nx.json`, `package.json`, and nearby `project.json` files before changing configuration.
- Preserve project names, source roots, target executors, cache inputs, output paths, and tags.
- Keep dependency direction explicit and avoid circular imports or application-to-application coupling.
- Add libraries only for stable reusable boundaries; do not create wrappers for one-off code.
- Keep Vite aliases aligned with Nx project ownership and use workspace-relative paths consistently.
- Run project-level targets first, then affected targets when a shared library changes.
- Do not upgrade unrelated dependencies while adding a project or target.
- Keep generated output such as `dist` and Nx cache directories out of source changes.

Verify project discovery, lint, test, build, and the Nx graph after structural changes.
