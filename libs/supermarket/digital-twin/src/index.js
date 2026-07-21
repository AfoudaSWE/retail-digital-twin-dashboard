import { createRng, zones } from "@mock-data/supermarket";

const pointInZone = (zone, rng) => ({
  x: zone.x + 2 + rng() * Math.max(2, zone.w - 4),
  y: zone.y + 2 + rng() * Math.max(2, zone.h - 4),
});
export class SupermarketSimulation {
  constructor(seed = 20260720, count = 128) {
    this.seed = seed;
    this.count = count;
    this.listeners = new Set();
    this.reset();
  }
  reset() {
    const rng = createRng(this.seed);
    this.time = 0;
    this.paused = false;
    this.speed = 1;
    this.people = Array.from({ length: this.count }, (_, i) => {
      const zone = zones[i % 19];
      const p = pointInZone(zone, rng);
      return {
        id: `ANON-${String(i + 1).padStart(4, "0")}`,
        role: i % 17 === 0 ? "picker" : i % 11 === 0 ? "staff" : "customer",
        x: p.x,
        y: p.y,
        targetZone: zone.id,
        visitDuration: Math.floor(rng() * 68),
        basketEstimate: i % 3 ? 1 + Math.floor(rng() * 28) : null,
        queueStatus: "shopping",
        zonesVisited: [zone.id],
      };
    });
    this.snapshot = this.makeSnapshot();
    this.emit();
    return this.snapshot;
  }
  setPaused(paused) {
    this.paused = paused;
    this.emit();
  }
  setSpeed(speed) {
    this.speed = speed;
    this.emit();
  }
  step(deltaMs = 1000) {
    if (this.paused) return this.snapshot;
    this.time += deltaMs * this.speed;
    const phase = this.time / 1900;
    this.people = this.people.map((person, i) => {
      const zone = zones[(i + Math.floor(phase / 5)) % 19];
      const angle = phase + i * 1.618;
      const x = Math.min(
        zone.x + zone.w - 1,
        Math.max(
          zone.x + 1,
          zone.x + zone.w / 2 + Math.sin(angle * 0.7) * zone.w * 0.36,
        ),
      );
      const y = Math.min(
        zone.y + zone.h - 1,
        Math.max(
          zone.y + 1,
          zone.y + zone.h / 2 + Math.cos(angle * 0.55) * zone.h * 0.36,
        ),
      );
      return {
        ...person,
        x,
        y,
        targetZone: zone.id,
        visitDuration: person.visitDuration + (deltaMs * this.speed) / 60000,
        queueStatus: zone.id.includes("checkout")
          ? "queueing"
          : zone.id === "exit"
            ? "leaving"
            : "shopping",
        zonesVisited:
          person.targetZone === zone.id
            ? person.zonesVisited
            : [...person.zonesVisited.slice(-4), zone.id],
      };
    });
    this.snapshot = this.makeSnapshot();
    this.emit();
    return this.snapshot;
  }
  makeSnapshot() {
    return {
      time: this.time,
      paused: this.paused,
      speed: this.speed,
      people: this.people,
    };
  }
  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.snapshot);
    return () => this.listeners.delete(listener);
  }
  emit() {
    this.listeners.forEach((listener) => listener(this.snapshot));
  }
}

export function createAnimationLoop(
  simulation,
  onFrame,
  {
    raf = globalThis.requestAnimationFrame,
    caf = globalThis.cancelAnimationFrame,
  } = {},
) {
  let id = null,
    last = null,
    disposed = false;
  const frame = (now) => {
    if (disposed) return;
    const delta = last === null ? 16 : Math.min(100, now - last);
    last = now;
    simulation.step(delta);
    onFrame(simulation.snapshot);
    id = raf(frame);
  };
  id = raf(frame);
  return () => {
    disposed = true;
    if (id !== null) caf(id);
  };
}
export { zones };
