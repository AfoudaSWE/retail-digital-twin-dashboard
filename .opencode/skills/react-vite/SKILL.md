---
name: react-vite
description: Use when building React components, hooks, routing, Vite configuration, client-side loading, or browser integrations.
---

# React and Vite

Keep rendering declarative and move side effects to explicit lifecycle boundaries.

- Inspect existing component and hook patterns before introducing a new abstraction.
- Keep data loading, subscriptions, timers, and browser APIs inside effects or dedicated services.
- Clean up every subscription, timer, animation frame, and event listener.
- Do not perform random generation, network calls, or mutations during render.
- Keep route components focused on composition; put domain behavior in repositories or hooks.
- Preserve Vite aliases, root paths, proxy behavior, and build output conventions.
- Show loading, empty, error, and stale-data states explicitly.
- Avoid unnecessary memoization and state duplication; optimize only after identifying a render cost.
- Keep browser bundles small with route-level lazy loading when a feature is large.

Verify the affected route in development, run the production build, and check direct navigation and
refresh behavior for every changed route.
