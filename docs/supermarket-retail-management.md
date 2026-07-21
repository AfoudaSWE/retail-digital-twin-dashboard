# SupermarketTwin AI

`supermarket-retail-management` is an independently served React/Vite Nx application for Egyptian
supermarkets and hypermarkets. It preserves RetailTwin's white/orange/black tokens, typography,
cards, controls, charts, responsive shell proportions, common presentation components, and Agent
Workflow foundation. Retail routes, state, mock services, KPI functions, Digital Twin, and workflow
catalog remain unchanged.

## Run and verify

```bash
npm run dev:supermarket
npm run build:supermarket
npm exec nx lint supermarket-retail-management
npm exec nx test supermarket-retail-management
npm exec nx graph
```

The development server uses `http://localhost:4301`. Ollama continues through `/ollama` to the
existing local `127.0.0.1:11434` provider and uses `qwen3.5:4b`. Supermarket workflows reuse the
Retail editor, graph, validation, runtime, execution history, retries, approvals, permissions,
tool registry, MCP surfaces and connection pages. Automated tests do not require Ollama or MCP.

## Routes

The application provides Command Center, Digital Twin, Footfall, Checkout, Sales, Catalog,
Inventory, Shelf Availability, Replenishment, Fresh Food, Expiry, Waste, Promotions, Purchasing,
Suppliers, Omnichannel, Cold Chain, Stores, Alerts, AI Insights, Agent Workflows, Tools,
Connections, and Settings. Workflow editor, execution, and settings routes match the Retail engine.

## Libraries and dependency direction

```text
apps/supermarket-retail-management
  -> libs/supermarket/{configuration,models,data-access,digital-twin,workflows}
  -> libs/mock-data/supermarket
  -> protected Retail design/workflow compatibility surface

retail-management  -X-> supermarket libraries
```

Nx tags enforce that `scope:retail` cannot depend on `scope:supermarket`; Supermarket can depend on
its own libraries, shared code, and the explicitly allow-listed Retail compatibility surface. The
repository originally kept common UI and workflows inside the Retail app, so the allow-list is
restricted to its stylesheet, common presentation components, and `features/agent-workflows`.
A production refactor should move these unchanged files into buildable public libraries.

## Deterministic data and Digital Twin

The data service exposes five named branches, 15 departments, 40 categories, 320 named SKUs, 140
lots, 30 sales days, and EGP/Africa-Cairo conventions. Each store has 24 map zones and 74 devices:
26 cameras plus 48 shelf/temperature/freezer/fridge/door sensors, POS and self-checkout terminals,
price labels, and gateways. Pages access repository methods rather than raw arrays.

`SupermarketSimulation` uses a seeded generator and creates 128 anonymous customers, employees, and
pickers. One cancellable `requestAnimationFrame` loop drives a canvas of lightweight primitives;
React snapshots are throttled. Pause/resume, reset, 1x/2x/4x, Live/Playback, layers, zoom,
selection, device health, and scenario state are supported.

To add a zone, append its stable ID, label and bounded coordinates to `zones` in
`libs/mock-data/supermarket/src/index.js`. To add a camera or sensor, extend `createDevices` and keep
the complete device contract. Canvas rendering automatically picks up returned devices.

## Products, services, and real APIs

Add products in `createProducts`, inventory facts in `createInventory`, and lot/expiry facts in
`createBatches`. UI code calls `supermarketRepository`; replace those method bodies with HTTP
adapters while retaining promises and domain shapes. Never generate random data during rendering.

## Workflow extensions and safety

Add nodes to `SUPERMARKET_NODES` and templates to `SUPERMARKET_TEMPLATES` in
`libs/supermarket/workflows/src/index.js`. Extensions do not mutate the Retail catalog. Sensitive
purchasing, price, markdown, transfer, adjustment, quarantine, disposal, supplier, staffing,
allergen substitution, and high-risk MCP actions must retain `requiresApproval`. A model may
recommend inspection or quarantine but must never declare affected food safe.

The shelf-gap scenario updates KPI/Twin state, creates a workflow notification, waits for manager
approval, replenishes the shelf, and resolves the alert. Other scenarios share the same operational
store so connected views remain consistent.

## Production next steps

- Extract the allow-listed Retail compatibility surface into versioned Nx public libraries.
- Split the workflow editor chunk with route-level lazy loading.
- Replace deterministic repositories with authenticated APIs and durable event streams.
- Add real RBAC, audit retention, approval SLAs, browser E2E, accessibility, visual-regression,
  mobile viewport, and long-running memory tests.
- Use calibrated floor plans and real device telemetry while retaining anonymous-only people data.
