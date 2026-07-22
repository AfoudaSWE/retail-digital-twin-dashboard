# Retail Digital Twin Dashboard

An Nx workspace containing two React/Vite applications for retail operations:

- `retail-management` — RetailTwin dashboard with Digital Twin monitoring, AI Insights, and Agent Workflows.
- `supermarket-retail-management` — SupermarketTwin AI for supermarket and hypermarket operations.

The Supermarket application reuses the protected Retail visual language and workflow foundation while
keeping its routes, data, simulation, and business logic isolated.

## Requirements

- Node.js and npm
- Optional: Ollama running locally at `http://127.0.0.1:11434` for local AI requests

## Install and run

```bash
npm install

# RetailTwin
npm run dev

# SupermarketTwin AI (http://localhost:4301)
npm run dev:supermarket
```

The equivalent Nx commands are `nx serve retail-management` and
`nx serve supermarket-retail-management`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run build` | Build every application and library target |
| `npm run build:retail` | Build RetailTwin |
| `npm run build:supermarket` | Build SupermarketTwin AI |
| `npm run lint` | Lint all configured projects |
| `npm test` | Run all tests |
| `npm run test:retail` | Run Retail tests |
| `npm run affected` | Run lint, test, and build for affected projects |
| `npm run graph` | Open the Nx project graph |
| `npm run mcp:test-server` | Start the local MCP test server |

Run an individual Supermarket target with `npm exec nx lint supermarket-retail-management`,
`npm exec nx test supermarket-retail-management`, or `npm exec nx build supermarket-retail-management`.

## SupermarketTwin AI

The Supermarket application includes Command Center, Live Digital Twin, Footfall, Checkout, Sales,
Catalog, Inventory, Shelf Availability, Replenishment, Fresh Food, Expiry, Waste, Promotions,
Purchasing, Suppliers, Omnichannel, Cold Chain, Stores, Alerts, AI Insights, Agent Workflows, Tools,
Connections, and Settings routes.

Its deterministic mock domain contains five named branches, 15 departments, 40 categories, 320 SKUs,
140 inventory lots, 30 sales days, and 74 devices per store. The Digital Twin simulates anonymous
customers, employees, and online-order pickers with pause/resume, reset, speed controls, Live/Playback,
layers, zoom, selection, and device health states.

The local `/ollama` development proxy forwards to Ollama at `127.0.0.1:11434`. Automated tests do not
require Ollama or MCP.

## Workspace layout

```text
apps/
  retail-management/
  supermarket-retail-management/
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
- [Supermarket architecture and extension guide](docs/supermarket-retail-management.md)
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
