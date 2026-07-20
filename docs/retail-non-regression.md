# Retail Management protected baseline

Captured on 2026-07-19 before the Nx migration. The Git working tree was clean.

## Protection contract

Retail business logic, formulas, data relationships, routes, navigation order, branding, state,
Digital Twin behavior, workflow behavior, Ollama/MCP integration, and demo events are immutable.
Migration changes may only relocate files and add workspace infrastructure or tests.

The route and navigation arrays in `retail-baseline.json` are the comparison source. Retail KPI
implementations remain in their original service modules. In particular, dashboard conversion is
`transactions / visitorsToday * 100`, occupancy is `entries - exits`, sales conversion is
`transactions / max(visitors, 1) * 100`, average basket is `netSales / max(transactions, 1)`, and
available inventory remains `max(0, onHand - reserved - damaged)` as implemented before migration.

## Baseline verification

- `npm test`: passed (3 files, 8 tests).
- `npm run build`: passed (Vite 7.3.2, 2,862 modules transformed).
- Lint: no pre-existing script or ESLint configuration; this is recorded as a tooling gap.
- Known failures: none in the commands that existed before migration.

No environment files were present and no secret values were captured.
