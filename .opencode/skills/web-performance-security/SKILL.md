---
name: web-performance-security
description: Use when optimizing browser performance, bundle size, rendering, client security, dependency changes, or production hardening.
---

# Web Performance and Security

Improve measured bottlenecks without trading away correctness or safety.

- Avoid rendering large high-frequency collections as heavy DOM trees; use canvas or aggregation when appropriate.
- Throttle live updates and batch state changes; pause animation when the page is hidden.
- Cancel work on unmount and avoid duplicate timers, listeners, subscriptions, and requests.
- Lazy-load large routes and inspect production bundle output before adding dependencies.
- Keep user-provided content escaped and avoid unsafe HTML injection.
- Validate route parameters and external payloads before using them.
- Do not expose credentials, internal URLs, personal data, or sensitive telemetry in logs or client bundles.
- Preserve anonymous Digital Twin data and approval controls for consequential actions.
- Review dependency licenses, lockfile changes, and known security impact before upgrading packages.

Measure before and after with the relevant build, browser profiling, memory checks, and long-running
simulation tests. Document residual risks instead of hiding them behind broad disables.
