---
name: workflow-ai-safety
description: Use when changing Agent Workflows, AI Insights, Ollama, MCP tools, workflow nodes, templates, approvals, or operational actions.
---

# Workflow and AI Safety

Treat model output as a recommendation, never as an authoritative operational fact.

## Rules

- Add Supermarket nodes and templates under `libs/supermarket/workflows`.
- Do not mutate the Retail workflow catalog or runtime to support Supermarket behavior.
- Reuse the existing workflow editor, validation, execution history, permissions, Ollama provider,
  and MCP surfaces through public extension points.
- Preserve structured input, output, error, retry, and audit data for every node.
- Require human approval for purchasing, price changes, markdowns, transfers, stock adjustments,
  quarantine, disposal, supplier communication, staffing, allergen-sensitive substitutions, and
  high-risk MCP actions.
- Never allow AI to declare affected food safe automatically.
- Make external tool calls idempotent and explicit about side effects.
- Keep Ollama and MCP mocked in automated tests; do not require local services for unit tests.
- Display estimates and forecasts as estimates with freshness and supporting context.

## Verification

Test node registration, template loading, validation failures, approval pauses, approval resumption,
retry idempotency, permission checks, audit events, and mocked provider failures.
