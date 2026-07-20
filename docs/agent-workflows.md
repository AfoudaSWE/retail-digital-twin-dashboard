# Agent Workflows

For step-by-step instructions for business users, see the [Agent Workflows user guide](../apps/retail-management/src/features/agent-workflows/README.md).

Agent Workflows is the visual automation feature for RetailTwin. It combines retail events, governed tools, local Ollama agents, conditions, human approvals, store actions, and notifications. This repository is a Vite browser application with no backend or database, so the MVP uses local-storage persistence and a mock runtime over the existing RetailTwin mock services. Production secrets and execution must live in a server-side gateway.

## Architecture and folders

- `src/features/agent-workflows/domain`: node catalog, templates, graph validation, safe expressions, permissions, tool registry, event envelope, and runtime adapter.
- `src/features/agent-workflows/store`: Zustand-backed workflow, execution, and connection persistence.
- `src/features/agent-workflows/components`: React Flow node, library, configuration, and execution panels.
- `src/features/agent-workflows/pages`: workflow management, editor, history, settings, tools, and connections.
- `src/features/agent-workflows/__tests__`: graph, expression, template, RBAC/tool scope, and queue-approval integration tests.

The browser runtime executes graph dependencies, validates cycles and configuration, passes structured outputs, pauses for approval, supports cancellation, records node duration/errors, and uses the existing mock retail services. Agent nodes call the configured Ollama `qwen3.5:9b` model and retain its recommendation, raw response, structured result, model name, and duration in node execution output. It never evaluates user JavaScript.

## Run locally

```bash
npm install
npm run dev
npm test
npm run build
```

Open `/agent-workflows`. Drag nodes from the library, connect handles, configure a selected node, validate, save, and execute. During the Queue Congestion Response demo, approve the pending action in the lower execution panel.

## Ollama

The default model is `qwen3.5:9b`.

```bash
ollama serve
ollama pull qwen3.5:9b
ollama run qwen3.5:9b
```

Recommended gateway environment variables:

```dotenv
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen3.5:9b
OLLAMA_REQUEST_TIMEOUT_MS=120000
```

The current Vite development proxy supports the existing local AI screen, Agent Connections health test, and workflow agent execution. Workflows never silently switch to a cloud model. A missing model shows: `Model qwen3.5:9b is not available. Run: ollama pull qwen3.5:9b`.

For production, replace browser Ollama calls with authenticated gateway endpoints for health, models, test, chat streaming, cancellation, structured JSON validation, timeouts, and redacted audit metadata.

## MCP setup

Agent Connections can create secret-free MCP connection records and show unavailable/test states. A production gateway should implement Streamable HTTP and supported stdio transports server-side, encrypt headers/environment variables, and expose only connection IDs and masked metadata to the browser. Discovery should normalize tools into the registry shape in `domain/tools.js`, then enforce JSON Schema input validation, role/organization/store scope, timeout, cancellation, output limits, approval policy, and audit logging.

Never send MCP credentials to the model or browser. Do not let MCP configuration expand an agent's allow-list.

## Creating workflows and nodes

Use **Create workflow**, drag a trigger and action nodes to the canvas, connect them, then configure each node on the right. Safe expressions support property paths such as `{{ trigger.payload.storeId }}` and `{{ nodes.queue.output.averageWaitMinutes }}`; calls, operators, prototypes, and arbitrary code are rejected.

To add a node, add its catalog definition in `domain/catalog.js`, implement a tool adapter or runtime handler when needed, add it to a template if applicable, and test graph serialization and execution behavior. Retail events use the consistent envelope produced by `createRetailEvent`.

## Governance and approvals

The permission map models Super Admin, Company Owner, System Admin, Branch Manager, Inventory Manager, Operations Manager, and Cashier access. Built-in tools apply role and store scope before execution. High-risk/write tools are marked `requiresApproval`; the Human Approval node pauses the execution until approved or rejected. The model cannot resolve an approval.

Production enforcement must also happen on every server endpoint. Add organization claims, immutable workflow versions, encrypted secrets, rate/concurrency limits, idempotency storage, CSRF protection for cookie sessions, audit retention, and database row-level scoping.

## Templates

The application includes 15 categorized starter workflows for checkout, inventory, management, sales, operations, devices, risk, customer experience, and product use cases. Each template includes its expected outcome, intended users, trigger, complexity, setup guidance, and approval status.

## Replacing mock services

Keep workflow components unchanged. Replace implementations in the normalized tool registry with authenticated API adapters and persist workflows, immutable versions, executions, node executions, connections, tools, approvals, and audit logs using the entity model from the feature specification. Server-Sent Events should publish redacted execution transitions to the editor and execution history.

## Known MVP limitations

- No backend, database migrations, server API endpoints, authentication provider, or server-side RBAC exists in this repository.
- Persistence is per-browser local storage and is intended only for demos.
- MCP discovery and execution require the future secure gateway.
- Workflow AI execution uses the local Ollama proxy. This is suitable for local demos; production workflow inference still requires an authenticated server gateway.
- Branch routing, retries/backoff, schedules/webhooks, immutable version history, SSE, distributed idempotency, encrypted credentials, and multi-user approval assignment are represented by interfaces/UI but require server infrastructure.
