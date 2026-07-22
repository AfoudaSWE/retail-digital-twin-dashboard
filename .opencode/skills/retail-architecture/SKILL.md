---
name: retail-architecture
description: Use when changing Nx boundaries, applications, libraries, routes, repositories, or architecture-plan.md in the Retail Digital Twin workspace.
---

# Retail Architecture

Apply the workspace dependency direction before editing code:

```text
shared compatibility surface <- retail <- supermarket
```

## Rules

- Treat `retail-management` as a protected baseline.
- Do not add Supermarket imports, data, routes, or conditions to Retail code.
- Keep Supermarket domain logic in `libs/supermarket/*` and `libs/mock-data/supermarket`.
- Prefer repository and domain-model interfaces over raw data imports in pages.
- Keep React components out of domain libraries.
- Reuse a Retail component only when its behavior and visual contract are compatible.
- Extract shared code into a library only when both applications need a stable public contract.
- Preserve Nx project names, tags, aliases, and target conventions.
- Update `docs/architecture-plan.md` when boundaries or runtime flows change.

## Verification

Inspect `project.json`, `nx.json`, aliases, and affected imports before editing. Run the smallest
affected lint, test, and build targets, then run the relevant non-regression checks.
