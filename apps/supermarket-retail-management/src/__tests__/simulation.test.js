import { describe, expect, it, vi } from "vitest";
import {
  createAnimationLoop,
  SupermarketSimulation,
} from "@supermarket/digital-twin";
describe("Supermarket live simulation", () => {
  it("is seeded, resettable, anonymous and moves customers", () => {
    const a = new SupermarketSimulation(12, 120),
      b = new SupermarketSimulation(12, 120);
    expect(a.snapshot).toEqual(b.snapshot);
    expect(a.people.every((p) => p.id.startsWith("ANON-"))).toBe(true);
    const before = a.people[0];
    a.step(1000);
    expect(a.people[0]).not.toMatchObject({ x: before.x, y: before.y });
    a.reset();
    expect(a.snapshot).toEqual(b.snapshot);
  });
  it("supports pause, resume and speed", () => {
    const s = new SupermarketSimulation(1, 80);
    s.setPaused(true);
    const time = s.time;
    s.step(500);
    expect(s.time).toBe(time);
    s.setPaused(false);
    s.setSpeed(4);
    s.step(500);
    expect(s.time).toBe(2000);
  });
  it("cancels its single animation frame during cleanup", () => {
    const callbacks = [];
    const raf = vi.fn((cb) => {
      callbacks.push(cb);
      return callbacks.length;
    });
    const caf = vi.fn();
    const s = new SupermarketSimulation(1, 80);
    const dispose = createAnimationLoop(s, () => {}, { raf, caf });
    expect(raf).toHaveBeenCalledTimes(1);
    callbacks[0](16);
    expect(raf).toHaveBeenCalledTimes(2);
    dispose();
    expect(caf).toHaveBeenCalledTimes(1);
    callbacks[1](32);
    expect(raf).toHaveBeenCalledTimes(2);
  });
});
