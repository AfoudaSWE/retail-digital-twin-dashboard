# Architecture Plan

## 1. Purpose

This document defines the architecture for the Retail Digital Twin workspace and the incremental
path from the current demo implementation to a production-ready platform. The primary constraints
are:

- Keep the existing Retail application behavior stable.
- Keep Supermarket business logic isolated from Retail business logic.
- Reuse the Retail visual system and Agent Workflow foundation where the contracts are compatible.
- Keep Digital Twin people data anonymous.
- Make mock services replaceable by authenticated APIs without rewriting page components.

## 2. Current System

The repository is an Nx integrated workspace with two independently served React/Vite applications:

```text
RetailTwin                         SupermarketTwin AI
apps/retail-management              apps/supermarket-retail-management
        |                                      |
        | protected compatibility surface      |
        +-------------------+------------------+
                            |
              supermarket configuration and domain
                            |
       libs/supermarket/* + libs/mock-data/supermarket
```

### Applications

`retail-management` owns the original Retail routes, providers, mock services, Digital Twin, AI
Insights, and Agent Workflow implementation. It is the protected baseline.

`supermarket-retail-management` owns Supermarket routes and pages. It imports Supermarket-specific
configuration, models, repository services, Digital Twin simulation, and workflow extensions. Its
workflow screens reuse the Retail workflow editor and runtime through the current compatibility alias.

### Supermarket libraries

| Library | Responsibility |
| --- | --- |
| `libs/supermarket/configuration` | Product branding, navigation, route metadata, feature configuration |
| `libs/supermarket/models` | KPI formulas and Supermarket domain calculations |
| `libs/supermarket/data-access` | Repository methods and shared operational Zustand state |
| `libs/supermarket/digital-twin` | Seeded simulation and Digital Twin entity behavior |
| `libs/supermarket/workflows` | Supermarket workflow nodes, templates, triggers, and approval metadata |
| `libs/mock-data/supermarket` | Deterministic stores, products, inventory, devices, sales, and scenarios |

## 3. Dependency Rules

The intended dependency direction is:

```text
shared compatibility surface <- retail <- supermarket application
                                      ^
                                      |
                 supermarket libraries and mock data
```

Rules:

1. Retail must not import Supermarket libraries or data.
2. Supermarket pages must use Supermarket repositories and models rather than raw mock arrays.
3. Domain libraries must not import React page components.
4. Mock data must not depend on application state or browser APIs.
5. Workflow extensions must be registered under Supermarket scope and must not mutate the Retail catalog.
6. New shared components belong in a shared library only after both applications need the same stable contract.

The current workspace uses Vite aliases and Nx project metadata for these boundaries. The next
structural improvement is to extract the allow-listed Retail compatibility surface into buildable,
versioned shared libraries.

## 4. Runtime Architecture

### Application shell

Each application has a React Router entry point and an application shell containing navigation,
responsive layout, page headers, theme controls, store selection, notifications, and route content.
Supermarket-specific navigation is supplied by configuration rather than by adding conditional
business logic to Retail pages.

### Data flow

```text
Page component
    -> domain hook or repository method
    -> domain model / KPI calculation
    -> Zustand operational state where interaction is required
    -> rendered dashboard, alert, chart, or Digital Twin view
```

Repositories currently return deterministic in-memory data. Their asynchronous method contracts are
intentional: they provide a seam for HTTP adapters, cache management, and event-backed updates later.

### Digital Twin flow

```text
seed + store configuration
    -> simulation service
    -> requestAnimationFrame tick
    -> lightweight canvas primitives
    -> throttled React snapshot
    -> selection panel and operational state
```

The simulation must not generate random values during React rendering. It must support pause,
resume, reset, speed control, live/playback mode, layer visibility, selection, and cleanup of
animation frames and subscriptions.

### Workflow flow

```text
business event or user trigger
    -> workflow template
    -> node validation and execution
    -> tool, repository, Ollama, or MCP adapter
    -> approval gate when required
    -> audit event and operational update
```

AI output is treated as a recommendation. Actions affecting pricing, inventory adjustments, food
quarantine or disposal, suppliers, staffing, customer substitutions, or high-risk tools require
human approval.

## 5. Domain Boundaries

The Supermarket domain is organized around these bounded areas:

- Store operations: footfall, checkout, staffing, alerts, and device health.
- Merchandising: catalog, pricing, promotions, departments, and shelf availability.
- Inventory: shelf, backroom, warehouse, batches, expiry, replenishment, and transfers.
- Fresh food and cold chain: production, waste, temperature compliance, and quarantine recommendations.
- Omnichannel: online orders, picking, substitutions, staging, and dispatch.
- Intelligence: KPI calculations, AI Insights, workflow nodes, templates, and execution history.

Cross-domain updates should use explicit events or repository commands rather than direct mutation of
another domain's state.

## 6. Data and Privacy

The current dataset uses deterministic seeded values and the `EGP` currency with the

- Authenticated API access and tenant/store authorization.
- Durable event ingestion for POS, inventory, devices, and orders.
- Versioned product, price, batch, and inventory records.
- Data freshness and source metadata on operational metrics.
- Audit history for every approval and high-impact action.

Digital Twin people remain anonymous. The system must not implement face recognition, identity
tracking, demographic inference, emotion inference, or automated theft accusations.

## 7. Production Evolution Plan

### Phase 1: Stabilize the current workspace

- Keep Retail non-regression tests and captured contracts passing.
- Add contract tests for Supermarket repositories, KPI formulas, and simulation reset behavior.
- Extract shared Retail compatibility code into public Nx libraries.
- Add route-level lazy loading for large workflow and Digital Twin bundles.

### Phase 2: Introduce platform adapters

- Define typed API clients for stores, catalog, inventory, sales, devices, orders, and workflows.
- Replace repository internals with HTTP adapters while retaining page-facing contracts.
- Add request caching, retries, timeout handling, and explicit stale-data states.
- Add a server-side event adapter for live device and operational updates.

### Phase 3: Add operational controls

- Implement tenant-aware RBAC and scoped store permissions.
- Persist workflow definitions, executions, approvals, retries, and audit events.
- Add approval SLAs, idempotency keys, and compensating actions for failed operations.
- Separate recommendation generation from command execution.

### Phase 4: Validate at production scale

- Add browser E2E, accessibility, visual regression, mobile viewport, and long-running memory tests.
- Load-test Digital Twin rendering and event processing with representative store volumes.
- Add observability for API latency, simulation health, workflow failures, stale telemetry, and MCP calls.
- Replace demo floor plans and device values with calibrated store configuration and real telemetry.

## 8. Verification Strategy

Every change should run the smallest relevant checks first, followed by the full workspace checks:

```bash
npm exec nx lint <project>
npm exec nx test <project>
npm exec nx build <project>
npm run affected
npm run build
npm test
```

Required architectural checks include:

- Retail has no dependency on Supermarket scope.
- Supermarket routes and navigation are isolated.
- KPI formulas never divide by zero and display unavailable data as `—`.
- Simulation timers and animation frames are cleaned up.
- Anonymous tracking IDs contain no personal identity data.
- Sensitive workflow actions pause for human approval.
- Ollama and MCP integrations are mockable in automated tests.

## 9. Open Decisions

The following decisions should be made before production integration:

- API gateway and authentication provider.
- Event transport and retention policy.
- Workflow persistence and execution worker model.
- Tenant and store authorization model.
- Telemetry retention and device time-series storage.
- Production model hosting, prompt governance, and AI output evaluation.
