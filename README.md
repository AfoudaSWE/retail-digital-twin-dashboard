# Retail Digital Twin Nx workspace

This repository is an Nx integrated workspace containing the protected RetailTwin React/Vite
application:

- `retail-management` — Retail Management, Digital Twin, AI Intelligence, and Agent Workflows.

## Install and run

```bash
npm install
npm run dev
```

The equivalent Nx command is `nx serve retail-management`.

## Verification

```bash
npm run lint
npm test
npm run build
npm run affected
npm run graph
```

Individual targets are available as `nx lint retail-management`, `nx test retail-management`, and
`nx build retail-management`.

## Workspace layout

```text
apps/
  retail-management/
    src/
    project.json
```

Application routes, providers, branding, services, mock data, Digital Twin behavior, Ollama/MCP
integration, and Agent Workflows remain within the Retail application. Nx provides project
registration, caching, affected commands, linting, testing, and builds without changing Retail
business behavior.

## Feature guides

- [Agent Workflows user guide](apps/retail-management/src/features/agent-workflows/README.md)
- [Agent Workflows architecture and production notes](docs/agent-workflows.md)

## Protected Retail boundary

Retail routes, navigation, formulas, service/event contracts, data, theme, Digital Twin, workflows,
and demo behavior are protected. Their captured contracts and verification results are documented
in `docs/retail-baseline.json`, `docs/retail-non-regression.md`, and
`docs/retail-non-regression-report.md`.
