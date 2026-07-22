---
name: digital-twin-simulation
description: Use when changing Digital Twin maps, zones, devices, customers, simulation ticks, canvas rendering, playback, or live operational state.
---

# Digital Twin Simulation

Keep simulation state deterministic, isolated from React rendering, and safe for anonymous people
data.

## Rules

- Use a seeded generator and make reset deterministic.
- Never generate random values during React render.
- Keep simulation ticks in a service or dedicated simulation module.
- Use one cancellable `requestAnimationFrame` loop per mounted simulation.
- Clean up animation frames, timers, subscriptions, and visibility listeners on unmount.
- Throttle React snapshots and render lightweight canvas or SVG primitives for moving entities.
- Support pause, resume, reset, speed control, live/playback mode, and layer visibility.
- Keep customer records anonymous with temporary tracking IDs only.
- Do not add face recognition, identity tracking, demographic inference, emotion inference, or theft accusations.
- Keep device records complete: ID, name, type, store, zone, position, status, health, heartbeat,
  event count, freshness, and alert state.

## Verification

Test seeded output, reset, pause/resume, speed changes, selection, unmount cleanup, and the absence of
duplicate animation loops. Prefer fake timers or controlled ticks over wall-clock assertions.
