# Retail Digital Twin Dashboard

An Nx workspace containing a React/Vite application for retail operations:

- `retail-management` — RetailTwin dashboard with Digital Twin monitoring, AI Insights, and Agent Workflows.

## Requirements

- Node.js and npm
- Optional: Ollama running locally at `http://127.0.0.1:11434` for local AI requests

## Install and run

```bash
npm install

# RetailTwin
npm run dev
```

The equivalent Nx command is `nx serve retail-management`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run build` | Build every application and library target |
| `npm run build:retail` | Build RetailTwin |
| `npm run lint` | Lint all configured projects |
| `npm test` | Run all tests |
| `npm run test:retail` | Run Retail tests |
| `npm run affected` | Run lint, test, and build for affected projects |
| `npm run graph` | Open the Nx project graph |
| `npm run mcp:test-server` | Start the local MCP test server |

## Workspace layout

```text
apps/
  retail-management/
libs/
  mock-data/supermarket/
  supermarket/
    configuration/
    models/
    data-access/
    digital-twin/
    workflows/
docs/
```

Supermarket code depends on its own libraries, mock data, and the explicitly allow-listed Retail
compatibility surface. Retail does not depend on Supermarket libraries.

## Documentation

- [Architecture plan](docs/architecture-plan.md)
- [Agent Workflows user guide](apps/retail-management/src/features/agent-workflows/README.md)
- [Agent Workflows architecture and production notes](docs/agent-workflows.md)
- [Retail non-regression guide](docs/retail-non-regression.md)

## OpenCode skills

Project-local coding skills are stored in `.opencode/skills/` and are auto-discovered by OpenCode.
They cover architecture, Nx, JavaScript, React/Vite, HTML/CSS accessibility, API data access,
Digital Twin simulation, workflow safety, performance/security, and verification.

## Protected Retail boundary

Retail routes, navigation, formulas, service/event contracts, data, theme, Digital Twin, workflows,
and demo behavior are protected. Their captured contracts and verification results are documented in
`docs/retail-baseline.json`, `docs/retail-non-regression.md`, and
`docs/retail-non-regression-report.md`.
