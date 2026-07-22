---
name: api-data-access
description: Use when adding repositories, HTTP clients, mock data, API calls, caching, polling, or live event integration.
---

# API and Data Access

Keep UI code independent from transport details and make the current mock repositories replaceable.

- Define stable domain-facing methods and return shapes before choosing transport details.
- Keep HTTP, authentication, serialization, retries, and error mapping inside data-access modules.
- Validate response status and payload shape; never treat an arbitrary response as trusted domain data.
- Include loading, empty, stale, unauthorized, forbidden, timeout, and retryable error states.
- Use request cancellation and prevent stale responses from overwriting newer state.
- Make writes idempotent where retries are possible and expose operation status to the UI.
- Keep mock data deterministic and do not generate it during React rendering.
- Include timestamps, source, and freshness when displaying live operational metrics.
- Never place secrets, tokens, or credentials in client source or committed configuration.

Test success, malformed data, network failure, cancellation, retries, authorization failures, and
concurrent requests.
